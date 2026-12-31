import React from 'react';
import { Code2, LayoutGrid, Gauge, SunMedium } from 'lucide-react';
import { BACKGROUNDS, SPEED_OPTIONS } from '../data/backgrounds';

export default function StageView({
  activeBg,
  setSelectedId,
  setViewMode,
  isPlaying,
  speedId,
  setSpeedId,
  glowIntensity,
  setGlowIntensity,
  openDrawerFor
}) {
  return (
    <main className="relative z-10 flex min-h-[calc(100vh-80px)] flex-col justify-between px-4 py-8 sm:px-6">
      <div className="my-auto flex flex-col items-center text-center">
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border ${activeBg.accentBorder} bg-zinc-950/60 px-3.5 py-1 font-mono text-[11px] font-medium ${activeBg.accentText} backdrop-blur-md`}
        >
          <span className={`h-2 w-2 rounded-full ${activeBg.accentDot}`} />
          <span>{activeBg.tag} Preset</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-300">{isPlaying ? 'Running' : 'Paused'}</span>
        </div>

        <h2 className="font-display max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,.6)] sm:text-7xl">
          {activeBg.name}
        </h2>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-zinc-300">
          {activeBg.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => openDrawerFor(activeBg.id)}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-lg transition hover:bg-zinc-200"
          >
            <Code2 className="h-3.5 w-3.5" />
            View code
          </button>
          <button
            onClick={() => setViewMode('gallery')}
            className="flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-950/60 px-4 py-2.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/30 hover:bg-zinc-900/80"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-violet-400" />
            Compare all 16 live
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-6xl rounded-3xl border border-white/10 bg-zinc-950/55 p-3.5 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-white/10 pb-2.5">
          {BACKGROUNDS.map((bg) => {
            const isActive = bg.id === activeBg.id;
            return (
              <button
                key={bg.id}
                onClick={() => setSelectedId(bg.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'border-white/25 bg-white text-zinc-950 shadow-sm'
                    : 'border-white/5 bg-white/[0.03] text-zinc-400 hover:border-white/15 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${bg.accentDot}`} />
                <span>{bg.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <Gauge className="h-3.5 w-3.5 text-violet-400" />
              Speed
            </span>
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

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <SunMedium className="h-3.5 w-3.5 text-amber-400" />
              Glow
            </span>
            <input
              type="range"
              min="0.4"
              max="1.5"
              step="0.05"
              value={glowIntensity}
              onChange={(e) => setGlowIntensity(parseFloat(e.target.value))}
              className="h-1.5 w-28 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-violet-400 sm:w-36"
            />
            <span className="w-10 text-right font-mono text-[11px] text-zinc-300">
              {Math.round(glowIntensity * 100)}%
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
