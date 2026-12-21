'use client';
import { useEffect, useRef, useState } from 'react';

/* A project shown as a little browser window that plays its one-minute video.
   The video plays (muted) while the window is on screen and pauses when it isn't.
   On a mouse the window tilts toward the pointer. Reduced motion: no autoplay, no tilt. */
export default function ProjectWindow({ video, poster, host, name }) {
  const box = useRef(null);
  const vid = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current, v = vid.current;
    v.defaultMuted = true; v.muted = true;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    const ac = new AbortController(), sig = { signal: ac.signal };
    let io = null;

    v.addEventListener('play', () => setPlaying(true), sig);
    v.addEventListener('pause', () => setPlaying(false), sig);

    if (!reduce) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
      }, { threshold: 0.45 });
      io.observe(el);
    }
    if (fine && !reduce) {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
      }, sig);
      el.addEventListener('pointerleave', () => { el.style.removeProperty('--ry'); el.style.removeProperty('--rx'); }, sig);
    }
    return () => { ac.abort(); if (io) io.disconnect(); };
  }, []);

  const toggleSound = () => {
    const v = vid.current; v.muted = !v.muted; setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };
  const togglePlay = () => { const v = vid.current; if (v.paused) v.play().catch(() => {}); else v.pause(); };

  return (
    <div className="pwin" ref={box}>
      <div className="pwin__chrome">
        <span className="pwin__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="pwin__host">{host}</span>
        <button type="button" className="pwin__btn" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}<span className="sr-only"> {name} video</span></button>
        <button type="button" className="pwin__btn" onClick={toggleSound} aria-pressed={!muted}>Sound {muted ? 'off' : 'on'}<span className="sr-only"> for {name} video</span></button>
      </div>
      <div className="pwin__screen" onClick={togglePlay}>
        <video ref={vid} src={video} poster={poster} muted loop playsInline preload="metadata" aria-label={`${name}: one-minute walkthrough video`} />
      </div>
    </div>
  );
}
