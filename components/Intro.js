'use client';
import { useEffect, useRef, useState } from 'react';

/* Opening sequence: a yellow disc draws, the avatar waves, then dissolves into ring-shaped
   particles that regroup into the hero's own name and hand over to it. The hero's own entrance (Motion.js)
   waits for the "intro:done" event, so the name rises as the overlay lifts.
   Home page only, on every full page load, never with reduced motion: the inline script in
   app/layout.js decides that before first paint by setting html.intro-on. */

const T = {
  avatarIn: 420,     // disc fills, avatar fades in
  burst: 1800,       // avatar dissolves
  converge: 2500,    // particles head for the name
  convergeLen: 1100,
  reveal: 4050,      // overlay lifts, hero entrance starts
  revealLen: 650,
};

const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const out = (u) => 1 - Math.pow(1 - u, 3);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* read a CSS colour variable as [r,g,b] (the site's tokens are hex) */
const rgbOf = (name, fallback) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = /^#([0-9a-f]{6})$/i.exec(v);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function Intro() {
  const root = useRef(null);
  const canvas = useRef(null);
  const img = useRef(null);
  const stageRef = useRef(null);
  const skip = useRef(() => {});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('intro-on')) { setDone(true); return; }

    const el = root.current, cv = canvas.current, avatar = img.current, stage = stageRef.current;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = innerWidth, vh = innerHeight;
    const INK = rgbOf('--ink', [22, 22, 22]);
    const ACCENT = rgbOf('--accent', [250, 204, 0]);
    let raf = 0, alive = true, finished = false, parts = null, startT = 0;

    cv.width = vw * dpr; cv.height = vh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const finish = (fast) => {
      if (finished) return;
      finished = true;
      html.classList.add('intro-name');
      document.querySelectorAll('.name__line > span').forEach((e) => e.classList.add('is-in'));
      setTimeout(() => html.classList.remove('intro-name'), 900);
      html.classList.remove('intro-on');
      window.dispatchEvent(new Event('intro:done'));
      const ms = fast ? 250 : T.revealLen;
      el.style.transition = `opacity ${ms}ms ease`;
      el.style.opacity = '0';
      setTimeout(() => alive && setDone(true), ms + 50);
    };

    /* particles from the avatar's pixels; targets from the name's pixels */
    const build = () => {
      const w = avatar.offsetWidth, h = avatar.offsetHeight;
      const ar = avatar.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      const ox = ar.left, oy = ar.top;
      const dcx = sr.left + sr.width / 2, dcy = sr.top + sr.height / 2, dr = sr.width / 2 - 3;
      const g = clamp(Math.round(Math.min(w, h) / 70), 5, 9);
      const off = document.createElement('canvas'); off.width = w; off.height = h;
      const oc = off.getContext('2d', { willReadFrequently: true });
      oc.drawImage(avatar, 0, 0, w, h);
      const data = oc.getImageData(0, 0, w, h).data;
      const list = [];
      for (let y = Math.floor(g / 2); y < h; y += g) {
        for (let x = Math.floor(g / 2); x < w; x += g) {
          const i = (y * w + x) * 4;
          if (data[i + 3] < 140) continue;
          if (Math.hypot(ox + x - dcx, oy + y - dcy) > dr) continue;   // only what the disc shows
          list.push({ x: ox + x, y: oy + y, c: [data[i], data[i + 1], data[i + 2]], g });
        }
      }
      const N = list.length;

      /* targets: the glyphs of the real hero name, drawn at exactly the size and place the page shows them */
      window.scrollTo(0, 0);
      const tc = document.createElement('canvas'); tc.width = vw; tc.height = vh;
      const tx = tc.getContext('2d', { willReadFrequently: true });
      tx.fillStyle = '#fff'; tx.textAlign = 'left'; tx.textBaseline = 'alphabetic';
      document.querySelectorAll('.name__line').forEach((ln) => {
        const sp = ln.firstElementChild, cs = getComputedStyle(sp), r = ln.getBoundingClientRect();
        const fs = parseFloat(cs.fontSize);
        tx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
        if ('letterSpacing' in tx) tx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
        const text = cs.textTransform === 'uppercase' ? sp.textContent.toUpperCase() : sp.textContent;
        const m = tx.measureText(text);
        const lh = parseFloat(cs.lineHeight) || fs * 0.9;
        const base = r.top + (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
        tx.fillText(text, r.left, base);
      });
      const td = tx.getImageData(0, 0, vw, vh).data;
      let pts = [];
      for (let step = 5; step >= 2; step--) {
        pts = [];
        for (let y = 0; y < vh; y += step) for (let x = 0; x < vw; x += step) if (td[(y * vw + x) * 4 + 3] > 128) pts.push([x, y]);
        if (pts.length >= N) break;
      }
      if (!pts.length) pts = [[vw / 2, vh / 2]];
      for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }

      const cx = dcx, cy = dcy;
      return list.map((p, i) => {
        const t = pts[i % pts.length];
        const ang = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 1.2;
        const sp = 0.6 + Math.random() * 1.6;
        return {
          x0: p.x, y0: p.y, c: p.c, g: p.g,
          tx: t[0], ty: t[1],
          tc: Math.random() < 0.08 ? ACCENT : INK,
          vx: Math.cos(ang) * sp + (Math.random() - 0.5) * 0.6,
          vy: Math.sin(ang) * sp - 0.15 + (Math.random() - 0.5) * 0.6,
          sweep: (p.x - ox) / w,
          dly: Math.random() * 320,
          arc: (Math.random() - 0.5) * 140,
          r: 0.9 + Math.random() * 3.4,
          lx: p.x, ly: p.y,
        };
      });
    };

    const frame = (now) => {
      if (!alive || finished) return;
      if (!startT) startT = now;
      const t = now - startT;

      if (t >= T.burst - 160 && !parts) {            // swap picture for particles under a short cross-fade
        avatar.style.animation = 'none'; avatar.style.opacity = '1'; avatar.style.transform = 'none';
        parts = build();
        void avatar.offsetWidth;
        avatar.style.transition = 'opacity 200ms linear';
        avatar.style.opacity = '0';
        el.classList.add('is-bursting');
      }

      ctx.clearRect(0, 0, vw, vh);
      if (parts) {
        const bt = t - T.burst;
        const alpha = clamp((t - (T.burst - 160)) / 160, 0, 1);
        for (const p of parts) {
          let x, y, ring, rr, col = p.c;
          if (t < T.converge) {
            const u = clamp((bt - p.sweep * 380) / 1000, 0, 1);
            const e = out(u);
            x = p.x0 + p.vx * 190 * e + Math.sin(u * 5 + p.x0) * 6 * u;
            y = p.y0 + p.vy * 190 * e + Math.cos(u * 4 + p.y0) * 6 * u - 24 * e;
            ring = e; rr = p.g * 0.62 + (p.r - p.g * 0.62) * e;
            p.lx = x; p.ly = y;
          } else {
            const u = clamp((t - T.converge - p.dly) / T.convergeLen, 0, 1);
            const e = ease(u);
            const bx = p.lx + (p.tx - p.lx) * e, by = p.ly + (p.ty - p.ly) * e;
            const dx = p.tx - p.lx, dy = p.ty - p.ly, L = Math.hypot(dx, dy) || 1;
            const bend = Math.sin(Math.PI * u) * p.arc;
            x = bx - (dy / L) * bend; y = by + (dx / L) * bend;
            ring = 1 - ease(clamp((u - 0.55) / 0.45, 0, 1));
            rr = p.r + (1.6 - p.r) * e;
            const m = clamp((u - 0.3) / 0.6, 0, 1);
            col = [p.c[0] + (p.tc[0] - p.c[0]) * m, p.c[1] + (p.tc[1] - p.c[1]) * m, p.c[2] + (p.tc[2] - p.c[2]) * m];
            if (u >= 1) { x += Math.sin(t / 140 + p.tx) * 0.4; y += Math.cos(t / 170 + p.ty) * 0.4; }
          }
          const css = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
          ctx.globalAlpha = alpha;
          ctx.beginPath(); ctx.arc(x, y, Math.max(rr, 0.6), 0, 6.2832);
          if (ring > 0.5) { ctx.lineWidth = 1.2; ctx.strokeStyle = css; ctx.stroke(); }
          else { ctx.fillStyle = css; ctx.fill(); }
        }
        ctx.globalAlpha = 1;
      }

      if (t >= T.reveal) { finish(false); return; }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      avatar.style.setProperty('--in', `${T.avatarIn}ms`);
      el.classList.add('is-playing');
      raf = requestAnimationFrame(frame);
    };
    if (avatar.complete && avatar.naturalWidth) start(); else avatar.addEventListener('load', start, { once: true });
    avatar.addEventListener('error', () => finish(true), { once: true });

    skip.current = () => finish(true);
    const onKey = (e) => { if (e.key === 'Escape') finish(true); };
    const onResize = () => finish(true);
    addEventListener('keydown', onKey); addEventListener('resize', onResize);

    return () => {
      alive = false; cancelAnimationFrame(raf);
      removeEventListener('keydown', onKey); removeEventListener('resize', onResize);
    };
  }, []);

  if (done) return null;
  return (
    <div className="intro" ref={root} role="region" aria-label="Intro animation">
      <svg className="intro__disc" viewBox="-4 -4 108 108" aria-hidden="true">
        <circle className="intro__shadow" cx="53" cy="53" r="49" />
        <circle className="intro__ring" cx="50" cy="50" r="49" pathLength="1" />
      </svg>
      <div className="intro__stage" ref={stageRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__avatar" ref={img} src="/assets/avatar.webp" width="930" height="1000" alt="" fetchPriority="high" />
      </div>
      <canvas className="intro__canvas" ref={canvas} aria-hidden="true" />
      <button className="intro__skip" type="button" onClick={() => skip.current()}>Skip intro</button>
    </div>
  );
}
