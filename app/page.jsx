'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import Loader from './Loader';
import Booking from './Booking';
import { Fear, Stories, BracesCalc, Family } from './Dentiplex';
import { Reviews, Premises } from './Pages';
import { Header, Footer, StickyBar } from './Chrome';
import { BRAND, HERO, TICKER, STATEMENT, WHY, RATING, PRICES_NOTE, SERVICES, DOCTORS, LEAD_LABEL, FILTERS, CONSULT, WORKS, WORKS_NOTE, PERKS, REVIEWS, PRICE_GROUPS, HEADS, initials } from './client';
import { days, slotsFor, dayLabel, fmt } from './slots';

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

function useFreeMap() {
  const [map, setMap] = useState({});
  useEffect(() => {
    const ds = days(10);
    const m = {};
    for (const d of DOCTORS) {
      for (const day of ds) {
        const f = slotsFor(day, d.id).find((s) => s.free);
        if (f) { m[d.id] = `${dayLabel(day)}, ${f.t}`; break; }
      }
    }
    setMap(m);
  }, []);
  return map;
}

/* ───────── HERO ───────── */
function Hero({ onBook, onDoctor, free }) {
  const row = [...DOCTORS, ...DOCTORS];
  return (
    <section className="hero" id="top">
      <div className="hero__grain" />
      <div className="hero__copy">
        <motion.div className="hero__eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {HERO.badge && <span className="hero__badge">{HERO.badge}</span>} {HERO.eyebrow}
        </motion.div>
        <h1 className="hero__h1">
          {HERO.lines.map((w, i) => (
            <span key={w} className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.09, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>
          ))}
          <span className="line"><motion.span className="accent" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.33, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{HERO.accent}</motion.span></span>
        </h1>
        <motion.p className="hero__sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          {HERO.sub}
        </motion.p>
        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <button className="btn btn--primary btn--lg" onClick={onBook}>Записатися онлайн</button>
          <a className="btn btn--line" href="#calc">Порахувати брекети</a>
        </motion.div>
      </div>

      <motion.div className="docrail" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
        <div className="docrail__track">
          {row.map((d, i) => (
            <button key={i} className="dcard" onClick={() => onDoctor(d.id)} aria-label={`Записатися до: ${d.full}`}>
              {d.photo ? <img src={d.photo} alt={d.full} loading={i < 6 ? 'eager' : 'lazy'} /> : <span className="noph">{initials(d.name)}</span>}
              <span className="dcard__shade" />
              <span className="dcard__info">
                <b>{d.name}</b>
                <small>{d.role}</small>
                {free[d.id] && <span className="dcard__free"><i />{free[d.id]}</span>}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker__track">{row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
    </div>
  );
}

/* ───────── SERVICES BENTO ───────── */
function Services() {
  return (
    <section className="svc" id="services">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Послуги</span>
        <h2>{HEADS.services[0]} <em>{HEADS.services[1]}</em></h2>
        <p>{HEADS.servicesLead}</p>
      </motion.div>
      <div className="bento">
        {SERVICES.map((s, i) => (
          <motion.div key={s.slug} className={`tile tile--${i} ${i === 0 || (i === SERVICES.length - 1 && (SERVICES.length - 1) % 2 === 1) ? 'tile--wide' : ''}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 2) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <Link href={`/poslugy/${s.slug}/`} className="tile__link">
              {s.photo ? <img className="tile__img" src={s.photo} alt="" loading="lazy" /> : <span className="tile__pattern" />}
              <span className="tile__shade" />
              <span className="tile__kicker">{s.kicker}</span>
              <span className="tile__body">
                <b className="tile__title">{s.title}</b>
                <span className="tile__price">{s.from ? <><small>від</small> {fmt(s.from)} ₴</> : <small>ціна на консультації</small>}</span>
              </span>
              <span className="tile__arrow">↗</span>
            </Link>
          </motion.div>
        ))}
        {CONSULT && <motion.div className="tile tile--consult" style={{ '--cs': (4 - ((3 + SERVICES.length) % 4)) % 4 || 4 }} {...rise}>
          <Link href="/#book" className="tile__link">
            <span className="tile__kicker">Не знаєш, з чого почати?</span>
            <span className="tile__body">
              <b className="tile__title">{CONSULT.title}</b>
              <span className="tile__price">{fmt(CONSULT.from)} ₴</span>
            </span>
            <span className="tile__arrow">→</span>
          </Link>
        </motion.div>}
      </div>
    </section>
  );
}

/* ───────── SCROLL STATEMENT ───────── */
function Word({ children, range, progress }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity: o }}>{children} </motion.span>;
}
function Statement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = STATEMENT.text.split(' ');
  return (
    <section className="statement" ref={ref}>
      <p>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {STATEMENT.accent.includes(w) ? <em>{w}</em> : w}
          </Word>
        ))}
      </p>
      <span className="statement__sign">{STATEMENT.sign}</span>
    </section>
  );
}

/* ───────── TEAM ───────── */
function Team({ onDoctor, free }) {
  const [f, setF] = useState('all');
  const list = DOCTORS.filter((d) => f === 'all' || d.tags.includes(f) || (f === 'surgery' && d.tags.includes('implant')));
  return (
    <section className="team" id="team">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Лікарі</span>
        <h2>{HEADS.team[0]} <em>{HEADS.team[1]}</em></h2>
      </motion.div>
      <div className="chips">
        {FILTERS.map(([k, l]) => (
          <button key={k} className={`chipf ${f === k ? 'is-on' : ''}`} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <motion.div className="team__grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((d) => (
            <motion.article key={d.id} className="tcard" layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35 }}>
              <div className="tcard__ph">
                {d.photo ? <img src={d.photo} alt={d.full} loading="lazy" /> : <span className="noph">{initials(d.name)}</span>}
                {d.lead && <span className="tcard__lead">{LEAD_LABEL}</span>}
              </div>
              <div className="tcard__txt">
                <Link href={`/likari/${d.id}/`} className="tcard__name"><b>{d.full}</b> <span>Профіль →</span></Link>
                <small>{d.role}</small>
                {d.bio && <p>{d.bio}</p>}
              </div>
              <button className="tcard__btn" onClick={() => onDoctor(d.id)}>
                <span>Записатись</span>
                {free[d.id] && <small>{free[d.id]}</small>}
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ───────── BOOKING ───────── */
function BookingSection({ preset }) {
  return (
    <section className="booksec" id="book">
      <div className="booksec__inner">
        <motion.div className="booksec__copy" {...rise}>
          <span className="kicker kicker--light">Онлайн-запис</span>
          <h2>{HEADS.booking[0]} <em>{HEADS.booking[1]}</em></h2>
          <ul className="ticks">
            <li>Обираєш лікаря, день і вільну годину</li>
            <li>Бачиш орієнтовну ціну ще до візиту</li>
            <li>Отримуєш нагадування в Telegram за добу й за 2 години</li>
          </ul>
        </motion.div>
        <motion.div className="booksec__widget" {...rise}>
          <Booking preset={preset} />
        </motion.div>
      </div>
    </section>
  );
}

function Prices() {
  const [open, setOpen] = useState(0);
  return (
    <section className="plist" id="prices">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Прайс</span>
        <h2>Прозоро, <em>без зірочок</em></h2>
      </motion.div>
      <div className="acc">
        {PRICE_GROUPS.map((g, i) => (
          <div key={g.title} className={`acc__item ${open === i ? 'is-open' : ''}`}>
            <button className="acc__head" onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{g.title}</span><small>{g.rows.length} поз.</small><i />
            </button>
            <div className="acc__body"><div>
              {g.rows.map(([n, p]) => <div key={n} className="prow"><span>{n}</span><b>{p}{/\d/.test(p) && !/[$€₴]|грн/.test(p) ? ' ₴' : ''}</b></div>)}
              <Link className="prow__more" href={`/poslugy/${g.slug}/`}>Детальніше про послугу →</Link>
            </div></div>
          </div>
        ))}
      </div>
      <p className="plist__note">{PRICES_NOTE}</p>
    </section>
  );
}

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [preset, setPreset] = useState(null);
  const free = useFreeMap();
  const done = useCallback(() => setLoading(false), []);

  useEffect(() => {
    try { if (sessionStorage.getItem('kit-loaded')) setLoading(false); sessionStorage.setItem('kit-loaded', '1'); } catch {}
  }, []);

  const goBook = (p) => {
    if (p) setPreset({ ...p, n: Math.random() });
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {loading && <Loader onDone={done} />}
      <Header onBook={() => goBook()} />
      <main>
        <Hero onBook={() => goBook()} onDoctor={(id) => goBook({ doctor: id })} free={free} />
        <Ticker />
        <Services />
        <Fear onBook={goBook} />
        <Statement />
        <Stories />
        <BracesCalc onBook={goBook} />
        <Team onDoctor={(id) => goBook({ doctor: id })} free={free} />
        <BookingSection preset={preset} />
        <Family />
        <Premises compact />
        <Reviews />
        <Prices />
      </main>
      <Footer onBook={() => goBook()} />
      <StickyBar onBook={() => goBook()} />
    </>
  );
}
