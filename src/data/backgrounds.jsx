import React from 'react';
import { EXTRA_BACKGROUNDS } from './extraBackgrounds';

// Static metadata for meteor streaks so there's zero re-render jitter
const METEORS = [
  { top: '-6%', left: '18%', delay: '0s', duration: 3.4, len: '110px', color: 'from-emerald-400/90' },
  { top: '4%', left: '42%', delay: '1.2s', duration: 4.1, len: '140px', color: 'from-teal-300/90' },
  { top: '-8%', left: '66%', delay: '0.6s', duration: 3.1, len: '125px', color: 'from-amber-300/85' },
  { top: '12%', left: '84%', delay: '2.1s', duration: 3.8, len: '130px', color: 'from-emerald-300/90' },
  { top: '-4%', left: '92%', delay: '2.8s', duration: 4.4, len: '100px', color: 'from-zinc-200/80' },
  { top: '22%', left: '28%', delay: '3.2s', duration: 3.6, len: '120px', color: 'from-teal-400/85' },
  { top: '-10%', left: '54%', delay: '1.9s', duration: 3.3, len: '135px', color: 'from-emerald-400/90' },
  { top: '18%', left: '74%', delay: '0.3s', duration: 4.0, len: '95px', color: 'from-amber-200/80' }
];

// Static metadata for floating ember orbs
const EMBERS = [
  { size: '340px', top: '8%', left: '14%', bg: 'rgba(245, 158, 11, 0.32)', dur: 14, anim: 'ember-drift-a' },
  { size: '280px', top: '52%', left: '62%', bg: 'rgba(234, 88, 12, 0.28)', dur: 17, anim: 'ember-drift-b' },
  { size: '260px', top: '18%', left: '68%', bg: 'rgba(20, 184, 166, 0.24)', dur: 19, anim: 'ember-drift-a' },
  { size: '220px', top: '62%', left: '18%', bg: 'rgba(251, 191, 36, 0.22)', dur: 15, anim: 'ember-drift-b' },
  { size: '180px', top: '38%', left: '42%', bg: 'rgba(244, 63, 94, 0.16)', dur: 21, anim: 'ember-drift-a' }
];

// Static metadata for CRT vertical column pulses
const CRT_PULSES = [
  { left: '12%', dur: 5.5, delay: '0s', h: '180px', color: 'via-emerald-400/50' },
  { left: '29%', dur: 7.2, delay: '1.8s', h: '220px', color: 'via-teal-400/40' },
  { left: '48%', dur: 6.1, delay: '0.9s', h: '160px', color: 'via-emerald-300/45' },
  { left: '67%', dur: 8.0, delay: '2.7s', h: '240px', color: 'via-amber-400/35' },
  { left: '84%', dur: 6.4, delay: '1.3s', h: '190px', color: 'via-emerald-400/50' }
];

export const SPEED_OPTIONS = [
  { id: 'slow', label: 'Slow', multiplier: 0.55 },
  { id: 'normal', label: 'Normal', multiplier: 1 },
  { id: 'fast', label: 'Fast', multiplier: 1.85 }
];

