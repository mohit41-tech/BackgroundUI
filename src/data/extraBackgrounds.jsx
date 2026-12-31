import React from 'react';

// Each preset is one HTML + CSS pair, so the live preview and the copied code always match.
// --s = speed, --play = running/paused, --glow = intensity (all have fallbacks).
const base = `position:absolute;inset:0;overflow:hidden`;
const anim = (name, secs, extra = 'linear infinite') =>
  `animation:${name} calc(${secs}s / var(--s,1)) ${extra};animation-play-state:var(--play,running)`;

const SampleChat = () => (
  <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-md flex-col gap-2 p-4 text-xs text-white">
    <p className="self-start rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2">Hey! How does this theme look?</p>
    <p className="self-end rounded-2xl rounded-br-sm bg-indigo-600 px-3 py-2">Calm and easy to read.</p>
  </div>
);

function make({ html, css, sample, ...meta }) {
  return {
    ...meta,
    css,
    jsx: `<div className="absolute inset-0 -z-10">\n  ${html.replace(/class=/g, 'className=')}\n</div>`,
    render: ({ speedMultiplier, isPlaying, glowIntensity, showSample = true }) => (
      <div
        className="absolute inset-0"
        style={{ '--s': speedMultiplier, '--play': isPlaying ? 'running' : 'paused', '--glow': glowIntensity }}
      >
        <style>{css}</style>
        <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: html }} />
        {sample && showSample && <SampleChat />}
      </div>
    )
  };
}

