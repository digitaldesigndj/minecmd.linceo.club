import { Archive, Check, Copy, Download, Terminal } from 'lucide-react';
import { useState } from 'react';
import { CastleBlueprint } from '../engine/castleBlueprint';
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

  const packMcmeta = JAVA_26_3_PACK_MCMETA.trim();
  const runCmd = '/function bastion:build_castle';

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1800);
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
                want the castle origin <code className="font-mono text-[#E59A3C]">(~0 ~0 ~0)</code>.
              </li>
              <li>
                Keep <strong className="text-white">Placement</strong> set to{' '}
                <strong className="text-white">Ahead (+Z)</strong> in the workbench so the fortress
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
              02. Java 26.3 Datapack (.zip or .mcfunction)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Download the ready-to-drop-in <code className="font-mono text-slate-200">.zip</code>{' '}
              datapack containing <code className="font-mono text-slate-200">pack.mcmeta</code>{' '}
              (format <code className="font-mono text-slate-200">121.0</code>) and{' '}
              <code className="font-mono text-slate-200">build_castle.mcfunction</code>, then run all{' '}
              {blueprint.steps.length} commands with one command.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={onDownloadDatapackZip}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111317] bg-[#D98A2B] rounded-lg hover:bg-[#E59A3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Archive className="w-3.5 h-3.5" />
                Download Java 26.3 Datapack (.zip)
              </button>
              <button
                type="button"
                onClick={onDownloadMcfunction}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1D212A] border border-white/12 rounded-lg hover:bg-[#252A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                .mcfunction Only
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
                {copiedRunCmd ? 'Copied /function' : 'Copy /function command'}
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                03. Datapack Folder &amp; Metadata (Java 26.3)
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Drop the .zip directly into saves/&lt;YourWorld&gt;/datapacks/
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
{`bastion_castle_26_3.zip
├── pack.mcmeta
└── data/
    └── bastion/
        └── function/
            └── build_castle.mcfunction`}
            </pre>
            <pre className="rounded-lg bg-[#0D0F13] border border-white/8 p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
              {packMcmeta}
            </pre>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            After placing the datapack in your world&apos;s <code className="font-mono text-slate-200">datapacks/</code> folder, run{' '}
            <code className="font-mono text-slate-200">/reload</code> in Java 26.3, stand at your desired origin, and run{' '}
            <code className="font-mono text-[#E59A3C]">/function bastion:build_castle</code>.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#161920] p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Complete Function Preview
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
