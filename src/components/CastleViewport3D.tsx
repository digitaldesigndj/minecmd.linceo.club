import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  BLOCK_IDS,
  CanonicalBlock,
  GRID_MAX_X,
  GRID_MAX_Y,
  GRID_MAX_Z,
  GRID_MIN_X,
  GRID_MIN_Y,
  GRID_MIN_Z,
  PlacementAnchor,
  VoxelBounds,
  VoxelWorld,
} from '../engine/minecraftCommands';
import { createVoxelMaterialLibrary, VoxelMaterialSpec } from '../engine/voxelTextures';

export type CameraPresetId = 'overview' | 'gatehouse' | 'courtyard' | 'aerial';
export type LightingMode = 'daylight' | 'twilight';

export interface InspectedVoxel {
  x: number;
  y: number;
  z: number;
  block: CanonicalBlock;
  stepIndex: number;
}

interface CastleViewport3DProps {
  world: VoxelWorld;
  worldVersion: number;
  activeBounds: VoxelBounds | null;
  cutawayY: number;
  lightingMode: LightingMode;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  anchor: PlacementAnchor;
  aheadOffsetZ: number;
  onSelectVoxel: (voxel: InspectedVoxel | null) => void;
}

interface CameraTargetSpec {
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraTargetSpec> = {
  overview: {
    pos: new THREE.Vector3(34, 28, 40),
    target: new THREE.Vector3(0, 8, 0),
  },
  gatehouse: {
    pos: new THREE.Vector3(12, 11, 34),
    target: new THREE.Vector3(0, 5, 13),
  },
  courtyard: {
    pos: new THREE.Vector3(14, 15, 16),
    target: new THREE.Vector3(0, 6, -2),
  },
  aerial: {
    pos: new THREE.Vector3(0, 54, 14),
    target: new THREE.Vector3(0, 2, 0),
  },
};

const _dummy = new THREE.Object3D();
const _mouse = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();

export function CastleViewport3D({
  world,
  worldVersion,
  activeBounds,
  cutawayY,
  lightingMode,
  cameraPreset,
  cameraTrigger,
  anchor,
  aheadOffsetZ,
  onSelectVoxel,
}: CastleViewport3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Refs to share live props with the persistent WebGL engine without re-mounting
  const worldRef = useRef(world);
  worldRef.current = world;
  const onSelectVoxelRef = useRef(onSelectVoxel);
  onSelectVoxelRef.current = onSelectVoxel;

  const engineRef = useRef<{
    rebuildVoxels: (maxLayerY: number) => void;
    updateHighlight: (bounds: VoxelBounds | null) => void;
    updateLighting: (mode: LightingMode) => void;
    updateOriginBeacon: (anchor: PlacementAnchor, aheadOffsetZ: number) => void;
    flyToPreset: (preset: CameraPresetId) => void;
    dispose: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const daySky = new THREE.Color('#8FB5D9');
    const nightSky = new THREE.Color('#131926');
    scene.background = daySky.clone();
    scene.fog = new THREE.FogExp2(daySky.getHex(), 0.0055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.25, 350);
    camera.position.copy(CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 8;
    controls.maxDistance = 110;
    controls.update();

    // Lighting rig (<= 3 shadow casters: only keyLight casts shadows)
    const hemiLight = new THREE.HemisphereLight(0xcbe2ff, 0x3b4036, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.85);
    keyLight.position.set(38, 56, 32);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 5;
    keyLight.shadow.camera.far = 160;
    const shadowBound = 36;
    keyLight.shadow.camera.left = -shadowBound;
    keyLight.shadow.camera.right = shadowBound;
    keyLight.shadow.camera.top = shadowBound;
    keyLight.shadow.camera.bottom = -shadowBound;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9bc4ff, 0.48);
    rimLight.position.set(-34, 28, -38);
    scene.add(rimLight);

    // Subtle twilight courtyard warm glow (no shadows to obey <=3 shadow caster rule)
    const courtyardGlow = new THREE.PointLight(0xffa644, 0, 42, 1.5);
    courtyardGlow.position.set(0, 7, 4);
    scene.add(courtyardGlow);

    // Horizon terrain plane grounded below voxel base (Y = -3.52) so nothing floats in void
    const groundGeo = new THREE.PlaneGeometry(360, 360);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x3f5734,
      roughness: 0.96,
      metalness: 0.0,
    });
    const groundPlane = new THREE.Mesh(groundGeo, groundMat);
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.position.y = -3.52;
    groundPlane.receiveShadow = !isSoftwareGl;
    scene.add(groundPlane);