const CLASSIC_BACKGROUNDS = [
  {
    id: 'drifting-emerald-grid',
    name: 'Drifting Emerald Grid',
    shortName: 'Emerald Grid',
    tag: 'Signature',
    accentDot: 'bg-emerald-400',
    accentBorder: 'border-emerald-500/30',
    accentText: 'text-emerald-300',
    description: 'Subtle moving 14×24 grid lines paired with a gently breathing top-center emerald spotlight glow.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#070a09]">
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:14px_24px]"
            style={{
              animationName: 'grid-drift',
              animationDuration: `${14 / speedMultiplier}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          <div
            className="absolute left-0 right-0 -top-12 m-auto h-[360px] w-[420px] rounded-full bg-emerald-500 blur-[110px]"
            style={{
              opacity: 0.22 * glowIntensity,
              animationName: 'glow-breathe',
              animationDuration: `${7 / speedMultiplier}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          <div
            className="absolute left-1/2 bottom-[-160px] -translate-x-1/2 h-[300px] w-[600px] rounded-full bg-teal-600 blur-[140px]"
            style={{ opacity: 0.1 * glowIntensity }}
          />
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#070a09]">
  <div className="absolute inset-0 animate-[grid-drift_14s_linear_infinite] bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:14px_24px]" />
  <div className="absolute left-0 right-0 -top-12 m-auto h-[360px] w-[420px] animate-[glow-breathe_7s_ease-in-out_infinite] rounded-full bg-emerald-500 opacity-20 blur-[110px]" />
</div>`,
    css: `@keyframes grid-drift {
  0% { background-position: 0px 0px; }
  100% { background-position: 28px 48px; }
}

@keyframes glow-breathe {
  0%, 100% { transform: scale(1) translateY(0px); opacity: 0.72; }
  50% { transform: scale(1.16) translateY(14px); opacity: 1; }
}`
  },
  {
    id: 'aurora-silk-ribbons',
    name: 'Aurora Silk Ribbons',
    shortName: 'Aurora Silk',
    tag: 'Organic',
    accentDot: 'bg-teal-400',
    accentBorder: 'border-teal-500/30',
    accentText: 'text-teal-300',
    description: 'Slowly morphing and drifting emerald, teal, and warm amber gradient bands blurred over deep charcoal.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#080909]">
          <div
            className="absolute -left-24 top-0 h-[55%] w-[85%] rounded-full bg-gradient-to-r from-emerald-500/40 via-teal-400/30 to-transparent blur-[100px]"
            style={{
              opacity: 0.65 * glowIntensity,
              animationName: 'aurora-float-1',
              animationDuration: `${18 / speedMultiplier}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          <div
            className="absolute -right-24 top-[22%] h-[50%] w-[75%] rounded-full bg-gradient-to-l from-amber-500/30 via-emerald-500/20 to-transparent blur-[110px]"
            style={{
              opacity: 0.6 * glowIntensity,
              animationName: 'aurora-float-2',
              animationDuration: `${22 / speedMultiplier}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          <div
            className="absolute bottom-[-18%] left-[15%] h-[52%] w-[70%] rounded-full bg-gradient-to-tr from-teal-500/35 via-emerald-400/20 to-transparent blur-[120px]"
            style={{
              opacity: 0.55 * glowIntensity,
              animationName: 'aurora-float-3',
              animationDuration: `${16 / speedMultiplier}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#080909]">
  <div className="absolute -left-24 top-0 h-[55%] w-[85%] animate-[aurora-float-1_18s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-emerald-500/30 via-teal-400/25 to-transparent blur-[100px]" />
  <div className="absolute -right-24 top-[22%] h-[50%] w-[75%] animate-[aurora-float-2_22s_ease-in-out_infinite] rounded-full bg-gradient-to-l from-amber-500/25 via-emerald-500/15 to-transparent blur-[110px]" />
  <div className="absolute -bottom-[18%] left-[15%] h-[52%] w-[70%] animate-[aurora-float-3_16s_ease-in-out_infinite] rounded-full bg-gradient-to-tr from-teal-500/25 via-emerald-400/15 to-transparent blur-[120px]" />
</div>`,
    css: `@keyframes aurora-float-1 {
  0%, 100% { transform: translate(0%, 0%) rotate(-12deg) scale(1); }
  33% { transform: translate(12%, -8%) rotate(-6deg) scale(1.1); }
  66% { transform: translate(-8%, 6%) rotate(-18deg) scale(0.95); }
}

@keyframes aurora-float-2 {
  0%, 100% { transform: translate(0%, 0%) rotate(14deg) scale(1.05); }
  50% { transform: translate(-14%, 10%) rotate(6deg) scale(0.92); }
}

@keyframes aurora-float-3 {
  0%, 100% { transform: translate(0%, 0%) scale(1); }
  50% { transform: translate(10%, -12%) scale(1.18); }
}`
  },
  {
    id: 'meteor-beam-shower',
    name: 'Meteor Beam Shower',
    shortName: 'Meteor Shower',
    tag: 'Dynamic',
    accentDot: 'bg-amber-400',
    accentBorder: 'border-amber-500/30',
    accentText: 'text-amber-300',
    description: 'Diagonal glowing light streaks falling gracefully across a crisp dark zinc dot-grid sky.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-zinc-950">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff1c_1px,transparent_1px)] bg-[size:20px_20px]" />
          <div
            className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-500/10 to-transparent"
            style={{ opacity: glowIntensity }}
          />
          {METEORS.map((m, i) => (
            <span
              key={i}
              className={`absolute h-[1.5px] rounded-full bg-gradient-to-r ${m.color} to-transparent`}
              style={{
                top: m.top,
                left: m.left,
                width: m.len,
                opacity: glowIntensity,
                boxShadow: '0 0 12px rgba(52, 211, 153, 0.55)',
                animationName: 'meteor-fall',
                animationDuration: `${m.duration / speedMultiplier}s`,
                animationTimingFunction: 'linear',
                animationDelay: m.delay,
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
          ))}
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-zinc-950">
  <div className="absolute inset-0 bg-[radial-gradient(#ffffff1c_1px,transparent_1px)] bg-[size:20px_20px]" />
  {[...Array(6)].map((_, i) => (
    <span
      key={i}
      className="absolute h-[1.5px] w-[120px] rounded-full bg-gradient-to-r from-emerald-400 to-transparent animate-[meteor-fall_3.5s_linear_infinite]"
      style={{
        top: \`\${(i * 12) - 8}%\`,
        left: \`\${20 + i * 14}%\`,
        animationDelay: \`\${i * 0.7}s\`,
      }}
    />
  ))}
</div>`,
    css: `@keyframes meteor-fall {
  0% { transform: rotate(215deg) translateX(0); opacity: 0; }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: rotate(215deg) translateX(-900px); opacity: 0; }
}`
  },
  {
    id: 'tactical-radar-sweep',
    name: 'Tactical Radar Sweep',
    shortName: 'Radar Sweep',
    tag: 'HUD',
    accentDot: 'bg-emerald-400',
    accentBorder: 'border-emerald-500/30',
    accentText: 'text-emerald-300',
    description: 'Rotating conic-gradient radar beam sweeping over concentric dark rings with pulsing target blips.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden bg-[#060908]">
          <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-500/15" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-emerald-500/15" />
          {[220, 380, 540, 720].map((size) => (
            <div
              key={size}
              className="absolute rounded-full border border-emerald-500/15"
              style={{ width: `${size}px`, height: `${size}px` }}
            />
          ))}
          <div
            className="absolute h-[820px] w-[820px] rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 295deg, rgba(16, 185, 129, 0.34) 360deg)',
              opacity: 0.9 * glowIntensity,
              animationName: 'radar-spin',
              animationDuration: `${6.5 / speedMultiplier}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          {[
            { top: '36%', left: '58%', delay: '0.4s' },
            { top: '58%', left: '40%', delay: '2.1s' },
            { top: '28%', left: '44%', delay: '4.0s' }
          ].map((b, i) => (
            <span
              key={i}
              className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400"
              style={{
                top: b.top,
                left: b.left,
                boxShadow: '0 0 14px rgba(52, 211, 153, 0.95)',
                opacity: glowIntensity,
                animationName: 'blip-pulse',
                animationDuration: `${6.5 / speedMultiplier}s`,
                animationTimingFunction: 'ease-out',
                animationDelay: b.delay,
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
          ))}
          <div className="absolute h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 flex h-full w-full items-center justify-center overflow-hidden bg-[#060908]">
  <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-500/15" />
  <div className="absolute inset-y-0 left-1/2 w-px bg-emerald-500/15" />
  {[220, 380, 540, 720].map((size) => (
    <div key={size} className="absolute rounded-full border border-emerald-500/15" style={{ width: size, height: size }} />
  ))}
  <div
    className="absolute h-[820px] w-[820px] animate-[radar-spin_6.5s_linear_infinite] rounded-full"
    style={{ background: 'conic-gradient(from 0deg, transparent 295deg, rgba(16,185,129,0.34) 360deg)' }}
  />
</div>`,
    css: `@keyframes radar-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes blip-pulse {
  0%, 100% { transform: scale(0.75); opacity: 0.15; }
  18% { transform: scale(1.3); opacity: 1; }
  45% { transform: scale(0.9); opacity: 0.25; }
}`
  },
  {
    id: 'synthwave-horizon-grid',
    name: 'Synthwave Horizon Grid',
    shortName: 'Synth Horizon',
    tag: '3D Grid',
    accentDot: 'bg-rose-500',
    accentBorder: 'border-rose-500/30',
    accentText: 'text-rose-300',
    description: '3D perspective scrolling amber-and-crimson floor grid receding into a glowing dusk horizon.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#090607]">
          <div
            className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 h-[220px] w-[520px] rounded-full bg-gradient-to-r from-amber-500/40 via-rose-500/45 to-orange-500/40 blur-[90px]"
            style={{ opacity: 0.85 * glowIntensity }}
          />
          <div className="absolute inset-x-0 top-[46%] h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/75 to-transparent shadow-[0_0_20px_rgba(244,63,94,0.8)]" />
          <div
            className="absolute inset-x-0 bottom-0 top-[46%] overflow-hidden"
            style={{ perspective: '420px' }}
          >
            <div
              className="absolute -left-[40%] -right-[40%] -top-[10%] bottom-[-60%] bg-[linear-gradient(to_right,rgba(244,63,94,0.38)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.35)_1px,transparent_1px)] bg-[size:64px_64px]"
              style={{
                transform: 'rotateX(70deg)',
                transformOrigin: 'top center',
                opacity: 0.85 * glowIntensity,
                animationName: 'synth-scroll',
                animationDuration: `${2.8 / speedMultiplier}s`,
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#090607] to-transparent" />
          </div>
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#090607]">
  <div className="absolute left-1/2 top-[38%] h-[220px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-amber-500/35 via-rose-500/40 to-orange-500/35 blur-[90px]" />
  <div className="absolute inset-x-0 top-[46%] h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/75 to-transparent" />
  <div className="absolute inset-x-0 bottom-0 top-[46%] overflow-hidden [perspective:420px]">
    <div className="absolute -left-[40%] -right-[40%] -top-[10%] -bottom-[60%] origin-top [transform:rotateX(70deg)] animate-[synth-scroll_2.8s_linear_infinite] bg-[linear-gradient(to_right,rgba(244,63,94,0.38)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.35)_1px,transparent_1px)] bg-[size:64px_64px]" />
  </div>
</div>`,
    css: `@keyframes synth-scroll {
  0% { background-position: 0px 0px; }
  100% { background-position: 0px 64px; }
}`
  },
  {
    id: 'floating-ember-orbs',
    name: 'Floating Ember Orbs',
    shortName: 'Ember Orbs',
    tag: 'Ambient',
    accentDot: 'bg-orange-400',
    accentBorder: 'border-amber-500/30',
    accentText: 'text-amber-300',
    description: 'Warm amber, orange, and teal softly blurred bokeh orbs drifting gently along organic curved paths.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#0a0807]">
          {EMBERS.map((orb, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-[85px]"
              style={{
                width: orb.size,
                height: orb.size,
                top: orb.top,
                left: orb.left,
                backgroundColor: orb.bg,
                opacity: 0.9 * glowIntensity,
                animationName: orb.anim,
                animationDuration: `${orb.dur / speedMultiplier}s`,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
          ))}
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#0a0807]">
  <div className="absolute left-[14%] top-[8%] h-[340px] w-[340px] animate-[ember-drift-a_14s_ease-in-out_infinite] rounded-full bg-amber-500/30 blur-[85px]" />
  <div className="absolute left-[62%] top-[52%] h-[280px] w-[280px] animate-[ember-drift-b_17s_ease-in-out_infinite] rounded-full bg-orange-600/25 blur-[85px]" />
  <div className="absolute left-[68%] top-[18%] h-[260px] w-[260px] animate-[ember-drift-a_19s_ease-in-out_infinite] rounded-full bg-teal-500/20 blur-[85px]" />
</div>`,
    css: `@keyframes ember-drift-a {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(55px, -45px) scale(1.12); }
  66% { transform: translate(-40px, -25px) scale(0.9); }
}

@keyframes ember-drift-b {
  0%, 100% { transform: translate(0px, 0px) scale(0.95); }
  50% { transform: translate(-65px, 40px) scale(1.15); }
}`
  },
  {
    id: 'crt-scanline-matrix',
    name: 'CRT Scanline Matrix',
    shortName: 'CRT Matrix',
    tag: 'Retro Tech',
    accentDot: 'bg-emerald-300',
    accentBorder: 'border-emerald-500/30',
    accentText: 'text-emerald-200',
    description: 'Fine moving CRT scanlines layered with vertical glowing light pulses descending down faint grid columns.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#060807]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.035)_50%,rgba(0,0,0,0.28)_50%)] bg-[size:100%_4px]"
            style={{
              animationName: 'crt-scanline',
              animationDuration: `${10 / speedMultiplier}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          {CRT_PULSES.map((p, i) => (
            <div
              key={i}
              className={`absolute top-0 w-[1.5px] bg-gradient-to-b from-transparent ${p.color} to-transparent`}
              style={{
                left: p.left,
                height: p.h,
                opacity: glowIntensity,
                animationName: 'column-pulse',
                animationDuration: `${p.dur / speedMultiplier}s`,
                animationTimingFunction: 'linear',
                animationDelay: p.delay,
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
          ))}
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#060807]">
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
  <div className="absolute inset-0 animate-[crt-scanline_10s_linear_infinite] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.035)_50%,rgba(0,0,0,0.28)_50%)] bg-[size:100%_4px]" />
  <div className="absolute left-[29%] top-0 h-[200px] w-[1.5px] animate-[column-pulse_6s_linear_infinite] bg-gradient-to-b from-transparent via-emerald-400/50 to-transparent" />
</div>`,
    css: `@keyframes crt-scanline {
  0% { background-position: 0 0; }
  100% { background-position: 0 100%; }
}

@keyframes column-pulse {
  0% { transform: translateY(-100%); opacity: 0; }
  20% { opacity: 0.9; }
  80% { opacity: 0.9; }
  100% { transform: translateY(100vh); opacity: 0; }
}`
  },
  {
    id: 'pulsing-sonar-dots',
    name: 'Pulsing Sonar Dots',
    shortName: 'Sonar Dots',
    tag: 'Minimal',
    accentDot: 'bg-zinc-300',
    accentBorder: 'border-zinc-500/30',
    accentText: 'text-zinc-200',
    description: 'Radial staggered wave ripples expanding outward across a dense dark zinc dot matrix.',
    render: ({ speedMultiplier, isPlaying, glowIntensity }) => {
      const playState = isPlaying ? 'running' : 'paused';
      return (
        <div className="absolute inset-0 h-full w-full overflow-hidden bg-zinc-950">
          <div
            className="absolute inset-0 bg-[radial-gradient(#a1a1aa40_1px,transparent_1px)] bg-[size:16px_16px]"
            style={{
              animationName: 'dot-shimmer',
              animationDuration: `${6 / speedMultiplier}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationPlayState: playState
            }}
          />
          {[0, 1.4, 2.8, 4.2].map((delay, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-emerald-400/40"
              style={{
                boxShadow: 'inset 0 0 36px rgba(52, 211, 153, 0.18), 0 0 28px rgba(52, 211, 153, 0.14)',
                opacity: glowIntensity,
                animationName: 'sonar-wave',
                animationDuration: `${5.6 / speedMultiplier}s`,
                animationTimingFunction: 'ease-out',
                animationDelay: `${delay / speedMultiplier}s`,
                animationIterationCount: 'infinite',
                animationPlayState: playState
              }}
            />
          ))}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full bg-teal-500/20 blur-[70px]"
            style={{ opacity: glowIntensity }}
          />
        </div>
      );
    },
    jsx: `<div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-zinc-950">
  <div className="absolute inset-0 bg-[radial-gradient(#a1a1aa40_1px,transparent_1px)] bg-[size:16px_16px]" />
  {[0, 1.4, 2.8, 4.2].map((delay) => (
    <div
      key={delay}
      className="absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-emerald-400/40 animate-[sonar-wave_5.6s_ease-out_infinite]"
      style={{ animationDelay: \`\${delay}s\` }}
    />
  ))}
</div>`,
    css: `@keyframes sonar-wave {
  0% { transform: translate(-50%, -50%) scale(0.12); opacity: 0.85; }
  80% { opacity: 0.25; }
  100% { transform: translate(-50%, -50%) scale(1.65); opacity: 0; }
}

@keyframes dot-shimmer {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 0.85; }
}`
  }
];

export const BACKGROUNDS = [...EXTRA_BACKGROUNDS, ...CLASSIC_BACKGROUNDS];
