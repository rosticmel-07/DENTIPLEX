'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import Booking from '../../Booking';
import { Header, Footer, StickyBar, goBook } from '../../Chrome';
import { SERVICES, STORIES, PRICES_NOTE, doctorsFor, initials } from '../../client';
import { Stories, BracesCalc } from '../../Dentiplex';
import { Reviews } from '../../Pages';
import { REVIEWS } from '../../client';
import { fmt } from '../../slots';

const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};


export default function ServiceView({ slug }) {
  const s = SERVICES.find((x) => x.slug === slug);
  const idx = SERVICES.indexOf(s);
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const docs = doctorsFor(s.tag).slice(0, 8);
  const stories = STORIES.filter((x) => x.tags.includes(s.tag));
  const [preset, setPreset] = useState(null);
  const book = (p) => { if (p) setPreset({ ...p, n: Math.random() }); goBook(); };

  return (
    <>
      <Header onBook={() => book()} />
      <main className="sp">
        <section className="sp__hero">
          <div className="hero__grain" />
          <nav className="crumbs"><Link href="/">Головна</Link> / <Link href="/#services">Послуги</Link> / <span>{s.title}</span></nav>
          <div className="sp__heroGrid">
            <div>
              <motion.span className="kicker kicker--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{s.kicker}</motion.span>
              <h1 className="sp__h1">
                <span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{s.title}</motion.span></span>
              </h1>
              <motion.p className="sp__lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>{s.lead}</motion.p>
              <motion.div className="sp__priceRow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <div className="sp__price">{s.from ? <><small>від</small>{fmt(s.from)}<small>грн</small></> : <small>Вартість — на консультації</small>}</div>
                <button className="btn btn--primary btn--lg" onClick={() => book()}>Записатись</button>
              </motion.div>
            </div>
            <motion.div className="sp__visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 1 }}>
              {s.photo ? <img src={s.photo} alt="" /> : <span className="tile__pattern" />}
            </motion.div>
          </div>
        </section>

        <section className="sp__points">
          <motion.div className="sec-head" {...rise}>
            <span className="kicker">Як ми працюємо</span>
            <h2>Що <em>важливо</em> знати</h2>
          </motion.div>
          <div className="sp__plist">
            {s.points.map((p, i) => (
              <motion.div key={p} className="spoint" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.6 }}>
                <span>{String(i + 1).padStart(2, '0')}</span><p>{p}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {stories.length > 0 && <Stories list={stories} />}

        {s.tag === 'ortho' && <BracesCalc onBook={(p) => book(p)} />}

        <section className="sp__prices">
          <motion.div className="sec-head" {...rise}>
            <span className="kicker">Вартість</span>
            <h2>Ціни на <em>{s.title.toLowerCase()}</em></h2>
          </motion.div>
          <motion.div className="sp__table" {...rise}>
            {s.prices.map(([n, p]) => <div key={n} className="prow"><span>{n}</span><b>{p}{/\d/.test(p) && !/[$€₴]|грн/.test(p) ? ' ₴' : ''}</b></div>)}
          </motion.div>
          <p className="plist__note">{PRICES_NOTE}</p>
        </section>

        {s.faq?.length > 0 && (
          <section className="dx-faq">
            <motion.div className="sec-head" {...rise}>
              <span className="kicker">Питання</span>
              <h2>Часто <em>питають</em></h2>
            </motion.div>
            <div className="dx-faq__list">
              {s.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </section>
        )}

        <section className="sp__docs">
          <motion.div className="sec-head" {...rise}>
            <span className="kicker">Лікарі</span>
            <h2>Хто <em>тебе прийме</em></h2>
          </motion.div>
          <div className="sp__drail">
            {docs.map((d) => (
              <button key={d.id} className="dcard dcard--light" onClick={() => book({ doctor: d.id })}>
                {d.photo ? <img src={d.photo} alt={d.full} loading="lazy" /> : <span className="noph">{initials(d.name)}</span>}
                <span className="dcard__shade" />
                <span className="dcard__info"><b>{d.name}</b><small>{d.role}</small><span className="dcard__cta">Записатись →</span></span>
              </button>
            ))}
          </div>
        </section>

        {REVIEWS.some((r) => docs.some((d) => d.id === r.doc)) && <Reviews list={REVIEWS.filter((r) => docs.some((d) => d.id === r.doc))} />}

        <section className="booksec" id="book">
          <div className="booksec__inner">
            <motion.div className="booksec__copy" {...rise}>
              <span className="kicker kicker--light">Онлайн-запис</span>
              <h2>{s.title}: <em>обери лікаря і час</em></h2>
              <ul className="ticks">
                <li>Послугу вже обрано — залишилось 3 кроки</li>
                <li>Орієнтовна ціна видна до візиту</li>
                <li>Нагадаємо про прийом за добу й за 2 години</li>
              </ul>
            </motion.div>
            <motion.div className="booksec__widget" {...rise}>
              <Booking key={slug} lockService={slug} preset={preset} />
            </motion.div>
          </div>
        </section>

        <Link href={`/poslugy/${next.slug}/`} className="sp__next">
          <small>Наступна послуга</small>
          <b>{next.title} →</b>
        </Link>
      </main>
      <Footer onBook={() => book()} />
      <StickyBar onBook={() => book()} label={`Записатись: ${s.short.toLowerCase()}`} />
    </>
  );
}