    // Contact shadow pad directly under castle footprint
    const padGeo = new THREE.PlaneGeometry(66, 66);
    const padMat = new THREE.MeshBasicMaterial({
      color: 0x0b0e12,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const contactPad = new THREE.Mesh(padGeo, padMat);
    contactPad.rotation.x = -Math.PI / 2;
    contactPad.position.y = -3.5;
    scene.add(contactPad);

    // Origin beacon marker showing where player stands at (~0 ~0 ~0)
    const beaconGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.42, 0.58, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.54;
    const pillarGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8);
    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.72,
    });
    const pillarMesh = new THREE.Mesh(pillarGeo, pillarMat);
    pillarMesh.position.y = 1.64;
    beaconGroup.add(ringMesh, pillarMesh);
    scene.add(beaconGroup);

    // Bounding-box highlight wireframe for the currently selected/playing command
    const highlightGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
    const highlightMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.92,
    });
    const highlightBox = new THREE.LineSegments(highlightGeo, highlightMat);
    highlightBox.visible = false;
    scene.add(highlightBox);

    // Geometries per voxel shape
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const materials = createVoxelMaterialLibrary(maxAniso);

    const geometries: Record<VoxelMaterialSpec['shape'], THREE.BoxGeometry> = {
      cube: new THREE.BoxGeometry(1, 1, 1),
      liquid: new THREE.BoxGeometry(1, 0.86, 1),
      fence: new THREE.BoxGeometry(0.32, 1, 0.32),
      lantern: new THREE.BoxGeometry(0.46, 0.58, 0.46),
      carpet: new THREE.BoxGeometry(1, 0.08, 1),
      banner: new THREE.BoxGeometry(0.7, 0.94, 0.16),
      torch: new THREE.BoxGeometry(0.22, 0.65, 0.22),
      pane: new THREE.BoxGeometry(0.92, 1, 0.22),
    };

    const yOffsets: Record<VoxelMaterialSpec['shape'], number> = {
      cube: 0,
      liquid: -0.07,
      fence: 0,
      lantern: 0.06,
      carpet: -0.46,
      banner: 0.03,
      torch: -0.17,
      pane: 0,
    };

    const voxelGroup = new THREE.Group();
    scene.add(voxelGroup);

    // Store active InstancedMesh objects & reverse coordinate lookup per mesh
    const activeMeshes: THREE.InstancedMesh[] = [];
    const instanceCoordsMap = new Map<
      THREE.InstancedMesh,
      Array<{ x: number; y: number; z: number; block: CanonicalBlock; stepIndex: number }>
    >();

    // Render-on-demand + software WebGL pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let isDisposed = false;

    // Smooth camera transition state
    let transitionActive = false;
    const camGoalPos = new THREE.Vector3();
    const camGoalTarget = new THREE.Vector3();
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (isDisposed) return;
        renderDirty = false;

        const now = performance.now();
        const delta = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        if (transitionActive) {
          const lambda = 7.5;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, camGoalPos.x, lambda, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, camGoalPos.y, lambda, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, camGoalPos.z, lambda, delta);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, camGoalTarget.x, lambda, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, camGoalTarget.y, lambda, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, camGoalTarget.z, lambda, delta);

          const dist =
            camera.position.distanceToSquared(camGoalPos) +
            controls.target.distanceToSquared(camGoalTarget);
          if (dist < 0.02) {
            camera.position.copy(camGoalPos);
            controls.target.copy(camGoalTarget);
            transitionActive = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !isDisposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlsStart = () => {
      transitionActive = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    function rebuildVoxels(maxLayerY: number) {
      // Clear previous instanced meshes cleanly
      for (const m of activeMeshes) {
        voxelGroup.remove(m);
        m.dispose();
      }
      activeMeshes.length = 0;
      instanceCoordsMap.clear();

      const w = worldRef.current;
      // Collect exposed coordinates grouped by blockIndex
      const buckets = new Map<
        number,
        Array<{ x: number; y: number; z: number; stepIndex: number }>
      >();

      const yTop = Math.min(GRID_MAX_Y, maxLayerY);
      for (let y = GRID_MIN_Y; y <= yTop; y++) {
        for (let z = GRID_MIN_Z; z <= GRID_MAX_Z; z++) {
          for (let x = GRID_MIN_X; x <= GRID_MAX_X; x++) {
            const bIdx = w.getBlockIndex(x, y, z);
            if (bIdx === 0) continue;
            if (!w.isExposed(x, y, z, yTop)) continue;
            let list = buckets.get(bIdx);
            if (!list) {
              list = [];
              buckets.set(bIdx, list);
            }
            list.push({ x, y, z, stepIndex: w.getStepIndex(x, y, z) });
          }
        }
      }

      buckets.forEach((coords, bIdx) => {
        const blockName = BLOCK_IDS[bIdx] ?? 'stone_bricks';
        const spec = materials[blockName] ?? materials.stone_bricks;
        const geo = geometries[spec.shape];
        const yOff = yOffsets[spec.shape];

        const instMesh = new THREE.InstancedMesh(geo, spec.material, coords.length);
        instMesh.castShadow = !isSoftwareGl && spec.shape !== 'liquid' && spec.shape !== 'carpet';
        instMesh.receiveShadow = !isSoftwareGl;
        instMesh.layers.enable(1);

        const coordLookup: Array<{
          x: number;
          y: number;
          z: number;
          block: CanonicalBlock;
          stepIndex: number;
        }> = new Array(coords.length);

        for (let i = 0; i < coords.length; i++) {
          const item = coords[i];
          _dummy.position.set(item.x, item.y + yOff, item.z);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.set(1, 1, 1);
          _dummy.updateMatrix();
          instMesh.setMatrixAt(i, _dummy.matrix);
          coordLookup[i] = {
            x: item.x,
            y: item.y,
            z: item.z,
            block: blockName,
            stepIndex: item.stepIndex,
          };
        }

        instMesh.instanceMatrix.needsUpdate = true;
        instMesh.computeBoundingSphere();

        voxelGroup.add(instMesh);
        activeMeshes.push(instMesh);
        instanceCoordsMap.set(instMesh, coordLookup);
      });

      requestRender();
    }

    function updateHighlight(bounds: VoxelBounds | null) {
      if (!bounds) {
        highlightBox.visible = false;
        requestRender();
        return;
      }
      const sx = bounds.maxX - bounds.minX + 1.08;
      const sy = bounds.maxY - bounds.minY + 1.08;
      const sz = bounds.maxZ - bounds.minZ + 1.08;
      const cx = (bounds.minX + bounds.maxX) / 2;
      const cy = (bounds.minY + bounds.maxY) / 2;
      const cz = (bounds.minZ + bounds.maxZ) / 2;

      highlightBox.position.set(cx, cy, cz);
      highlightBox.scale.set(sx, sy, sz);
      highlightBox.visible = true;
      requestRender();
    }

    function updateLighting(mode: LightingMode) {
      if (mode === 'daylight') {
        scene.background = daySky.clone();
        (scene.fog as THREE.FogExp2).color.copy(daySky);
        (scene.fog as THREE.FogExp2).density = 0.0052;
        keyLight.color.setHex(0xfff1d6);
        keyLight.intensity = 1.85;
        hemiLight.color.setHex(0xcbe2ff);
        hemiLight.groundColor.setHex(0x3b4036);
        hemiLight.intensity = 0.72;
        rimLight.intensity = 0.48;
        courtyardGlow.intensity = 0;
        groundMat.color.setHex(0x3f5734);
      } else {
        scene.background = nightSky.clone();
        (scene.fog as THREE.FogExp2).color.copy(nightSky);
        (scene.fog as THREE.FogExp2).density = 0.0068;
        keyLight.color.setHex(0x7d9ed4);
        keyLight.intensity = 0.78;
        hemiLight.color.setHex(0x35476e);
        hemiLight.groundColor.setHex(0x161922);
        hemiLight.intensity = 0.46;
        rimLight.intensity = 0.35;
        courtyardGlow.intensity = 45;
        groundMat.color.setHex(0x1e2920);
      }
      requestRender();
    }

    function updateOriginBeacon(anc: PlacementAnchor, offsetZ: number) {
      beaconGroup.position.set(0, 0, anc === 'ahead' ? -offsetZ : 0);
      requestRender();
    }

    function flyToPreset(preset: CameraPresetId) {
      const spec = CAMERA_PRESETS[preset];
      camGoalPos.copy(spec.pos);
      camGoalTarget.copy(spec.target);
      transitionActive = true;
      lastTime = performance.now();
      requestRender();
    }

    // Raycasting on click (only when pointer didn't drag)
    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved > 5) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      _raycaster.setFromCamera(_mouse, camera);
      const hits = _raycaster.intersectObjects(activeMeshes, false);
      if (hits.length > 0 && hits[0].instanceId !== undefined) {
        const hitMesh = hits[0].object as THREE.InstancedMesh;
        const lookup = instanceCoordsMap.get(hitMesh);
        const info = lookup?.[hits[0].instanceId];
        if (info) {
          onSelectVoxelRef.current(info);
          return;
        }
      }
      onSelectVoxelRef.current(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    engineRef.current = {
      rebuildVoxels,
      updateHighlight,
      updateLighting,
      updateOriginBeacon,
      flyToPreset,
      dispose: () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        resizeObserver.disconnect();
        controls.removeEventListener('start', onControlsStart);
        controls.removeEventListener('change', onControlsChange);
        controls.dispose();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

        for (const m of activeMeshes) {
          voxelGroup.remove(m);
          m.dispose();
        }
        Object.values(geometries).forEach((g) => g.dispose());
        Object.values(materials).forEach((spec) => {
          spec.material.map?.dispose();
          spec.material.dispose();
        });
        groundGeo.dispose();
        groundMat.dispose();
        padGeo.dispose();
        padMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        pillarGeo.dispose();
        pillarMat.dispose();
        highlightGeo.dispose();
        highlightMat.dispose();
        scene.environment?.dispose();
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      },
    };

    // Initial scene population
    rebuildVoxels(cutawayY);
    updateLighting(lightingMode);
    updateOriginBeacon(anchor, aheadOffsetZ);
    requestRender();

    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // Synchronize reactive props into persistent WebGL engine
  useEffect(() => {
    engineRef.current?.rebuildVoxels(cutawayY);
  }, [worldVersion, cutawayY]);

  useEffect(() => {
    engineRef.current?.updateHighlight(activeBounds);
  }, [activeBounds]);

  useEffect(() => {
    engineRef.current?.updateLighting(lightingMode);
  }, [lightingMode]);

  useEffect(() => {
    engineRef.current?.updateOriginBeacon(anchor, aheadOffsetZ);
  }, [anchor, aheadOffsetZ]);

  useEffect(() => {
    if (cameraTrigger > 0) {
      engineRef.current?.flyToPreset(cameraPreset);
    }
  }, [cameraPreset, cameraTrigger]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#111317]">
      <div ref={mountRef} className="w-full h-full" />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#111317]/95 text-center p-6">
          <div className="max-w-sm">
            <h3 className="text-lg font-semibold text-white">3D Viewport Suspended</h3>
            <p className="mt-2 text-sm text-slate-300">
              Your browser temporarily paused the WebGL context. Move or resize the window to restore the 3D castle preview.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
