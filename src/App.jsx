import React, { useState, useEffect, useMemo } from 'react';
import { Eye } from 'lucide-react';
import { BACKGROUNDS, SPEED_OPTIONS } from './data/backgrounds';
import Header from './components/Header';
import StageView from './components/StageView';
import GalleryView from './components/GalleryView';
import CodeDrawer from './components/CodeDrawer';
import CursorSpotlight from './components/CursorSpotlight';

export default function App() {
  const [selectedId, setSelectedId] = useState(BACKGROUNDS[0].id);
  const [viewMode, setViewMode] = useState('stage'); // 'stage' | 'gallery'
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedId, setSpeedId] = useState('normal');
  const [glowIntensity, setGlowIntensity] = useState(1); // 0.4 -> 1.5
  const [hideUI, setHideUI] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTargetId, setDrawerTargetId] = useState(BACKGROUNDS[0].id);
  const [copiedKey, setCopiedKey] = useState(null);

  const speedObj = SPEED_OPTIONS.find((s) => s.id === speedId) || SPEED_OPTIONS[1];
  const activeBg = useMemo(
    () => BACKGROUNDS.find((b) => b.id === selectedId) || BACKGROUNDS[0],
    [selectedId]
  );
  const drawerBg = useMemo(
    () => BACKGROUNDS.find((b) => b.id === drawerTargetId) || activeBg,
    [drawerTargetId, activeBg]
  );

  const copyText = (text, key) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 1800);
      }).catch(() => fallbackCopy(text, key));
    } else {
      fallbackCopy(text, key);
    }
  };

  const fallbackCopy = (text, key) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch (err) {
      console.error('Copy failed:', err);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const openDrawerFor = (id) => {
    setDrawerTargetId(id);
    setDrawerOpen(true);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (drawerOpen) setDrawerOpen(false);
        else if (hideUI) setHideUI(false);
      } else if (!drawerOpen && e.target.tagName !== 'INPUT' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const step = e.key === 'ArrowRight' ? 1 : -1;
        setSelectedId((id) => {
          const i = BACKGROUNDS.findIndex((b) => b.id === id);
          return BACKGROUNDS[(i + step + BACKGROUNDS.length) % BACKGROUNDS.length].id;
        });
      } else if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen, hideUI]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-zinc-950 font-sans text-zinc-100 selection:bg-violet-500/30 selection:text-violet-200">
      {viewMode === 'stage' && (
        <div className="pointer-events-none fixed inset-0 z-0">
          {activeBg.render({
            speedMultiplier: speedObj.multiplier,
            isPlaying,
            glowIntensity,
            showSample: hideUI
          })}
        </div>
      )}

      {viewMode === 'stage' && <CursorSpotlight />}

      {hideUI && viewMode === 'stage' && (
        <button
          onClick={() => setHideUI(false)}
          className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/80 px-4 py-2 text-xs font-medium text-zinc-100 shadow-2xl backdrop-blur-md transition hover:border-violet-400/50 hover:bg-zinc-900"
        >
          <Eye className="h-3.5 w-3.5 text-violet-400" />
          Show HUD
        </button>
      )}

      {!hideUI && (
        <Header
          viewMode={viewMode}
          setViewMode={setViewMode}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          setHideUI={setHideUI}
          onOpenCode={() => openDrawerFor(activeBg.id)}
        />
      )}

      {viewMode === 'stage' && !hideUI && (
        <StageView
          activeBg={activeBg}
          setSelectedId={setSelectedId}
          setViewMode={setViewMode}
          isPlaying={isPlaying}
          speedId={speedId}
          setSpeedId={setSpeedId}
          glowIntensity={glowIntensity}
          setGlowIntensity={setGlowIntensity}
          openDrawerFor={openDrawerFor}
        />
      )}

      {viewMode === 'gallery' && (
        <GalleryView
          speedId={speedId}
          setSpeedId={setSpeedId}
          speedObj={speedObj}
          isPlaying={isPlaying}
          glowIntensity={glowIntensity}
          setSelectedId={setSelectedId}
          setViewMode={setViewMode}
          openDrawerFor={openDrawerFor}
        />
      )}

      {drawerOpen && (
        <CodeDrawer
          drawerBg={drawerBg}
          speedObj={speedObj}
          isPlaying={isPlaying}
          glowIntensity={glowIntensity}
          copiedKey={copiedKey}
          copyText={copyText}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </div>
  );
}
