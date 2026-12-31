import React from 'react';
import { Maximize2, Code2 } from 'lucide-react';
import { BACKGROUNDS, SPEED_OPTIONS } from '../data/backgrounds';

export default function GalleryView({
  speedId,
  setSpeedId,
  speedObj,
  isPlaying,
  glowIntensity,
  setSelectedId,
  setViewMode,
  openDrawerFor
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white">
            Live Gallery Grid
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            All 16 animated backgrounds running simultaneously. Click any card to inspect full-screen or grab its code.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase text-zinc-500">Speed:</span>
          <div className="flex items-center rounded-lg border border-white/10 bg-zinc-900 p-0.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSpeedId(opt.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                  speedId === opt.id
                    ? 'bg-violet-400 font-semibold text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {BACKGROUNDS.map((bg) => (
          <div
            key={bg.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-2xl hover:shadow-violet-500/10"
          >
            <button
              onClick={() => {
                setSelectedId(bg.id);
                setViewMode('stage');
              }}
              className="relative h-44 w-full overflow-hidden border-b border-white/10 text-left focus:outline-none"
            >
              {bg.render({
                speedMultiplier: speedObj.multiplier,
                isPlaying,
                glowIntensity
              })}
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-md">
                <span className={`h-1.5 w-1.5 rounded-full ${bg.accentDot}`} />
                {bg.tag}
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-zinc-950/90 px-3 py-1.5 text-xs font-medium text-white shadow-xl">
                  <Maximize2 className="h-3.5 w-3.5 text-violet-400" />
                  Preview Full-Screen
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold text-white">{bg.name}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                  {bg.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedId(bg.id);
                    setViewMode('stage');
                  }}
                  className="flex-1 rounded-lg bg-zinc-100 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                >
                  Open Stage
                </button>
                <button
                  onClick={() => openDrawerFor(bg.id)}
                  className="flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800"
                >
                  <Code2 className="h-3.5 w-3.5 text-violet-400" />
                  Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
