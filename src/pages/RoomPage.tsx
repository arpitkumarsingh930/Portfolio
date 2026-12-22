import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FILTERS, ROOM_ITEMS, pad2 } from '@/constants/portfolio';
import { usePortfolioUI } from '@/context/portfolio-ui';
import { Garment } from '@/components/xp/Garment';
import { GridIcon, ChevronIcon } from '@/components/xp/icons';

const N = ROOM_ITEMS.length;
const STEP = 360 / N;
const mod = (x: number) => ((Math.round(x) % N) + N) % N;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

interface Layout {
  W: number;
  H: number;
  cw: number;
  ch: number;
  R: number;
  D: number;
  p: number;
  c: number;
  oy: number;
}

interface RoomApi {
  go: (target: number, ms?: number) => void;
  goTo: (index: number) => void;
  isFrontSettled: (index: number) => boolean;
  wasDragged: () => boolean;
  target: () => number;
}

/**
 * The circular room: the viewer stands inside a cylinder and the garments hang on a rail
 * around them. The ring is real CSS 3D; the wall lines and the rail are drawn in 2D with
 * the same perspective maths so they line up. Wheel, arrow keys, swipe, dial and filters
 * all rotate it.
 */
export function RoomPage() {
  const { openCase } = usePortfolioUI();
  const navigate = useNavigate();
  const location = useLocation();
  const fromIntro = (location.state as { fromIntro?: boolean } | null)?.fromIntro === true;

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<SVGSVGElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const api = useRef<RoomApi | null>(null);
  const openCaseRef = useRef(openCase);
  openCaseRef.current = openCase;
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;

  const [active, setActive] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const stage = stageRef.current!;
    const ring = ringRef.current!;
    const fx = fxRef.current!;
    const spot = spotRef.current!;
    const items = itemRefs.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cur = 0;
    let target = 0;
    let from = 0;
    let t0 = 0;
    let dur = 850;
    let raf = 0;
    let dragged = false;
    let L: Layout | null = null;

    const nearest = (i: number) => {
      let d = (((i - mod(target)) % N) + N) % N;
      if (d > N / 2) d -= N;
      return target + d;
    };

    const proj = (r: number, a: number, y: number) => {
      const l = L!;
      const s = l.p / (l.D + r * Math.cos(a));
      return [l.W / 2 - r * Math.sin(a) * s, l.oy + y * s, s] as const;
    };

    function render() {
      if (!L) return;
      const rot = cur * STEP;
      ring.style.transform = `translateZ(${L.c}px) rotateY(${rot}deg)`;
      items.forEach((g, i) => {
        if (!g) return;
        const a = ((((rot - i * STEP) % 360) + 540) % 360) - 180;
        const A = Math.abs(a);
        g.style.opacity = String(A <= 45 ? 1 : A >= 100 ? 0 : 1 - (A - 45) / 55);
        g.style.visibility = A >= 100 ? 'hidden' : 'visible';
        g.style.pointerEvents = A > 60 ? 'none' : '';
        g.classList.toggle('front', A < STEP / 2);
      });
      let s = '';
      const Rw = L.R * 1.4;
      for (let k = 0; k < 36; k++) {
        const a = ((rot - k * 10) * Math.PI) / 180;
        if (L.D + Rw * Math.cos(a) < 120) continue;
        const [x, , sc] = proj(Rw, a, 0);
        if (x < -20 || x > L.W + 20) continue;
        const o = Math.min(0.12, 0.02 + 0.05 * (sc - 0.4)).toFixed(3);
        s += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="0" y2="${L.H}" stroke="#EFE9DD" stroke-opacity="${o}"/>`;
      }
      const hy = -L.ch / 2 - L.cw * 0.212;
      let d = '';
      for (let deg = -115; deg <= 115; deg += 3) {
        const a = (deg * Math.PI) / 180;
        if (L.D + L.R * Math.cos(a) < 90) continue;
        const [x, y] = proj(L.R, a, hy);
        d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      s += `<path d="${d}" fill="none" stroke="#CFC6B6" stroke-opacity=".6" stroke-width="2"/>`;
      const fy = L.oy + L.ch / 2 + 70;
      for (const [w, o] of [
        [0.62, 0.09],
        [0.42, 0.06],
        [0.24, 0.05],
      ]) {
        s += `<ellipse cx="${L.W / 2}" cy="${fy}" rx="${L.W * w}" ry="${L.W * w * 0.16}" fill="none" stroke="#EFE9DD" stroke-opacity="${o}"/>`;
      }
      fx.innerHTML = s;
    }

    function layout() {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const cw = Math.round(Math.max(200, Math.min(340, W * (W < 700 ? 0.64 : 0.3), (H - 90) / 1.72)));
      const ch = Math.round(cw * 1.47);
      const R = cw * 2.06;
      const D = R * 1.29;
      const p = R * 2.3;
      L = { W, H, cw, ch, R, D, p, c: p - D, oy: Math.round(H / 2 + cw * 0.1) };
      stage.style.perspective = `${p}px`;
      stage.style.perspectiveOrigin = `50% ${L.oy}px`;
      stage.style.setProperty('--cw', `${cw}px`);
      stage.style.setProperty('--ch', `${ch}px`);
      ring.style.top = `${L.oy}px`;
      items.forEach((g, i) => {
        if (g) g.style.transform = `rotateY(${-i * STEP}deg) translateZ(${-R}px) translate(-50%,-50%)`;
      });
      spot.style.top = `${L.oy + ch / 2 + 10}px`;
      setNarrow(W < 900);
      render();
    }

    function tick(now: number) {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      cur = from + (target - from) * ease(k);
      render();
      if (k < 1) raf = requestAnimationFrame(tick);
      else cur = target;
    }

    function go(t: number, ms?: number) {
      target = t;
      from = cur;
      t0 = performance.now();
      dur = reduce ? 0 : ms ?? 850;
      setActive(mod(target));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    }

    api.current = {
      go: (t, ms) => go(t, ms),
      goTo: (i) => go(nearest(i)),
      isFrontSettled: (i) => mod(target) === i && Math.abs(cur - target) < 0.3,
      wasDragged: () => dragged,
      target: () => target,
    };

    // wheel / trackpad
    let acc = 0;
    let lock = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now < lock) return;
      acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(acc) > 40) {
        go(target + Math.sign(acc));
        acc = 0;
        lock = now + 420;
      }
    };
    // swipe / drag
    let px: number | null = null;
    const onDown = (e: PointerEvent) => {
      px = e.clientX;
      dragged = false;
    };
    const onMove = (e: PointerEvent) => {
      if (px !== null && Math.abs(e.clientX - px) > 12) dragged = true;
    };
    const onUp = (e: PointerEvent) => {
      if (px === null) return;
      const dx = e.clientX - px;
      px = null;
      if (Math.abs(dx) > 40) go(target + (dx < 0 ? 1 : -1));
      setTimeout(() => (dragged = false), 0);
    };
    // keyboard
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      const el = e.target as HTMLElement;
      if (el.matches?.('input, textarea, select')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(target + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(target - 1);
      } else if (e.key === 'Home') go(nearest(0));
      else if (e.key === 'End') go(nearest(N - 1));
      else if (e.key === 'Enter' && !el.closest?.('button, a')) openCaseRef.current(mod(target));
      else if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey) navigateRef.current('/work');
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    document.addEventListener('keydown', onKey);
    const ro = new ResizeObserver(layout);
    ro.observe(stage);

    layout();
    if (fromIntro && !reduce) {
      cur = -1.4;
      go(0, 1400);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      document.removeEventListener('keydown', onKey);
      api.current = null;
    };
  }, [fromIntro]);

  const move = (delta: number) => {
    const a = api.current;
    if (a) a.go(a.target() + delta);
  };
  const it = ROOM_ITEMS[active];

  return (
    <section className="room" aria-label="Portfolio room">
      <div className="tint" style={{ color: it.c1 }} />
      <div className="top">
        <Link className="logo" to="/" aria-label="Back to intro">
          AKS
        </Link>
        <div className="filters" role="group" aria-label="Jump to">
          {FILTERS.map((f) => (
            <button
              key={f}
              aria-pressed={it.filter === f}
              onClick={() => api.current?.goTo(ROOM_ITEMS.findIndex((x) => x.filter === f))}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="acts">
          {narrow ? (
            <Link className="icon" to="/work" aria-label="List view">
              <GridIcon />
            </Link>
          ) : (
            <Link className="btn gho" to="/work">
              <GridIcon size={16} />
              List view
            </Link>
          )}
          <ContactButton label="Book a call" />
        </div>
      </div>

      <div
        className="stage"
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="My work, arranged in a circle"
      >
        <svg className="fx" ref={fxRef} aria-hidden="true" />
        <div className="spot" ref={spotRef} style={{ color: it.c1 }} />
        <div className="rng" ref={ringRef}>
          {ROOM_ITEMS.map((item, i) => (
            <Garment
              key={item.id}
              item={item}
              index={i}
              aria-roledescription="slide"
              aria-label={`${pad2(i + 1)} of ${pad2(N)}: ${item.title}`}
              data-i={i}
            >
              <button
                className="hit"
                ref={(b) => {
                  itemRefs.current[i] = b?.parentElement ?? null;
                }}
                aria-label={`${item.title} — ${item.cat}. Open case study`}
                onFocus={() => {
                  if (api.current && !api.current.isFrontSettled(i)) api.current.goTo(i);
                }}
                onClick={() => {
                  const a = api.current;
                  if (!a || a.wasDragged()) return;
                  if (a.isFrontSettled(i)) openCase(i);
                  else a.goTo(i);
                }}
              />
            </Garment>
          ))}
        </div>
        <button className="icon side prev" aria-label="Previous" onClick={() => move(-1)}>
          <ChevronIcon dir="left" />
        </button>
        <button className="icon side next-btn" aria-label="Next" onClick={() => move(1)}>
          <ChevronIcon dir="right" />
        </button>
      </div>

      <div className="bar">
        <div className="count">
          <b>{pad2(active + 1)}</b>
          <span>
            <em>{it.cat}</em>of {pad2(N)}
          </span>
        </div>
        <div className="keys" aria-hidden="true">
          <kbd>←</kbd>
          <kbd>→</kbd> or scroll to turn&nbsp;&nbsp;<kbd>Enter</kbd> open&nbsp;&nbsp;<kbd>L</kbd> list view
        </div>
        <div className="dial" role="group" aria-label="Jump to item">
          {ROOM_ITEMS.map((x, k) => {
            const ang = (((k - active) * STEP - 90) * Math.PI) / 180;
            return (
              <button
                key={x.id}
                aria-label={`Go to ${pad2(k + 1)}: ${x.title}`}
                aria-current={k === active}
                style={{ '--dx': `${(42 * Math.cos(ang)).toFixed(1)}px`, '--dy': `${(42 * Math.sin(ang)).toFixed(1)}px` } as CSSProperties}
                onClick={() => api.current?.goTo(k)}
              />
            );
          })}
        </div>
        <p className="mobhint">Swipe or tap the arrows · tap a garment to open</p>
      </div>
      <p className="sr" aria-live="polite">
        {`${pad2(active + 1)} of ${pad2(N)}: ${it.title}, ${it.cat}. ${it.out}.`}
      </p>
    </section>
  );
}

function ContactButton({ label }: { label: string }) {
  const { openContact } = usePortfolioUI();
  return (
    <button className="btn pri" onClick={() => openContact()}>
      {label}
    </button>
  );
}
