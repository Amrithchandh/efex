import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, FastForward } from 'lucide-react';
import {
  FEST_INFO,
  FRAME_SEQUENCES,
  getEventById,
  getDisplayTitle,
} from '../data/efexData';

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const pad3 = (n) => String(n).padStart(3, '0');

function getFrameUrl(seqKey, oneBasedIndex) {
  const seq = FRAME_SEQUENCES[seqKey];
  return `${seq.basePath}/${pad3(oneBasedIndex)}.${seq.ext}`;
}

/**
 * Exact drawCover math so canvas visuals and interactive prop hotspots
 * stay pixel-locked across every viewport aspect ratio and resize.
 */
function getCoverRect(imgW, imgH, viewW, viewH, overscan = 1.012, yBias = 0.48) {
  const imgRatio = imgW / imgH;
  const canvasRatio = viewW / viewH;

  let drawW;
  let drawH;
  if (canvasRatio > imgRatio) {
    drawW = viewW * overscan;
    drawH = drawW / imgRatio;
  } else {
    drawH = viewH * overscan;
    drawW = drawH * imgRatio;
  }

  return {
    dx: (viewW - drawW) / 2,
    dy: (viewH - drawH) * yBias,
    drawW,
    drawH,
  };
}

function getNearestLoaded(arr, targetIdx) {
  if (arr[targetIdx]?.complete && arr[targetIdx].naturalWidth) return arr[targetIdx];
  const len = arr.length;
  for (let offset = 1; offset < len; offset++) {
    const left = targetIdx - offset;
    if (left >= 0 && arr[left]?.complete && arr[left].naturalWidth) return arr[left];
    const right = targetIdx + offset;
    if (right < len && arr[right]?.complete && arr[right].naturalWidth) return arr[right];
  }
  return null;
}

/**
 * Calibrated keyframe bounding boxes (normalized 0..1 of 1920x1080 source frame)
 * across the continuous 193-frame `erasio_8events` sequence.
 * Each tuple: [0-based frameIndex, cx, cy, w, h]
 */
const PROP_TRACKS = [
  {
    eventId: 'efootball',
    minFrame: 34,
    maxFrame: 85,
    keys: [
      [34, 0.35, 0.56, 0.065, 0.13],
      [44, 0.305, 0.57, 0.08, 0.15],
      [57, 0.26, 0.58, 0.105, 0.19],
      [69, 0.195, 0.59, 0.13, 0.23],
      [81, 0.055, 0.62, 0.125, 0.26],
      [85, 0.015, 0.63, 0.09, 0.25],
    ],
  },
  {
    eventId: 'auction',
    minFrame: 34,
    maxFrame: 85,
    keys: [
      [34, 0.65, 0.58, 0.08, 0.11],
      [44, 0.695, 0.59, 0.10, 0.12],
      [57, 0.75, 0.595, 0.14, 0.14],
      [69, 0.82, 0.615, 0.175, 0.17],
      [81, 0.94, 0.65, 0.15, 0.18],
      [85, 0.975, 0.66, 0.11, 0.17],
    ],
  },
  {
    eventId: 'ace-of-fate',
    minFrame: 42,
    maxFrame: 136,
    keys: [
      [42, 0.375, 0.535, 0.05, 0.095],
      [57, 0.365, 0.54, 0.055, 0.10],
      [69, 0.345, 0.54, 0.065, 0.115],
      [81, 0.315, 0.545, 0.075, 0.125],
      [95, 0.285, 0.555, 0.09, 0.145],
      [109, 0.23, 0.57, 0.12, 0.185],
      [121, 0.155, 0.6, 0.15, 0.23],
      [134, 0.035, 0.635, 0.095, 0.24],
    ],
  },
  {
    eventId: 'casino-games',
    minFrame: 92,
    maxFrame: 142,
    keys: [
      [92, 0.625, 0.51, 0.065, 0.09],
      [109, 0.615, 0.52, 0.075, 0.105],
      [121, 0.63, 0.53, 0.09, 0.115],
      [129, 0.77, 0.6, 0.17, 0.15],
      [134, 0.855, 0.65, 0.22, 0.17],
      [142, 0.94, 0.69, 0.15, 0.15],
    ],
  },
  {
    eventId: 'mini-militia',
    minFrame: 134,
    maxFrame: 192,
    keys: [
      [134, 0.38, 0.56, 0.075, 0.095],
      [151, 0.355, 0.565, 0.1, 0.125],
      [167, 0.32, 0.58, 0.13, 0.165],
      [185, 0.275, 0.61, 0.17, 0.225],
      [192, 0.25, 0.62, 0.185, 0.245],
    ],
  },
  {
    eventId: 'mathematics-presentation',
    minFrame: 134,
    maxFrame: 192,
    keys: [
      [134, 0.64, 0.555, 0.08, 0.125],
      [151, 0.665, 0.555, 0.105, 0.165],
      [167, 0.705, 0.57, 0.14, 0.205],
      [185, 0.76, 0.59, 0.185, 0.265],
      [192, 0.785, 0.6, 0.2, 0.285],
    ],
  },
];

