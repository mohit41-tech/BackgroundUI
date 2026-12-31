import React from 'react';
import { X, Check, Copy } from 'lucide-react';

export default function CodeDrawer({
  drawerBg,
  speedObj,
  isPlaying,
  glowIntensity,
  copiedKey,
  copyText,
  onClose
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 rounded-full ${drawerBg.accentDot}`} />
            <div>
              <h2 className="text-sm font-semibold text-white">{drawerBg.name}</h2>
              <p className="font-mono text-[10px] text-zinc-400">
                Copy both snippets into your React + Tailwind project
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="relative h-28 w-full overflow-hidden rounded-xl border border-white/10">
            {drawerBg.render({
              speedMultiplier: speedObj.multiplier,
              isPlaying,
              glowIntensity
            })}
            <div className="absolute bottom-2 left-2.5 rounded-md border border-white/10 bg-zinc-950/75 px-2 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-sm">
              Live Preview ({speedObj.label})
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300">
                  1
                </span>
                <span className="font-mono text-xs font-medium text-zinc-200">
                  React / JSX (Tailwind classes)
                </span>
              </div>
              <button
                onClick={() => copyText(drawerBg.jsx, 'jsx')}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-violet-400/50 hover:bg-zinc-800"
              >
                {copiedKey === 'jsx' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-violet-400" />
                    <span className="text-violet-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy JSX</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/80 p-4 font-mono text-[11px] leading-relaxed text-violet-300">
              <code>{drawerBg.jsx}</code>
            </pre>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                  2
                </span>
                <span className="font-mono text-xs font-medium text-zinc-200">
                  CSS @keyframes (index.css)
                </span>
              </div>
              <button
                onClick={() => copyText(drawerBg.css, 'css')}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-amber-400/50 hover:bg-zinc-800"
              >
                {copiedKey === 'css' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-amber-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy CSS</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/80 p-4 font-mono text-[11px] leading-relaxed text-amber-200">
              <code>{drawerBg.css}</code>
            </pre>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-zinc-400">
            <p className="font-semibold text-zinc-200">Integration Tip</p>
            <p className="mt-1">
              Wrap your page content in a <code className="font-mono text-zinc-200">relative min-h-screen</code> container so the <code className="font-mono text-zinc-200">-z-10</code> background stays pinned behind your UI without interfering with clicks or scrolling.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