export const EXTRA_BACKGROUNDS = [
  make({
    id: 'emberwood-grid', name: 'Emberwood Grid', shortName: 'Emberwood', tag: 'New',
    accentDot: 'bg-emerald-400', accentBorder: 'border-emerald-500/30', accentText: 'text-emerald-300',
    description: 'A drifting grid under an emerald spotlight, with golden and crimson embers below.',
    html: `<div class="ew"><i></i><i></i><b></b><b></b><b></b></div>`,
    css: `.ew{${base};background:#050706}
.ew i{position:absolute;inset:0}
.ew i:nth-of-type(1){background-image:radial-gradient(#ffffff14 1px,transparent 1px);background-size:22px 22px}
.ew i:nth-of-type(2){background-image:linear-gradient(90deg,#fbbf2422 1px,transparent 1px),linear-gradient(#34d39922 1px,transparent 1px);background-size:14px 24px;${anim('ew-drift', 4)}}
.ew b{position:absolute;border-radius:50%;filter:blur(90px);${anim('ew-breathe', 7, 'ease-in-out infinite alternate')}}
.ew b:nth-of-type(1){left:25%;top:-25%;width:50%;height:60%;background:#10b981;opacity:calc(.4 * var(--glow,1))}
.ew b:nth-of-type(2){left:-15%;bottom:-30%;width:55%;height:60%;background:#f59e0b;opacity:calc(.22 * var(--glow,1));animation-delay:-3s}
.ew b:nth-of-type(3){right:-15%;bottom:-30%;width:55%;height:60%;background:#dc2626;opacity:calc(.28 * var(--glow,1));animation-delay:-5s}
@keyframes ew-drift{to{background-position:14px 24px}}
@keyframes ew-breathe{from{transform:scale(.95)}to{transform:scale(1.15) translateY(14px)}}`
  }),
  make({
    id: 'chat-calm', name: 'Chat Calm', shortName: 'Chat Calm', tag: 'Chat',
    accentDot: 'bg-indigo-400', accentBorder: 'border-indigo-500/30', accentText: 'text-indigo-300',
    description: 'A quiet dotted backdrop with soft glows, made to sit behind messages.',
    sample: true,
    html: `<div class="cc"><i></i><i></i></div>`,
    css: `.cc{${base};background:#0b0d14 radial-gradient(#ffffff12 1px,transparent 1px);background-size:22px 22px}
.cc i{position:absolute;width:70%;height:60%;border-radius:50%;filter:blur(80px);opacity:calc(.25 * var(--glow,1));${anim('cc-drift', 20, 'ease-in-out infinite alternate')}}
.cc i:nth-child(1){left:-20%;top:-15%;background:#6366f1}
.cc i:nth-child(2){right:-20%;bottom:-15%;background:#0d9488;animation-delay:-10s}
@keyframes cc-drift{to{transform:translate(20%,15%) scale(1.15)}}`
  }),
  make({
    id: 'inferno-grid', name: 'Inferno Drift Grid', shortName: 'Inferno Grid', tag: 'New',
    accentDot: 'bg-amber-400', accentBorder: 'border-orange-500/30', accentText: 'text-amber-300',
    description: 'A golden and crimson grid drifting over deep black.',
    html: `<div class="ig"><i></i><b></b><b></b></div>`,
    css: `.ig{${base};background:#050302}
.ig i{position:absolute;inset:0;background-image:linear-gradient(90deg,#fbbf2433 1px,transparent 1px),linear-gradient(#f9731633 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(ellipse at center,#000 30%,transparent 85%);mask-image:radial-gradient(ellipse at center,#000 30%,transparent 85%);${anim('ig-drift', 6)}}
.ig b{position:absolute;width:60%;height:60%;border-radius:50%;filter:blur(90px);opacity:calc(.35 * var(--glow,1));${anim('ig-breathe', 7, 'ease-in-out infinite alternate')}}
.ig b:nth-of-type(1){left:-10%;top:-20%;background:#f59e0b}
.ig b:nth-of-type(2){right:-10%;bottom:-20%;background:#dc2626;animation-delay:-4s}
@keyframes ig-drift{to{background-position:40px 40px}}
@keyframes ig-breathe{from{transform:scale(.9)}to{transform:scale(1.2) translate(5%,5%)}}`
  }),
  make({
    id: 'fireflies', name: 'Midnight Fireflies', shortName: 'Fireflies', tag: 'New',
    accentDot: 'bg-lime-400', accentBorder: 'border-lime-500/30', accentText: 'text-lime-300',
    description: 'Warm points of light floating and blinking in a dark forest night.',
    html: `<div class="ff"><i></i><i></i></div>`,
    css: `.ff{${base};background:radial-gradient(ellipse at bottom,#0f2a1d,#030706 70%)}
.ff i{position:absolute;inset:-200px;background-image:radial-gradient(3px 3px at 40px 60px,#fde68a,transparent),radial-gradient(2px 2px at 150px 130px,#bef264,transparent),radial-gradient(4px 4px at 100px 180px,#fbbf2488,transparent);background-size:200px 200px;opacity:var(--glow,1);${anim('ff-float', 12, 'ease-in-out infinite alternate')}}
.ff i:nth-child(2){background-size:290px 290px;animation-duration:calc(8s / var(--s,1));animation-delay:-3s}
@keyframes ff-float{0%{transform:translate(0,0);opacity:.2}50%{opacity:1}100%{transform:translate(60px,-90px);opacity:.4}}`
  }),
  make({
    id: 'ocean-silk', name: 'Ocean Silk Waves', shortName: 'Ocean Waves', tag: 'New',
    accentDot: 'bg-cyan-400', accentBorder: 'border-cyan-500/30', accentText: 'text-cyan-300',
    description: 'Layered translucent waves rolling slowly under a deep navy sky.',
    html: `<div class="ow"><i></i><i></i><i></i></div>`,
    css: `.ow{${base};background:linear-gradient(#030712,#0c1a33)}
.ow i{position:absolute;left:50%;top:65%;width:200vmax;height:200vmax;margin-left:-100vmax;border-radius:43%;background:#0891b2;opacity:calc(.22 * var(--glow,1));${anim('ow-roll', 14)}}
.ow i:nth-child(2){top:70%;background:#2563eb;animation-duration:calc(19s / var(--s,1))}
.ow i:nth-child(3){top:75%;background:#4f46e5;animation-duration:calc(25s / var(--s,1))}
@keyframes ow-roll{to{transform:rotate(360deg)}}`
  }),
  make({
    id: 'liquid-mesh', name: 'Liquid Mesh Gradient', shortName: 'Liquid Mesh', tag: 'New',
    accentDot: 'bg-violet-400', accentBorder: 'border-violet-500/30', accentText: 'text-violet-300',
    description: 'Violet, cyan and rose blobs that morph and blend like slow liquid light.',
    html: `<div class="lm"><i></i><i></i><i></i></div>`,
    css: `.lm{${base};background:#07060f}
.lm i{position:absolute;width:60%;height:75%;filter:blur(60px);mix-blend-mode:screen;opacity:calc(.55 * var(--glow,1));${anim('lm-move', 14, 'ease-in-out infinite alternate')}}
.lm i:nth-child(1){left:-5%;top:-10%;background:#7c3aed}
.lm i:nth-child(2){right:-5%;top:10%;background:#0891b2;animation-delay:-5s}
.lm i:nth-child(3){left:25%;bottom:-25%;background:#db2777;animation-delay:-9s}
@keyframes lm-move{0%{border-radius:40% 60% 70% 30%;transform:translate(0,0) rotate(0)}100%{border-radius:70% 30% 40% 60%;transform:translate(18%,12%) rotate(120deg) scale(1.15)}}`
  }),
  make({
    id: 'warp-starfield', name: 'Parallax Starfield', shortName: 'Starfield', tag: 'New', accentDot: 'bg-sky-400', accentBorder: 'border-sky-500/30', accentText: 'text-sky-300',
    description: 'Three layers of stars drifting at different depths over a deep blue nebula.',
    html: `<div class="sf"><i></i><i></i><i></i></div>`,
    css: `.sf{${base};background:radial-gradient(ellipse at 70% 20%,#172554,#030512 65%)}
.sf i{position:absolute;inset:0;opacity:var(--glow,1);background-image:radial-gradient(1px 1px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 130px 90px,#bae6fd,transparent),radial-gradient(1.5px 1.5px at 70px 160px,#fff,transparent);background-size:200px 200px;${anim('sf-drift', 30)}}
.sf i:nth-child(2){transform:scale(1.6);animation-duration:calc(20s / var(--s,1))}
.sf i:nth-child(3){transform:scale(2.4);animation-duration:calc(12s / var(--s,1))}
@keyframes sf-drift{from{background-position:0 0}to{background-position:-200px 200px}}`
  }),
  make({
    id: 'prism-vortex', name: 'Prism Vortex', shortName: 'Vortex', tag: 'New', accentDot: 'bg-fuchsia-400', accentBorder: 'border-fuchsia-500/30', accentText: 'text-fuchsia-300',
    description: 'A rotating conic spectrum, softened into a halo around a dark centre.',
    html: `<div class="pv"><i></i><b></b></div>`,
    css: `.pv{${base};background:#05040a}
.pv i{position:absolute;left:50%;top:50%;width:90vmax;height:90vmax;margin:-45vmax;border-radius:50%;background:conic-gradient(#0000,#6366f1,#0000 30%,#ec4899,#0000 60%,#22d3ee,#0000);filter:blur(40px);opacity:calc(.6 * var(--glow,1));${anim('pv-spin', 18)}}
.pv b{position:absolute;inset:0;background:radial-gradient(circle,#05040a 8%,#0000 45%,#05040a 80%)}
@keyframes pv-spin{to{transform:rotate(360deg)}}`
  }),
  make({
    id: 'light-rays', name: 'Skylight Rays', shortName: 'Light Rays', tag: 'New', accentDot: 'bg-indigo-400', accentBorder: 'border-indigo-500/30', accentText: 'text-indigo-300',
    description: 'Soft beams fanning down from above and swaying slowly.',
    html: `<div class="lr"><i></i><i></i></div>`,
    css: `.lr{${base};background:#060714}
.lr i{position:absolute;inset:-20% -30% 0;background:repeating-conic-gradient(from 0deg at 50% 0%,#0000 0 7deg,#818cf866 10deg,#0000 14deg 21deg);-webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000,#0000 70%);mask-image:radial-gradient(ellipse at 50% 0%,#000,#0000 70%);filter:blur(8px);transform-origin:50% 0;opacity:var(--glow,1);${anim('lr-sway', 9, 'ease-in-out infinite alternate')}}
.lr i:nth-child(2){opacity:calc(.6 * var(--glow,1));animation-duration:calc(14s / var(--s,1));animation-direction:alternate-reverse}
@keyframes lr-sway{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}`
  })
];
