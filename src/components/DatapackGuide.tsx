import { Archive, Check, Copy, Download, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  CASTLE_SIZES,
  CASTLE_THEMES,
  CastleBlueprint,
  CastleSizeId,
  CastleThemeId,
  getDatapackFunctionId,
  getSizeLabelForTheme,
} from '../engine/castleBlueprint';
import { MinecraftEdition } from '../engine/minecraftCommands';
import { JAVA_26_3_PACK_MCMETA } from '../engine/zipDatapack';

interface DatapackGuideProps {
  blueprint: CastleBlueprint;
  edition: MinecraftEdition;
  mcfunctionText: string;
  onDownloadMcfunction: () => void;
  onDownloadDatapackZip: () => void;
  onBackToWorkbench: () => void;
}

export function DatapackGuide({
  blueprint,
  edition,
  mcfunctionText,
  onDownloadMcfunction,
  onDownloadDatapackZip,
  onBackToWorkbench,
}: DatapackGuideProps) {
  const [copiedPackMeta, setCopiedPackMeta] = useState(false);
  const [copiedRunCmd, setCopiedRunCmd] = useState(false);
  const [copiedFnKey, setCopiedFnKey] = useState<string | null>(null);

  const packMcmeta = JAVA_26_3_PACK_MCMETA.trim();
  const activeFunctionId = getDatapackFunctionId(blueprint.theme.id, blueprint.size.id);
  const runCmd = `/function bastion:${activeFunctionId}`;

  const themeIds = Object.keys(CASTLE_THEMES) as CastleThemeId[];
  const sizeIds = Object.keys(CASTLE_SIZES) as CastleSizeId[];
  const totalFunctions = themeIds.length * sizeIds.length;

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const copyFunctionCmd = async (fnId: string) => {
    try {
      await navigator.clipboard.writeText(`/function bastion:${fnId}`);
      setCopiedFnKey(fnId);
      setTimeout(() => setCopiedFnKey(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bastion-scroll bg-[#111317] px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#D98A2B]">
              Execution Reference ·{' '}
              {edition === 'java'
                ? 'Minecraft Java Edition 26.3 (Data Pack Format 121.0)'
                : 'Bedrock Edition 26.x / 1.21+'}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
              Running the {blueprint.theme.name} Commands in Minecraft
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Every generated command obeys Minecraft Java 26.3&apos;s 32,768-block per-fill limit,
              uses persistent leaf and hanging lantern block states so nothing decays or detaches, and
              exports with <code className="font-mono text-slate-200">pack_format 121</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToWorkbench}
            className="px-4 py-2 text-xs font-medium text-white bg-[#1D212A] border border-white/12 rounded-lg hover:bg-[#252A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Return to 3D Workbench
          </button>
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              01. Instant Chat Paste (No Files Needed)
            </h2>
            <ol className="space-y-2.5 text-sm text-slate-300 leading-relaxed list-decimal list-inside">
              <li>
                Open a Creative or Cheats-enabled Java 26.3 world and stand on flat ground where you
                want the build origin <code className="font-mono text-[#E59A3C]">(~0 ~0 ~0)</code>.
              </li>
              <li>
                Keep <strong className="text-white">Placement</strong> set to{' '}
                <strong className="text-white">Ahead (+Z)</strong> in the workbench so the structure
                builds in front of you instead of around your feet.
              </li>
              <li>
                In Minecraft, press <code className="font-mono text-white">T</code> to open chat,
                copy any phase or individual command, and paste with{' '}
                <code className="font-mono text-white">Ctrl+V</code>.
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              02. Java 26.3 Multi-Build Datapack (.zip)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              The <code className="font-mono text-slate-200">.zip</code> datapack bundles{' '}
              <strong className="text-white">all {totalFunctions} build options</strong> as separate
              functions under <code className="font-mono text-slate-200">bastion:&lt;theme&gt;/&lt;size&gt;</code>,
              plus <code className="font-mono text-slate-200">bastion:build_castle</code> linked to
              your active selection.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={onDownloadDatapackZip}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111317] bg-[#D98A2B] rounded-lg hover:bg-[#E59A3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Archive className="w-3.5 h-3.5" />
                Download All-Builds Datapack (.zip)
              </button>
              <button
                type="button"
                onClick={onDownloadMcfunction}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1D212A] border border-white/12 rounded-lg hover:bg-[#252A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Active .mcfunction Only
              </button>
              <button
                type="button"
                onClick={() => copyText(runCmd, setCopiedRunCmd)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1D212A] border border-white/12 rounded-lg hover:bg-[#252A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedRunCmd ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Terminal className="w-3.5 h-3.5" />
                )}
                {copiedRunCmd ? 'Copied /function' : 'Copy Active /function'}
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                03. Datapack Functions &amp; Metadata (Java 26.3)
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Drop the .zip directly into saves/&lt;YourWorld&gt;/datapacks/ and run /reload
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyText(packMcmeta, setCopiedPackMeta)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#1D212A] border border-white/12 rounded-lg hover:bg-[#252A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedPackMeta ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedPackMeta ? 'Copied pack.mcmeta' : 'Copy pack.mcmeta'}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <pre className="rounded-lg bg-[#0D0F13] border border-white/8 p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`bastioncraft_all_builds_java_26_3.zip
├── pack.mcmeta
└── data/bastion/function/
    ├── build_castle.mcfunction
    ├── medieval/{outpost,royal_keep,citadel}.mcfunction
    ├── blackstone/{outpost,royal_keep,citadel}.mcfunction
    ├── desert/{outpost,royal_keep,citadel}.mcfunction
    ├── deepslate/{outpost,royal_keep,citadel}.mcfunction
    ├── volcano/{compact,standard,colossal}.mcfunction
    └── mansion/{manor,estate,grand_mansion}.mcfunction`}
            </pre>
            <pre className="rounded-lg bg-[#0D0F13] border border-white/8 p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
              {packMcmeta}
            </pre>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                All Included /function Commands ({totalFunctions})
              </h3>
              <span className="text-[11px] text-slate-500">Click any entry to copy command</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {themeIds.map((tId) => {
                const theme = CASTLE_THEMES[tId];
                return (
                  <div
                    key={tId}
                    className="rounded-lg border border-white/8 bg-[#111317] p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm border border-white/20"
                        style={{ backgroundColor: theme.swatchHex }}
                      />
                      <span className="text-xs font-semibold text-white truncate">
                        {theme.name}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {sizeIds.map((sId) => {
                        const fnId = getDatapackFunctionId(tId, sId);
                        const isActive = fnId === activeFunctionId;
                        const isCopied = copiedFnKey === fnId;
                        return (
                          <button
                            key={fnId}
                            type="button"
                            onClick={() => copyFunctionCmd(fnId)}
                            className={`flex w-full items-center justify-between gap-2 rounded px-2 py-1 text-left text-[11px] transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#D98A2B]/15 text-[#E59A3C] border border-[#D98A2B]/35'
                                : 'bg-[#191D26] text-slate-300 hover:bg-[#232834] hover:text-white border border-transparent'
                            }`}
                          >
                            <span className="truncate font-mono">
                              {getSizeLabelForTheme(tId, sId)}
                            </span>
                            <span className="shrink-0 flex items-center gap-1 text-[10px] text-slate-400">
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  bastion:{fnId}
                                </>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            After placing the datapack in your world&apos;s <code className="font-mono text-slate-200">datapacks/</code> folder, run{' '}
            <code className="font-mono text-slate-200">/reload</code> in Java 26.3, stand at your desired origin, and run{' '}
            <code className="font-mono text-[#E59A3C]">{runCmd}</code> (or{' '}
            <code className="font-mono text-slate-200">/function bastion:build_castle</code> for your currently selected build).
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Active Function Preview ({activeFunctionId})
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">
              {blueprint.steps.length} commands · {blueprint.totalVolumeOps.toLocaleString()} total block writes
            </span>
          </div>
          <pre className="max-h-72 overflow-y-auto bastion-scroll rounded-lg bg-[#0D0F13] border border-white/8 p-4 text-xs font-mono text-slate-300 leading-relaxed">
            {mcfunctionText}
          </pre>
        </section>
      </div>
    </div>
  );
}
