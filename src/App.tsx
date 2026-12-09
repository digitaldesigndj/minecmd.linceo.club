import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Moon,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sun,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CameraPresetId,
  CastleViewport3D,
  InspectedVoxel,
  LightingMode,
} from './components/CastleViewport3D';
import { DatapackGuide } from './components/DatapackGuide';
import {
  CASTLE_SIZES,
  CASTLE_THEMES,
  CastleCommandStep,
  CastleSizeId,
  CastleThemeId,
  generateCastleBlueprint,
  generateMcfunctionScript,
} from './engine/castleBlueprint';
import { buildJava263DatapackZip } from './engine/zipDatapack';
import {
  CoordinateMode,
  GRID_MAX_Y,
  MinecraftEdition,
  OriginCoords,
  PlacementAnchor,
  VoxelBounds,
  VoxelWorld,
  executeMinecraftCommand,
  formatCommandForExport,
} from './engine/minecraftCommands';

type AppView = 'workbench' | 'fullscreen' | 'guide';

interface CustomCommandEntry {
  id: string;
  raw: string;
  bounds: VoxelBounds | null;
}

export default function App() {
  const [view, setView] = useState<AppView>('workbench');
  const [themeId, setThemeId] = useState<CastleThemeId>('medieval');
  const [sizeId, setSizeId] = useState<CastleSizeId>('keep');
  const [edition, setEdition] = useState<MinecraftEdition>('java');
  const [coordMode, setCoordMode] = useState<CoordinateMode>('relative');
  const [anchor, setAnchor] = useState<PlacementAnchor>('ahead');
  const [origin, setOrigin] = useState<OriginCoords>({ x: 0, y: 64, z: 0 });

  const blueprint = useMemo(
    () => generateCastleBlueprint(themeId, sizeId),
    [themeId, sizeId],
  );

  const [currentStep, setCurrentStep] = useState<number>(blueprint.steps.length);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState<1 | 4>(1);
  const [cutawayY, setCutawayY] = useState<number>(GRID_MAX_Y);
  const [lightingMode, setLightingMode] = useState<LightingMode>('daylight');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('overview');
  const [cameraTrigger, setCameraTrigger] = useState<number>(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const [collapsedPhases, setCollapsedPhases] = useState<Record<string, boolean>>({});
  const [selectedStepIdx, setSelectedStepIdx] = useState<number | null>(null);
  const [inspectedVoxel, setInspectedVoxel] = useState<InspectedVoxel | null>(null);

  const [customCmdInput, setCustomCmdInput] = useState('');
  const [customCmdError, setCustomCmdError] = useState<string | null>(null);
  const [customCommands, setCustomCommands] = useState<CustomCommandEntry[]>([]);

  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedCmdKey, setCopiedCmdKey] = useState<string | null>(null);
  const [copiedPhaseId, setCopiedPhaseId] = useState<string | null>(null);

  // Persistent VoxelWorld instance
  const worldRef = useRef<VoxelWorld>(new VoxelWorld());
  const [worldVersion, setWorldVersion] = useState(0);
  const [solidBlockCount, setSolidBlockCount] = useState(0);
  const [activeBounds, setActiveBounds] = useState<VoxelBounds | null>(null);

  // Reset build step to full whenever blueprint changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentStep(blueprint.steps.length);
    setSelectedStepIdx(null);
    setInspectedVoxel(null);
    setCutawayY(GRID_MAX_Y);
  }, [blueprint]);

  // Execute blueprint steps 0..currentStep-1 + custom commands onto VoxelWorld
  useEffect(() => {
    const world = worldRef.current;
    world.clear();

    const stepsToRun = Math.min(currentStep, blueprint.steps.length);
    let lastBounds: VoxelBounds | null = null;

    for (let i = 0; i < stepsToRun; i++) {
      const res = executeMinecraftCommand(
        blueprint.steps[i].canonicalCommand,
        world,
        i,
      );
      if (i === stepsToRun - 1 && res.bounds) {
        lastBounds = res.bounds;
      }
    }

    for (let j = 0; j < customCommands.length; j++) {
      const res = executeMinecraftCommand(
        customCommands[j].raw,
        world,
        blueprint.steps.length + j,
      );
      if (j === customCommands.length - 1 && res.bounds) {
        lastBounds = res.bounds;
      }
    }

    // Only show bounding-box highlight when actively stepping, scrubbing, or selecting a command
    if (selectedStepIdx !== null && selectedStepIdx < stepsToRun) {
      const tempWorld = new VoxelWorld();
      const res = executeMinecraftCommand(
        blueprint.steps[selectedStepIdx].canonicalCommand,
        tempWorld,
        selectedStepIdx,
      );
      setActiveBounds(res.bounds ?? null);
    } else if (stepsToRun < blueprint.steps.length && stepsToRun > 0) {
      setActiveBounds(lastBounds);
    } else {
      setActiveBounds(null);
    }

    setSolidBlockCount(world.countSolidBlocks());
    setWorldVersion((v) => v + 1);
  }, [blueprint, currentStep, selectedStepIdx, customCommands]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = playSpeed === 4 ? 75 : 260;
    const timer = window.setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= blueprint.steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playSpeed, blueprint.steps.length]);

  // Keyboard shortcuts: H toggles dock, Space toggles play/pause (when not typing)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((c) => !c);
      } else if (e.code === 'Space' && view !== 'guide') {
        e.preventDefault();
        handleTogglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleTogglePlay = useCallback(() => {
    setSelectedStepIdx(null);
    setIsPlaying((playing) => {
      if (!playing && currentStep >= blueprint.steps.length) {
        setCurrentStep(0);
      }
      return !playing;
    });
  }, [currentStep, blueprint.steps.length]);

  const formatOptions = useMemo(
    () => ({
      edition,
      coordMode,
      origin,
      anchor,
      aheadOffsetZ: blueprint.aheadOffsetZ,
    }),
    [edition, coordMode, origin, anchor, blueprint.aheadOffsetZ],
  );

  const mcfunctionText = useMemo(() => {
    const base = generateMcfunctionScript(blueprint, formatOptions);
    if (customCommands.length === 0) return base;
    const customLines = customCommands.map((c) =>
      formatCommandForExport(c.raw, {
        ...formatOptions,
        includeSlash: false,
      }),
    );
    return `${base}\n\n# --- Custom Commands ---\n${customLines.join('\n')}`;
  }, [blueprint, formatOptions, customCommands]);

  const phases = useMemo(() => {
    const map = new Map<
      string,
      { phaseId: string; phaseTitle: string; steps: CastleCommandStep[]; volume: number }
    >();
    for (const step of blueprint.steps) {
      let group = map.get(step.phaseId);
      if (!group) {
        group = {
          phaseId: step.phaseId,
          phaseTitle: step.phaseTitle,
          steps: [],
          volume: 0,
        };
        map.set(step.phaseId, group);
      }
      group.steps.push(step);
      group.volume += step.volume;
    }
    return Array.from(map.values());
  }, [blueprint.steps]);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyAll = async () => {
    const allLines = blueprint.steps.map((s) =>
      formatCommandForExport(s.canonicalCommand, { ...formatOptions, includeSlash: true }),
    );
    customCommands.forEach((c) => {
      allLines.push(
        formatCommandForExport(c.raw, { ...formatOptions, includeSlash: true }),
      );
    });
    await copyText(allLines.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  const handleCopyPhase = async (phaseId: string, steps: CastleCommandStep[]) => {
    const lines = steps.map((s) =>
      formatCommandForExport(s.canonicalCommand, { ...formatOptions, includeSlash: true }),
    );
    await copyText(lines.join('\n'));
    setCopiedPhaseId(phaseId);
    setTimeout(() => setCopiedPhaseId(null), 1600);
  };

  const handleCopyCommand = async (key: string, canonical: string) => {
    const formatted = formatCommandForExport(canonical, {
      ...formatOptions,
      includeSlash: true,
    });
    await copyText(formatted);
    setCopiedCmdKey(key);
    setTimeout(() => setCopiedCmdKey(null), 1500);
  };

  const handleDownloadMcfunction = () => {
    const blob = new Blob([mcfunctionText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bastion_${themeId}_${sizeId}.mcfunction`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadDatapackZip = () => {
    const javaScript =
      edition === 'java'
        ? mcfunctionText
        : generateMcfunctionScript(blueprint, { ...formatOptions, edition: 'java' });
    const blob = buildJava263DatapackZip(javaScript);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bastion_${themeId}_${sizeId}_java_26_3.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRunCustomCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = customCmdInput.trim();
    if (!raw) return;

    // Validate against a temporary clone or world probe
    const probe = new VoxelWorld();
    const res = executeMinecraftCommand(raw, probe, blueprint.steps.length + customCommands.length);
    if (!res.ok) {
      setCustomCmdError(res.error ?? 'Invalid command syntax.');
      return;
    }

    setCustomCmdError(null);
    setCustomCommands((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, raw, bounds: res.bounds ?? null },
    ]);
    setCustomCmdInput('');
    setCurrentStep(blueprint.steps.length);
    setIsPlaying(false);
  };

  const selectCommandStep = (stepIdx: number) => {
    setIsPlaying(false);
    setCurrentStep(stepIdx + 1);
    setSelectedStepIdx(stepIdx);
  };

  const triggerCamera = (preset: CameraPresetId) => {
    setCameraPreset(preset);
    setCameraTrigger((n) => n + 1);
  };

  const activeStep =
    selectedStepIdx !== null
      ? blueprint.steps[selectedStepIdx]
      : currentStep > 0
        ? blueprint.steps[Math.min(currentStep - 1, blueprint.steps.length - 1)]
        : null;

  const formatCoordLabel = (x: number, y: number, z: number) => {
    const zAdj = anchor === 'ahead' ? z + blueprint.aheadOffsetZ : z;
    if (coordMode === 'relative') {
      return `~${x} ~${y} ~${zAdj}`;
    }
    return `${origin.x + x} ${origin.y + y} ${origin.z + zAdj}`;
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#111317] text-[#F1F3F5]">
      {/* Strictly 3-zone Top Bar Contract */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-8 border-b border-white/10 bg-[#14171D] px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setView('workbench');
          }}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          BastionCraft
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            type="button"
            onClick={() => setView('workbench')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'workbench' ? 'text-white underline underline-offset-8 decoration-[#D98A2B]' : 'hover:text-white'
            }`}
          >
            Workbench
          </button>
          <button
            type="button"
            onClick={() => setView(view === 'fullscreen' ? 'workbench' : 'fullscreen')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'fullscreen' ? 'text-white underline underline-offset-8 decoration-[#D98A2B]' : 'hover:text-white'
            }`}
          >
            Fullscreen 3D
          </button>
          <button
            type="button"
            onClick={() => setView('guide')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'guide' ? 'text-white underline underline-offset-8 decoration-[#D98A2B]' : 'hover:text-white'
            }`}
          >
            Datapack Guide
          </button>
          <button
            type="button"
            onClick={edition === 'java' ? handleDownloadDatapackZip : handleDownloadMcfunction}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {edition === 'java' ? 'Download Datapack' : 'Download Script'}
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111317] bg-[#D98A2B] rounded-lg hover:bg-[#E59A3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A3C]"
          >
            {copiedAll ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedAll ? 'Copied All' : 'Copy All Commands'}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {view === 'guide' ? (
        <DatapackGuide
          blueprint={blueprint}
          edition={edition}
          mcfunctionText={mcfunctionText}
          onDownloadMcfunction={handleDownloadMcfunction}
          onDownloadDatapackZip={handleDownloadDatapackZip}
          onBackToWorkbench={() => setView('workbench')}
        />
      ) : (
        <main className="flex flex-1 min-h-0 flex-col lg:flex-row overflow-hidden">
          {/* Left Command Workbench Panel (hidden in Fullscreen 3D mode) */}
          {view === 'workbench' && (
            <aside className="flex w-full lg:w-[460px] shrink-0 flex-col border-b lg:border-b-0 lg:border-r border-white/10 bg-[#161920] min-h-0 max-h-[46vh] lg:max-h-none">
              {/* Configuration Header */}
              <div className="shrink-0 border-b border-white/10 p-4 space-y-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h1 className="font-display text-base font-semibold text-white">
                    Castle Command Blueprint
                  </h1>
                  <span className="text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                    {blueprint.steps.length} commands · {solidBlockCount.toLocaleString()} blocks
                  </span>
                </div>

                {/* Theme Selector */}
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(CASTLE_THEMES) as CastleThemeId[]).map((tId) => {
                    const t = CASTLE_THEMES[tId];
                    const active = themeId === tId;
                    const isVolcano = tId === 'volcano';
                    return (
                      <button
                        key={tId}
                        type="button"
                        onClick={() => setThemeId(tId)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          isVolcano ? 'col-span-2' : ''
                        } ${
                          active
                            ? 'border-[#D98A2B] bg-[#D98A2B]/15 text-white'
                            : 'border-white/8 bg-[#1D212A] text-slate-300 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-3 w-3 shrink-0 rounded-sm border border-white/20"
                            style={{ backgroundColor: t.swatchHex }}
                          />
                          <span className="truncate">{t.name}</span>
                        </span>
                        {isVolcano && (
                          <span className="text-[11px] text-slate-400 font-normal truncate shrink-0">
                            {t.subtitle}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Scale & Edition */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-lg bg-[#111317] p-1">
                    {(Object.keys(CASTLE_SIZES) as CastleSizeId[]).map((sId) => (
                      <button
                        key={sId}
                        type="button"
                        onClick={() => setSizeId(sId)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          sizeId === sId
                            ? 'bg-[#252A35] text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {themeId === 'volcano'
                          ? sId === 'outpost'
                            ? 'Compact'
                            : sId === 'keep'
                              ? 'Standard'
                              : 'Colossal'
                          : sId === 'outpost'
                            ? 'Outpost'
                            : sId === 'keep'
                              ? 'Royal Keep'
                              : 'Citadel'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-[#111317] p-1">
                    {(['java', 'bedrock'] as MinecraftEdition[]).map((ed) => (
                      <button
                        key={ed}
                        type="button"
                        onClick={() => setEdition(ed)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          edition === ed
                            ? 'bg-[#252A35] text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {ed === 'java' ? 'Java 26.3' : 'Bedrock'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Coordinates & Anchor */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1 rounded-lg bg-[#111317] p-1">
                    <button
                      type="button"
                      onClick={() => setCoordMode('relative')}
                      className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        coordMode === 'relative'
                          ? 'bg-[#252A35] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Relative (~)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoordMode('absolute')}
                      className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        coordMode === 'absolute'
                          ? 'bg-[#252A35] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Absolute
                    </button>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-[#111317] p-1">
                    <button
                      type="button"
                      onClick={() => setAnchor('ahead')}
                      className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        anchor === 'ahead'
                          ? 'bg-[#252A35] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Ahead (+Z)
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnchor('center')}
                      className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        anchor === 'center'
                          ? 'bg-[#252A35] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Centered
                    </button>
                  </div>
                </div>

                {coordMode === 'absolute' && (
                  <div className="grid grid-cols-3 gap-2 pt-0.5">
                    {(['x', 'y', 'z'] as const).map((axis) => (
                      <label
                        key={axis}
                        className="flex items-center gap-2 rounded-md border border-white/10 bg-[#111317] px-2.5 py-1.5 text-xs"
                      >
                        <span className="font-mono uppercase text-slate-400">{axis}</span>
                        <input
                          type="number"
                          value={origin[axis]}
                          onChange={(e) =>
                            setOrigin((prev) => ({
                              ...prev,
                              [axis]: Number.isFinite(Number(e.target.value))
                                ? Math.round(Number(e.target.value))
                                : 0,
                            }))
                          }
                          className="w-full bg-transparent font-mono text-white focus:outline-none tabular-nums"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Phase-Grouped Command List */}
              <div className="flex-1 overflow-y-auto bastion-scroll divide-y divide-white/8">
                {phases.map((phase) => {
                  const isCollapsed = !!collapsedPhases[phase.phaseId];
                  const isPhaseCopied = copiedPhaseId === phase.phaseId;
                  return (
                    <section key={phase.phaseId} className="bg-[#161920]">
                      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#191D26] border-b border-white/6">
                        <button
                          type="button"
                          onClick={() =>
                            setCollapsedPhases((prev) => ({
                              ...prev,
                              [phase.phaseId]: !prev[phase.phaseId],
                            }))
                          }
                          className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                        >
                          {isCollapsed ? (
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          )}
                          <span className="text-xs font-semibold text-white truncate">
                            {phase.phaseTitle}
                          </span>
                          <span className="text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                            · {phase.steps.length}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyPhase(phase.phaseId, phase.steps)}
                          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white rounded bg-[#111317] border border-white/8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isPhaseCopied ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          {isPhaseCopied ? 'Copied' : 'Copy Phase'}
                        </button>
                      </div>

                      {!isCollapsed && (
                        <div className="divide-y divide-white/6">
                          {phase.steps.map((step) => {
                            const formatted = formatCommandForExport(step.canonicalCommand, {
                              ...formatOptions,
                              includeSlash: true,
                            });
                            const isBuilt = step.index < currentStep;
                            const isSelected = selectedStepIdx === step.index;
                            const cmdKey = `step-${step.index}`;
                            const isCopied = copiedCmdKey === cmdKey;

                            return (
                              <div
                                key={step.index}
                                className={`group px-4 py-2.5 transition-colors ${
                                  isSelected
                                    ? 'bg-[#D98A2B]/14'
                                    : isBuilt
                                      ? 'hover:bg-white/[0.03]'
                                      : 'opacity-45 hover:opacity-80'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <button
                                    type="button"
                                    onClick={() => selectCommandStep(step.index)}
                                    className="flex items-baseline gap-2 text-left min-w-0 flex-1 cursor-pointer"
                                  >
                                    <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                                      {String(step.index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="text-xs font-medium text-slate-100 truncate">
                                      {step.title}
                                    </span>
                                    <span className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                                      · {step.volume.toLocaleString()}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    aria-label={`Copy command ${step.title}`}
                                    onClick={() => handleCopyCommand(cmdKey, step.canonicalCommand)}
                                    className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                                  >
                                    {isCopied ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => selectCommandStep(step.index)}
                                  className="mt-1 block w-full text-left font-mono text-[11px] leading-relaxed text-[#E5B87A] break-all cursor-pointer"
                                >
                                  {formatted}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}

                {customCommands.length > 0 && (
                  <section className="bg-[#161920]">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#191D26] border-b border-white/6">
                      <span className="text-xs font-semibold text-white">
                        08. Custom Additions · {customCommands.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCustomCommands([])}
                        className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                      >
                        Clear Custom
                      </button>
                    </div>
                    <div className="divide-y divide-white/6">
                      {customCommands.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between gap-2 px-4 py-2"
                        >
                          <code className="font-mono text-[11px] text-emerald-300 break-all">
                            {formatCommandForExport(entry.raw, {
                              ...formatOptions,
                              includeSlash: true,
                            })}
                          </code>
                          <button
                            type="button"
                            aria-label="Remove custom command"
                            onClick={() =>
                              setCustomCommands((prev) => prev.filter((c) => c.id !== entry.id))
                            }
                            className="p-1 text-slate-400 hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Live Custom Command Console */}
              <form
                onSubmit={handleRunCustomCommand}
                className="shrink-0 border-t border-white/10 bg-[#12151B] p-3 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customCmdInput}
                    onChange={(e) => {
                      setCustomCmdInput(e.target.value);
                      if (customCmdError) setCustomCmdError(null);
                    }}
                    placeholder="/fill ~-2 ~1 ~8 ~2 ~4 ~8 minecraft:gold_block"
                    className="flex-1 min-w-0 rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 font-mono text-xs text-white placeholder:text-slate-500 focus:border-[#D98A2B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-semibold text-[#111317] bg-[#D98A2B] rounded-lg hover:bg-[#E59A3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Run
                  </button>
                </div>
                {customCmdError && (
                  <p className="text-[11px] text-rose-400">{customCmdError}</p>
                )}
              </form>
            </aside>
          )}

          {/* Right 3D Castle Viewport */}
          <section className="relative flex-1 min-h-0 overflow-hidden bg-[#111317]">
            <CastleViewport3D
              world={worldRef.current}
              worldVersion={worldVersion}
              activeBounds={activeBounds}
              cutawayY={cutawayY}
              lightingMode={lightingMode}
              cameraPreset={cameraPreset}
              cameraTrigger={cameraTrigger}
              anchor={anchor}
              aheadOffsetZ={blueprint.aheadOffsetZ}
              onSelectVoxel={setInspectedVoxel}
            />

            {/* Minimal Top-Left Viewport Readout (no backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute top-4 left-4 flex flex-col gap-2 max-w-md">
              <div className="pointer-events-auto rounded-lg border border-white/12 bg-[#161920]/95 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
                  <span className="font-semibold text-white">{blueprint.theme.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Step {Math.min(currentStep, blueprint.steps.length)} of {blueprint.steps.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{solidBlockCount.toLocaleString()} blocks</span>
                </div>
                {activeStep && (
                  <p className="mt-1 text-[11px] text-slate-400 truncate">
                    {activeStep.title} — {activeStep.description}
                  </p>
                )}
              </div>

              {inspectedVoxel && (
                <div className="pointer-events-auto flex items-start justify-between gap-3 rounded-lg border border-[#D98A2B]/40 bg-[#161920]/95 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#E59A3C]">
                        minecraft:{inspectedVoxel.block}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        ({formatCoordLabel(inspectedVoxel.x, inspectedVoxel.y, inspectedVoxel.z)})
                      </span>
                    </div>
                    {inspectedVoxel.stepIndex >= 0 &&
                      inspectedVoxel.stepIndex < blueprint.steps.length && (
                        <button
                          type="button"
                          onClick={() => selectCommandStep(inspectedVoxel.stepIndex)}
                          className="mt-1 text-[11px] text-slate-300 hover:text-white underline underline-offset-2 cursor-pointer"
                        >
                          Placed by Step {inspectedVoxel.stepIndex + 1}:{' '}
                          {blueprint.steps[inspectedVoxel.stepIndex].title}
                        </button>
                      )}
                  </div>
                  <button
                    type="button"
                    aria-label="Close block inspector"
                    onClick={() => setInspectedVoxel(null)}
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Collapsible Bottom Control Dock (no backdrop-blur over WebGL) */}
            <div
              className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(920px,94%)] transition-transform duration-200 ${
                dockCollapsed ? 'translate-y-[calc(100%-34px)]' : 'translate-y-0'
              }`}
            >
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setDockCollapsed((c) => !c)}
                  className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/12 bg-[#161920]/95 px-3 py-1.5 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  {dockCollapsed ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Show Controls (H)
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Hide Controls (H)
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#161920]/95 px-4 py-3 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Playback Cluster */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Reset build to start"
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedStepIdx(null);
                        setCurrentStep(0);
                      }}
                      className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Previous command"
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedStepIdx(null);
                        setCurrentStep((s) => Math.max(0, s - 1));
                      }}
                      className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111317] bg-[#D98A2B] rounded-lg hover:bg-[#E59A3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          {currentStep >= blueprint.steps.length ? 'Replay Build' : 'Play Build'}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Next command"
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedStepIdx(null);
                        setCurrentStep((s) => Math.min(blueprint.steps.length, s + 1));
                      }}
                      className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlaySpeed((s) => (s === 1 ? 4 : 1))}
                      className="px-2.5 py-1.5 font-mono text-xs font-medium text-slate-300 hover:text-white bg-[#111317] border border-white/10 rounded-lg cursor-pointer tabular-nums"
                    >
                      {playSpeed}x
                    </button>
                  </div>

                  {/* Build Progress & Cutaway Sliders */}
                  <div className="flex flex-1 min-w-[200px] items-center gap-4">
                    <label className="flex flex-1 items-center gap-2 text-xs text-slate-300">
                      <span className="whitespace-nowrap shrink-0">Step</span>
                      <input
                        type="range"
                        min={0}
                        max={blueprint.steps.length}
                        value={currentStep}
                        onChange={(e) => {
                          setIsPlaying(false);
                          setSelectedStepIdx(null);
                          setCurrentStep(Number(e.target.value));
                        }}
                        className="w-full accent-[#D98A2B] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center gap-2 text-xs text-slate-300 w-36 shrink-0">
                      <span className="whitespace-nowrap shrink-0 tabular-nums">
                        Slice Y:{cutawayY >= GRID_MAX_Y ? 'All' : cutawayY}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={GRID_MAX_Y}
                        value={cutawayY}
                        onChange={(e) => setCutawayY(Number(e.target.value))}
                        className="w-full accent-[#D98A2B] cursor-pointer"
                      />
                    </label>
                  </div>

                  {/* Camera Presets & Lighting */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 rounded-lg bg-[#111317] p-1">
                      {(
                        [
                          ['overview', 'Overview'],
                          ['gatehouse', 'Gate'],
                          ['courtyard', 'Keep'],
                          ['aerial', 'Top'],
                        ] as Array<[CameraPresetId, string]>
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => triggerCamera(id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            cameraPreset === id
                              ? 'bg-[#252A35] text-white'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-label="Toggle daylight or twilight lighting"
                      onClick={() =>
                        setLightingMode((m) => (m === 'daylight' ? 'twilight' : 'daylight'))
                      }
                      className="p-2 rounded-lg bg-[#111317] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {lightingMode === 'daylight' ? (
                        <Sun className="w-4 h-4 text-[#E59A3C]" />
                      ) : (
                        <Moon className="w-4 h-4 text-sky-300" />
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label={view === 'fullscreen' ? 'Show command panel' : 'Expand 3D view'}
                      onClick={() =>
                        setView((v) => (v === 'fullscreen' ? 'workbench' : 'fullscreen'))
                      }
                      className="p-2 rounded-lg bg-[#111317] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer lg:hidden"
                    >
                      {view === 'fullscreen' ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
