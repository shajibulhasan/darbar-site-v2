import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';
import '../styles/oros.css';

const base = `${import.meta.env.BASE_URL}images/oros/`;

const groups = [
  {
    id: 'g68',
    title: '৬৮তম ওরসে শাহী',
    note: 'ওরসে হায়াতী রহমানীয়া — শাহী খোশরোজে মূসাবীয়া',
    items: [
      { file: '68-cover.jpg', w: 1136, h: 1506, caption: 'প্রচ্ছদ' },
      { file: '68-page-2.jpg', w: 1037, h: 1506, caption: 'পৃষ্ঠা ২' },
      { file: '68-page-3.jpg', w: 1076, h: 1514, caption: 'পৃষ্ঠা ৩' },
      { file: '68-page-8.jpg', w: 1140, h: 1582, caption: 'পৃষ্ঠা ৮' },
    ],
  },
  {
    id: 'g61',
    title: '৬১তম ওরসে শাহী',
    note: 'ওরসে হায়াতী রহমানীয়া — শাহী খোশরোজে মূসাবীয়া',
    items: [{ file: '61-shohrat.jpg', w: 1140, h: 1500, caption: 'শোহরত (প্রচারপত্র)' }],
  },
];

const all = groups.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title })));

export default function OrosNeyazSomuh() {
  usePageTitle('ওরশ ও নেওয়াজ সমূহ');
  const [current, setCurrent] = useState(null);
  const lastFocus = useRef(null);
  const closeBtn = useRef(null);

  const open = (idx) => {
    lastFocus.current = document.activeElement;
    setCurrent(idx);
  };
  const close = useCallback(() => {
    setCurrent(null);
    lastFocus.current?.focus?.();
  }, []);
  const step = useCallback((d) => setCurrent((c) => (c === null ? c : (c + d + all.length) % all.length)), []);

  useEffect(() => {
    if (current === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [current, close, step]);

  let counter = -1;
  const shown = current === null ? null : all[current];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">হোম</Link></li>
              <li className="breadcrumb-item active" aria-current="page">ওরশ ও নেওয়াজ সমূহ</li>
            </ol>
          </nav>
          <h1>ওরশ ও নেওয়াজ সমূহ</h1>
          <p className="lead-line">এরশাদুত তবলীগ — ওরসে শাহীর শোহরত ও পুস্তিকার পৃষ্ঠাসমূহ। ছবিতে ক্লিক করে বড় করে পড়ুন।</p>
        </div>
      </section>

      <section className="page-body">
        <div className="container">
          {groups.map((g) => (
            <div className="oros-group" key={g.id}>
              <h2 className="oros-group-title">{g.title}</h2>
              <p className="oros-group-note">{g.note}</p>
              <ul className="oros-grid">
                {g.items.map((it) => {
                  counter += 1;
                  const idx = counter;
                  return (
                    <li key={it.file}>
                      <button type="button" className="oros-thumb" onClick={() => open(idx)} aria-label={`${g.title} — ${it.caption} বড় করে দেখুন`}>
                        <img src={base + it.file} alt={`${g.title} — ${it.caption}`} width={it.w} height={it.h} loading="lazy" decoding="async" />
                        <span className="oros-cap">{it.caption}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {shown && (
        <div className="oros-lightbox" role="dialog" aria-modal="true" aria-label={`${shown.group} — ${shown.caption}`} onClick={close}>
          <div className="oros-lb-bar" onClick={(e) => e.stopPropagation()}>
            <span className="oros-lb-title">{shown.group} · {shown.caption}</span>
            <div className="oros-lb-tools">
              <a className="oros-lb-btn" href={base + shown.file} target="_blank" rel="noopener noreferrer">নতুন ট্যাবে</a>
              <button type="button" className="oros-lb-btn" onClick={close} ref={closeBtn}>বন্ধ করুন</button>
            </div>
          </div>
          <button type="button" className="oros-lb-nav oros-lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="আগের ছবি">‹</button>
          <div className="oros-lb-stage" onClick={(e) => e.stopPropagation()}>
            <img src={base + shown.file} alt={`${shown.group} — ${shown.caption}`} />
          </div>
          <button type="button" className="oros-lb-nav oros-lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="পরের ছবি">›</button>
        </div>
      )}
    </>
  );
}
