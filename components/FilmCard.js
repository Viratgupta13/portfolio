'use client';
import { useEffect, useRef, useState } from 'react';

/* A narrated video that only plays when clicked (no surprise sound, and nothing heavy loads until then).
   Shows a still with a play button. Phones get the vertical cut, everything else the horizontal one. */
export default function FilmCard({ name, length, src, srcTall, poster, posterTall }) {
  const vid = useRef(null);
  const [tall, setTall] = useState(false);
  const [state, setState] = useState('idle'); // idle | playing | paused | ended

  useEffect(() => {
    const mq = matchMedia('(max-width: 700px)');
    const sync = () => setTall(mq.matches);
    sync(); mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  /* Only one film plays at a time. */
  useEffect(() => {
    const v = vid.current;
    const onPlay = () => {
      setState('playing');
      document.querySelectorAll('video.film__video').forEach((o) => { if (o !== v) o.pause(); });
    };
    const onPause = () => setState((s) => (s === 'ended' ? s : 'paused'));
    const onEnd = () => setState('ended');
    v.addEventListener('play', onPlay); v.addEventListener('pause', onPause); v.addEventListener('ended', onEnd);
    return () => { v.removeEventListener('play', onPlay); v.removeEventListener('pause', onPause); v.removeEventListener('ended', onEnd); };
  }, []);

  /* Switching between phone and desktop while idle just swaps the file; mid-play it keeps the same cut. */
  const file = tall ? srcTall : src;
  const still = tall ? posterTall : poster;
  const start = () => { const v = vid.current; if (state === 'ended') v.currentTime = 0; v.play().catch(() => {}); };

  return (
    <div className={`film__card${tall ? ' is-tall' : ''}`}>
      <video
        ref={vid}
        className="film__video"
        src={file}
        poster={still}
        preload="none"
        playsInline
        controls={state !== 'idle'}
        aria-label={`${name} video, ${length}`}
      />
      {(state === 'idle' || state === 'ended') && (
        <button type="button" className="film__play" onClick={start}>
          <span className="film__tri" aria-hidden="true" />
          <span className="film__label">{state === 'ended' ? 'Watch again' : 'Play with sound'}<small>{length}</small></span>
        </button>
      )}
    </div>
  );
}
