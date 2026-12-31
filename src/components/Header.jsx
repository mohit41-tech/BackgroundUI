import React from 'react';
import { Activity, Maximize2, LayoutGrid, Pause, Play, EyeOff, Code2 } from 'lucide-react';

export default function Header({
  viewMode,
  setViewMode,
  isPlaying,
  setIsPlaying,
  setHideUI,
  onOpenCode
}) {
  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-950/60 px-4 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-400">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white">
              Animated Dark Backgrounds Lab
            </h1>
            <p className="font-mono text-[10px] text-zinc-400">
              16 animated CSS backgrounds
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-white/10 bg-zinc-900/90 p-0.5">
            <button
              onClick={() => setViewMode('stage')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                viewMode === 'stage'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Stage</span>
            </button>
            <button
              onClick={() => setViewMode('gallery')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                viewMode === 'gallery'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Gallery Grid</span>
            </button>
          </div>

          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800"
            title="Spacebar to toggle"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden md:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-violet-400" />
                <span className="hidden md:inline">Play</span>
              </>
            )}
          </button>

          {viewMode === 'stage' && (
            <button
              onClick={() => setHideUI(true)}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800"
              title="Inspect pure background"
            >
              <EyeOff className="h-3.5 w-3.5 text-zinc-300" />
              <span className="hidden md:inline">Hide UI</span>
            </button>
          )}

          <button
            onClick={onOpenCode}
            className="flex items-center gap-1.5 rounded-lg bg-violet-400 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-violet-300"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Get Code</span>
          </button>
        </div>
      </div>
    </header>
  );
}