function sampleTrack(keys, frameFloat) {
  if (frameFloat <= keys[0][0]) return keys[0];
  const last = keys[keys.length - 1];
  if (frameFloat >= last[0]) return last;

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frameFloat >= a[0] && frameFloat <= b[0]) {
      const t = (frameFloat - a[0]) / Math.max(1e-5, b[0] - a[0]);
      return [
        frameFloat,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        a[3] + (b[3] - a[3]) * t,
        a[4] + (b[4] - a[4]) * t,
      ];
    }
  }
  return last;
}

// Timeline breakpoints across normalized 0..1 scroll progress
const ACT1_END = 0.38;
const SEAM_START = 0.34;
const SEAM_PEAK = 0.39;
const SEAM_END = 0.44;
const ACT2_START = 0.39;
const ACT2_END = 1.0;

export function ScrollExperience({ onSelectEvent, onSkipIntro, onCornerAnchor }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  const odFramesRef = useRef(new Array(FRAME_SEQUENCES.opendoor.count).fill(null));
  const evFramesRef = useRef(new Array(FRAME_SEQUENCES.events.count).fill(null));

  const targetPRef = useRef(0);
  const smoothPRef = useRef(0);
  const lastRenderKeyRef = useRef('');

  const [loadPct, setLoadPct] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  const [uiState, setUiState] = useState({
    heroOpacity: 1,
    heroY: 0,
    cueOpacity: 1,
    seamAlpha: 0,
    hotspots: [],
  });

  // Progressive WebP frame preloader
  useEffect(() => {
    let cancelled = false;
    const odCount = FRAME_SEQUENCES.opendoor.count;
    const evCount = FRAME_SEQUENCES.events.count;
    const total = odCount + evCount;
    let loaded = 0;

    const loadSingle = (seqKey, idx) =>
      new Promise((resolve) => {
        const arr = seqKey === 'opendoor' ? odFramesRef.current : evFramesRef.current;
        if (arr[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(seqKey, idx + 1);
        const done = () => {
          if (!cancelled) {
            arr[idx] = img;
            loaded += 1;
            if (seqKey === 'opendoor' && idx === 0) {
              setHeroReady(true);
              lastRenderKeyRef.current = '';
            }
            if (loaded % 6 === 0 || loaded === total) {
              setLoadPct(Math.round((loaded / total) * 100));
            }
          }
          resolve();
        };
        img.onload = done;
        img.onerror = done;
      });

    const queue = [];
    const seen = new Set();
    const push = (seqKey, idx) => {
      const key = `${seqKey}:${idx}`;
      if (!seen.has(key)) {
        seen.add(key);
        queue.push([seqKey, idx]);
      }
    };

    push('opendoor', 0);
    push('opendoor', odCount - 1);
    push('events', 0);
    push('events', 47);
    push('events', 119);
    push('events', 185);
    push('events', evCount - 1);

    for (let i = 0; i < odCount; i += 6) push('opendoor', i);
    for (let i = 0; i < evCount; i += 8) push('events', i);
    for (let i = 0; i < odCount; i++) push('opendoor', i);
    for (let i = 0; i < evCount; i++) push('events', i);

    const runPool = async (concurrency = 8) => {
      let cursor = 0;
      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const item = queue[cursor++];
          await loadSingle(item[0], item[1]);
        }
      };
      await Promise.all(Array.from({ length: concurrency }, worker));
    };

    loadSingle('opendoor', 0).then(() => {
      if (!cancelled) runPool(8);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Main smooth rAF scroll-scrub + hotspot projection loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.visualViewport ? Math.round(window.visualViewport.height) : window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastRenderKeyRef.current = '';
    };

    const readScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const viewH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const scrollable = wrapper.offsetHeight - viewH;
      if (scrollable <= 0) return 0;
      return clamp(-rect.top / scrollable, 0, 1);
    };

    resize();
    targetPRef.current = readScroll();
    smoothPRef.current = targetPRef.current;

    const onScroll = () => {
      targetPRef.current = readScroll();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    window.visualViewport?.addEventListener('resize', resize);

    let rafId;
    let lastUiCommit = 0;

    const tick = (now) => {
      const target = targetPRef.current;
      const diff = target - smoothPRef.current;
      if (Math.abs(diff) < 0.00015) {
        smoothPRef.current = target;
      } else {
        smoothPRef.current += diff * 0.14;
      }
      const p = smoothPRef.current;

      const w = window.innerWidth;
      const h = window.visualViewport ? Math.round(window.visualViewport.height) : window.innerHeight;
      const isAct1 = p < SEAM_PEAK;

      let seqKey;
      let frameFloat;
      let frameIdx;
      let overscan;
      let yBias;

      if (isAct1) {
        seqKey = 'opendoor';
        const localP = clamp(p / ACT1_END, 0, 1);
        frameFloat = localP * (FRAME_SEQUENCES.opendoor.count - 1);
        frameIdx = Math.round(frameFloat);
        const seamZoom =
          p > SEAM_START ? clamp((p - SEAM_START) / (SEAM_PEAK - SEAM_START), 0, 1) * 0.065 : 0;
        overscan = 1.012 + seamZoom;
        yBias = 0.5;
      } else {
        seqKey = 'events';
        const localP = clamp((p - ACT2_START) / (ACT2_END - ACT2_START), 0, 1);
        frameFloat = localP * (FRAME_SEQUENCES.events.count - 1);
        frameIdx = Math.round(frameFloat);
        const settle =
          p < SEAM_END ? (1 - clamp((p - SEAM_PEAK) / (SEAM_END - SEAM_PEAK), 0, 1)) * 0.04 : 0;
        overscan = 1.015 + settle;
        yBias = 0.48;
      }

      const img =
        seqKey === 'opendoor'
          ? getNearestLoaded(odFramesRef.current, frameIdx)
          : getNearestLoaded(evFramesRef.current, frameIdx);

      const rect = img?.naturalWidth
        ? getCoverRect(img.naturalWidth, img.naturalHeight, w, h, overscan, yBias)
        : getCoverRect(1920, 1080, w, h, overscan, yBias);

      const renderKey = `${seqKey}:${frameIdx}:${Math.round(overscan * 1000)}:${w}x${h}:${img?.src || 'none'}`;
      if (renderKey !== lastRenderKeyRef.current) {
        ctx.fillStyle = '#080b09';
        ctx.fillRect(0, 0, w, h);
        if (img) {
          ctx.drawImage(img, rect.dx, rect.dy, rect.drawW, rect.drawH);
          lastRenderKeyRef.current = renderKey;
        }
      }

      if (now - lastUiCommit > 16 || Math.abs(diff) < 0.00015) {
        lastUiCommit = now;

        const heroOpacity = 1 - clamp((p - 0.01) / 0.1, 0, 1);
        const heroY = -clamp(p / 0.14, 0, 1) * 56;
        const cueOpacity = 1 - clamp(p / 0.045, 0, 1);

        let seamAlpha = 0;
        if (p >= SEAM_START && p <= SEAM_END) {
          if (p <= SEAM_PEAK) {
            seamAlpha = clamp((p - SEAM_START) / (SEAM_PEAK - SEAM_START), 0, 1);
          } else {
            seamAlpha = 1 - clamp((p - SEAM_PEAK) / (SEAM_END - SEAM_PEAK), 0, 1);
          }
          seamAlpha = Math.pow(seamAlpha, 1.35);
        }

        const hotspots = [];
        if (!isAct1 && seamAlpha < 0.35) {
          for (const track of PROP_TRACKS) {
            if (frameFloat < track.minFrame || frameFloat > track.maxFrame) continue;
            const [, nx, ny, nw, nh] = sampleTrack(track.keys, frameFloat);
            const px = rect.dx + nx * rect.drawW;
            const py = rect.dy + ny * rect.drawH;
            const pw = Math.max(58, nw * rect.drawW);
            const ph = Math.max(58, nh * rect.drawH);

            const fadeIn = clamp((frameFloat - track.minFrame) / 4, 0, 1);
            const fadeOut = track.maxFrame >= 192 ? 1 : clamp((track.maxFrame - frameFloat) / 4, 0, 1);
            const alpha = Math.min(fadeIn, fadeOut) * (1 - seamAlpha * 1.4);

            if (alpha > 0.05 && px > 24 && px < w - 24 && py > 68 && py < h - 24) {
              hotspots.push({
                eventId: track.eventId,
                x: Math.round(px),
                y: Math.round(py),
                w: Math.round(Math.min(pw, w * 0.42)),
                h: Math.round(Math.min(ph, h * 0.34)),
                alpha: Math.min(1, Math.max(0, alpha)),
              });
            }
          }
        }

        setUiState({
          heroOpacity,
          heroY,
          cueOpacity,
          seamAlpha,
          hotspots,
        });

        // Report live pixel coordinate of bottom-right corner mark on desktop walkthrough
        if (onCornerAnchor) {
          const wrapperRect = wrapper.getBoundingClientRect();
          const inWalkthrough = wrapperRect.bottom > h * 0.55;
          if (inWalkthrough && w >= 640) {
            const cx = rect.dx + 0.905 * rect.drawW;
            const cy = rect.dy + 0.83 * rect.drawH;
            if (cx > w * 0.65 && cx < w - 12 && cy > h * 0.6 && cy < h - 12) {
              onCornerAnchor({ x: Math.round(cx), y: Math.round(cy) });
            } else {
              onCornerAnchor(null);
            }
          } else {
            onCornerAnchor(null);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      window.visualViewport?.removeEventListener('resize', resize);
    };
  }, [onCornerAnchor]);

  return (
    <section
      id="experience"
      ref={wrapperRef}
      className="relative w-full h-[480vh] sm:h-[600vh] lg:h-[720vh] bg-[#080b09]"
      aria-label="EFEX 2027 Scroll Experience"
    >
      {/* Sticky full-viewport stage (dvh avoids mobile address-bar jump) */}
      <div className="sticky top-0 w-full h-screen supports-[height:100dvh]:h-[100dvh] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block will-change-transform"
          style={{ filter: 'contrast(1.05) saturate(1.08) brightness(1.03)' }}
        />

        {/* Refined luminous vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 92% 88% at 50% 48%, rgba(8,11,9,0) 62%, rgba(8,11,9,0.28) 88%, rgba(8,11,9,0.62) 100%)',
          }}
        />
        {/* Soft left-side scrim strictly during Hero */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: uiState.heroOpacity,
            background:
              'linear-gradient(96deg, rgba(8,11,9,0.72) 0%, rgba(8,11,9,0.26) 40%, rgba(8,11,9,0.0) 70%)',
          }}
        />

        {/* Clean interactive gold-pin hotspots locked onto the continuous hall video */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {uiState.hotspots.map((hs) => {
            const ev = getEventById(hs.eventId);
            if (!ev) return null;
            const label = getDisplayTitle(ev);
            return (
              <button
                key={hs.eventId}
                type="button"
                aria-label={`Open ${label} details and registration`}
                onClick={(e) => onSelectEvent(ev, e.currentTarget)}
                className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
                style={{
                  left: `${hs.x}px`,
                  top: `${hs.y}px`,
                  width: `${hs.w}px`,
                  height: `${hs.h}px`,
                  opacity: hs.alpha,
                }}
              >
                <span className="absolute inset-0 rounded-full border border-[#ebd096]/0 bg-[#ebd096]/0 transition-all duration-300 group-hover:border-[#ebd096]/70 group-hover:bg-[#ebd096]/10 group-hover:shadow-[0_0_32px_rgba(212,175,106,0.45)]" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ebd096]/55" />
                  <span className="relative inline-flex h-2.5 w-2.5 rotate-45 border border-[#0a0d0b]/60 bg-[#ebd096] shadow-[0_0_10px_rgba(235,208,150,0.9)] transition-transform duration-300 group-hover:scale-125" />
                </span>
                <span className="pointer-events-none absolute left-1/2 -top-9 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-[#0b130f]/92 backdrop-blur-md border border-[#d4af6a]/55 px-3 py-1 text-[11px] font-medium text-[#f5eedf] shadow-xl opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                  <span className="text-[#ebd096] font-semibold">{ev.number}</span>
                  <span>{label}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#ebd096]" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Initial loading indicator */}
        {!heroReady && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0a0d0b] text-[#f2eadb]">
            <img
              src="/logo-efex.png"
              alt="EFEX"
              className="w-24 h-auto mb-5 drop-shadow-[0_0_24px_rgba(212,175,106,0.3)]"
            />
            <div className="w-44 h-[2px] bg-[#d4af6a]/20 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#d4af6a] transition-all duration-300"
                style={{ width: `${Math.max(loadPct, 12)}%` }}
              />
            </div>
          </div>
        )}

        {/* Hero Typography */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-5 sm:px-14 lg:px-20 max-w-3xl"
          style={{
            opacity: uiState.heroOpacity,
            transform: `translate3d(0, ${uiState.heroY}px, 0)`,
          }}
        >
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#d4af6a] font-medium mb-3 sm:mb-4">
            {FEST_INFO.name} &nbsp;/&nbsp; {FEST_INFO.edition}
          </p>
          <h1 className="font-display text-[42px] sm:text-7xl lg:text-[88px] font-bold leading-[0.94] tracking-[-0.02em] text-[#f8f2e6] drop-shadow-[0_10px_36px_rgba(0,0,0,0.72)]">
            ENTER
            <br />
            THE <span className="italic gold-text-gradient pr-1">HALL.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#e4dac6]/85 max-w-xs sm:max-w-md leading-relaxed">
            {FEST_INFO.tagline}
          </p>
        </div>

        {/* Bottom hero scroll cue + Skip Animation */}
        <div
          className="absolute bottom-6 sm:bottom-8 inset-x-0 z-10 px-5 sm:px-14 lg:px-20 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-[#d9ceb8]/75"
          style={{
            opacity: uiState.cueOpacity,
            pointerEvents: uiState.cueOpacity > 0.2 ? 'auto' : 'none',
          }}
        >
          <span className="pointer-events-none hidden sm:inline">Scroll to enter</span>
          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
            {onSkipIntro && (
              <button
                type="button"
                onClick={onSkipIntro}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/45 bg-[#0a0d0b]/82 backdrop-blur-md hover:bg-[#d4af6a] hover:text-[#0a0d0b] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#ebd096] transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
              >
                <FastForward className="w-3 h-3" />
                <span>Skip Animation</span>
              </button>
            )}
            <span className="pointer-events-none inline-flex items-center gap-1.5 text-[#ebd096]">
              <span>Begin</span>
              <ChevronDown className="w-4 h-4 animate-scroll-cue" />
            </span>
          </div>
        </div>

        {/* Seamless dark-gold iris bridge connecting opendoor → 8events (face logo only) */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          style={{
            opacity: uiState.seamAlpha,
            background:
              'radial-gradient(circle at 50% 48%, rgba(20,14,10,0.88) 0%, rgba(9,12,10,0.96) 58%, #070908 100%)',
          }}
        >
          <img
            src="/logo-efex.png"
            alt="EFEX face logo"
            draggable="false"
            className="w-48 sm:w-64 lg:w-72 h-auto select-none drop-shadow-[0_0_48px_rgba(212,175,106,0.38)]"
            style={{
              transform: `scale(${0.92 + uiState.seamAlpha * 0.08})`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
