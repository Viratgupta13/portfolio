'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/data';

/* The nav "Résumé" button: opens a small menu with the two versions. Closes on outside click or Esc. */
export default function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('pointerdown', onDown); addEventListener('keydown', onKey);
    return () => { removeEventListener('pointerdown', onDown); removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="rmenu" ref={box}>
      <button type="button" className="bar__cta" aria-expanded={open} aria-controls="resume-pop" onClick={() => setOpen((o) => !o)}>
        <span>Résumé</span><span className="long"> PDF ↓</span>
      </button>
      {open && (
        <div id="resume-pop" className="rmenu__pop">
          {site.resumes.map((r) => (
            <a key={r.file} href={r.file} download={r.name} onClick={() => setOpen(false)}>
              <b>{r.label} résumé <span aria-hidden="true">↓</span></b>
              <span>{r.note}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
