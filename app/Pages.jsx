'use client';
// Внутрішні сторінки Dentiplex: лікарі, лікар, про нас, контакти, ціни. Спільні блоки: PageHero, Reviews, Premises.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Booking from './Booking';
import { Header, Footer, StickyBar, goBook } from './Chrome';
import { Stories } from './Dentiplex';
import { BRAND, CLINIC, DOCTORS, REVIEWS, PERKS, SERVICES, PRICE_GROUPS, PRICES_NOTE, CONSULT, phoneHref } from './client';
import { DOCTOR_PAGES, PREMISES } from './team';
import { days, slotsFor, dayLabel, fmt } from './slots';

export const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

const yearsWord = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'рік' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'роки' : 'років');

function useFirstFree(id) {
  const [v, setV] = useState('');
  useEffect(() => {
    for (const day of days(10)) {
      const f = slotsFor(day, id).find((s) => s.free);
      if (f) { setV(`${dayLabel(day)}, ${f.t}`); break; }
    }
  }, [id]);
  return v;
}

/* ───────── спільні блоки ───────── */
function Shell({ children, sticky = 'Записатись онлайн', onBook = goBook }) {
  return (
    <>
      <Header onBook={onBook} />
      <main className="pg">{children}</main>
      <Footer onBook={onBook} />
      <StickyBar onBook={onBook} label={sticky} />
    </>
  );
}

export function PageHero({ crumbs, kicker, title, accent, lead, children }) {
  return (
    <section className="pg-hero">
      <div className="hero__grain" />
      <nav className="crumbs"><Link href="/">Головна</Link>{crumbs?.map(([h, l]) => <span key={l}> / {h ? <Link href={h}>{l}</Link> : <span>{l}</span>}</span>)}</nav>
      {kicker && <motion.span className="kicker kicker--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{kicker}</motion.span>}
      <h1 className="pg-hero__h1">
        <span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{title} {accent && <em>{accent}</em>}</motion.span></span>
      </h1>
      {lead && <motion.p className="pg-hero__lead" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>{lead}</motion.p>}
      {children}
    </section>
  );
}

export function Reviews({ list = REVIEWS, title = true }) {
  const byId = Object.fromEntries(DOCTORS.map((d) => [d.id, d]));
  return (
    <section className="dx-rev">
      {title && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Відгуки</span>
          <h2>Що кажуть <em>пацієнти</em></h2>
          <p>Дослівно з відгуків про лікарів Dentiplex.</p>
        </motion.div>
      )}
      <div className="dx-rev__rail">
        {list.map((r, i) => (
          <motion.blockquote key={r.name} className="dx-quote-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.06, duration: 0.6 }}>
            <p>{r.text}</p>
            <footer>
              <b>{r.name}</b>
              {byId[r.doc] && <Link href={`/likari/${r.doc}/`}>про лікаря: {byId[r.doc].name} →</Link>}
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

export function Premises({ compact = false }) {
  const [open, setOpen] = useState(null);
  const list = compact ? PREMISES.slice(0, 4) : PREMISES;
  return (
    <section className={`dx-prem ${compact ? 'dx-prem--compact' : ''}`} id="premises">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker kicker--light">Приміщення</span>
        <h2>Тут <em>не схоже</em> на лікарню</h2>
        <p>Привітні лікарі, приємна музика, світлі кабінети й комфортне освітлення. Рибальська, 8 — біля метро Арсенальна.</p>
      </motion.div>
      <div className="dx-prem__grid">
        {list.map((p, i) => (
          <motion.button key={p.src} className={`dx-prem__ph dx-prem__ph--${i}`} onClick={() => setOpen(p)} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.6 }} aria-label={p.alt}>
            <img src={p.src} alt={p.alt} loading="lazy" />
          </motion.button>
        ))}
      </div>
      {compact && <Link className="btn btn--line dx-prem__more" href="/pro-nas/#premises">Усі фото клініки →</Link>}
      <AnimatePresence>
        {open && (
          <motion.div className="dx-light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.img src={open.src} alt={open.alt} initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DocCard({ d, i = 0 }) {
  const free = useFirstFree(d.id);
  const p = DOCTOR_PAGES[d.id];
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.08, duration: 0.6 }}>
      <Link href={`/likari/${d.id}/`} className="dx-doc">
        <span className="dx-doc__ph"><img src={d.photo} alt={d.full} loading="lazy" />{d.lead && <i>Головний лікар</i>}</span>
        <span className="dx-doc__txt">
          <b>{d.name}</b>
          <small>{d.role}</small>
          <span className="dx-doc__meta"><em>{p.years} {yearsWord(p.years)} практики</em>{free && <span><i />{free}</span>}</span>
        </span>
      </Link>
    </motion.div>
  );
}

/* ───────── /likari ───────── */
export function DoctorsView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Лікарі']]} kicker="Команда Dentiplex" title="Лікарі," accent="яким не страшно довірити зуби" lead="7 лікарів: від ортодонта з 22-річною практикою до хірурга-імплантолога. Відкрий профіль — там досвід, роботи, відгуки й вільні години." />
      <section className="dx-docs">
        <div className="dx-docs__grid">{DOCTORS.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div>
      </section>
      <Reviews />
    </Shell>
  );
}

/* ───────── /likari/[id] ───────── */
export function DoctorView({ id }) {
  const d = DOCTORS.find((x) => x.id === id);
  const p = DOCTOR_PAGES[id];
  const idx = DOCTORS.indexOf(d);
  const next = DOCTORS[(idx + 1) % DOCTORS.length];
  const free = useFirstFree(id);
  const [preset, setPreset] = useState({ doctor: id, n: 0 });
  const [video, setVideo] = useState(false);
  const [cert, setCert] = useState(null);
  const reviews = REVIEWS.filter((r) => r.doc === id);
  const book = () => { setPreset({ doctor: id, n: Math.random() }); goBook(); };
  const services = SERVICES.filter((s) => d.tags.includes(s.tag));

  return (
    <Shell onBook={book} sticky={`Записатись до: ${d.name.split(' ')[0]}`}>
      <section className="dx-dh">
        <div className="hero__grain" />
        <nav className="crumbs"><Link href="/">Головна</Link> / <Link href="/likari/">Лікарі</Link> / <span>{d.name}</span></nav>
        <div className="dx-dh__grid">
          <motion.div className="dx-dh__ph" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
            <img src={p.portrait} alt={d.full} />
          </motion.div>
          <div className="dx-dh__copy">
            <motion.span className="kicker kicker--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{p.title}</motion.span>
            <h1 className="dx-dh__h1"><span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{d.name}</motion.span></span></h1>
            <motion.div className="dx-dh__facts" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <div><b>{p.years}</b><span>{yearsWord(p.years)} практики</span></div>
              {reviews.length > 0 && <div><b>{reviews.length}</b><span>{reviews.length === 1 ? 'відгук' : 'відгуки'} на сайті</span></div>}
              {free && <div className="is-free"><b><i />{free.split(',')[0]}</b><span>найближчий вільний час: {free.split(', ')[1]}</span></div>}
            </motion.div>
            <motion.div className="dx-dh__ctas" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <button className="btn btn--primary btn--lg" onClick={book}>Записатися до лікаря</button>
              {p.video && <button className="btn btn--line" onClick={() => setVideo(true)}>▶ Інтерв’ю</button>}
            </motion.div>
          </div>
        </div>
      </section>

      {p.quote && (
        <section className="dx-dq">
          <motion.blockquote {...rise}>«{p.quote}»<footer>— {d.name}</footer></motion.blockquote>
        </section>
      )}

      <section className="dx-dabout">
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Про лікаря</span>
          <h2>Що <em>лікує</em></h2>
          <p>{p.about}</p>
        </motion.div>
        <div className="dx-skills">{p.skills.map((s, i) => <motion.span key={s} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>{s}</motion.span>)}</div>
        {services.length > 0 && (
          <div className="dx-dsvc">
            {services.map((s) => (
              <Link key={s.slug} href={`/poslugy/${s.slug}/`} className="dx-dsvc__item"><span>{s.title}</span><b>{s.from ? `від ${fmt(s.from)} ₴` : 'на консультації'} →</b></Link>
            ))}
          </div>
        )}
      </section>

      {p.works.length > 0 && (
        <section className="dx-dworks">
          <motion.div className="sec-head" {...rise}>
            <span className="kicker kicker--light">Роботи лікаря</span>
            <h2>До і <em>після</em></h2>
          </motion.div>
          <div className="dx-dworks__rail">{p.works.map((w) => <img key={w} src={w} alt={`Робота лікаря ${d.name}: до і після`} loading="lazy" />)}</div>
        </section>
      )}

      <section className="dx-edu">
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Освіта</span>
          <h2>Вчиться <em>постійно</em></h2>
        </motion.div>
        <ol className="dx-tree dx-tree--edu">
          {p.edu.map(([y, t], i) => <motion.li key={y + t} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}><b>{y}</b><span>{t}</span></motion.li>)}
        </ol>
        {p.certs.length > 0 && (
          <div className="dx-certs">{p.certs.map((c) => <button key={c} onClick={() => setCert(c)} aria-label="Сертифікат"><img src={c} alt="Сертифікат" loading="lazy" /></button>)}</div>
        )}
      </section>

      {reviews.length > 0 && <Reviews list={reviews} />}

      <section className="booksec" id="book">
        <div className="booksec__inner">
          <motion.div className="booksec__copy" {...rise}>
            <span className="kicker kicker--light">Онлайн-запис</span>
            <h2>Запис до лікаря: <em>{d.name}</em></h2>
            <ul className="ticks">
              <li>Обираєш послугу, день і вільну годину</li>
              <li>Бачиш орієнтовну ціну ще до візиту</li>
              <li>Нагадаємо про прийом за добу й за 2 години</li>
            </ul>
          </motion.div>
          <motion.div className="booksec__widget" {...rise}><Booking preset={preset} /></motion.div>
        </div>
      </section>

      <Link href={`/likari/${next.id}/`} className="sp__next"><small>Наступний лікар</small><b>{next.name} →</b></Link>

      <AnimatePresence>
        {(video || cert) && (
          <motion.div className="dx-light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setVideo(false); setCert(null); }}>
            {video ? (
              <div className="dx-video" onClick={(e) => e.stopPropagation()}>
                <iframe src={`https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1&rel=0`} title={`Інтерв’ю: ${d.name}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              </div>
            ) : <img src={cert} alt="Сертифікат" />}
          </motion.div>
        )}
      </AnimatePresence>
    </Shell>
  );
}

/* ───────── /pro-nas ───────── */
const FAMILY = [
  ['Дідусь', 'щелепно-лицевий хірург', null],
  ['Тато', 'зубний технік', null],
  ['Мама — Леся Ракша', 'ортодонт, 22 роки практики. Працює в Dentiplex', 'raksha'],
  ['Донька — Ганна Цветкова', 'ортодонт, головний лікар. Відкрила Dentiplex разом з родиною', 'tsvetkova'],
];

export function AboutView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Про нас']]} kicker="Про Dentiplex" title="Стоматологія —" accent="справа нашої родини" lead="Dentiplex відкрили й ведуть члени однієї сім’ї. Наша місія — змінити уявлення «стоматолог — це страшно» і так покращити здоров’я українців." />
      <section className="dx-about">
        <motion.img className="dx-about__ph" src="/img/family.jpg" alt="Ганна Цветкова і Леся Ракша" {...rise} />
        <div>
          <motion.div className="sec-head" {...rise}>
            <span className="kicker">Три покоління</span>
            <h2>Звідки <em>Dentiplex</em></h2>
            <p className="dx-quote">«Скільки себе пам’ятаю — завжди уявляла, що одного разу в нашої великої та дружної родини буде сімейний бізнес.» <span>— Ганна Цветкова</span></p>
          </motion.div>
          <ol className="dx-tree">
            {FAMILY.map(([who, what, id], i) => (
              <motion.li key={who} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <b>{id ? <Link href={`/likari/${id}/`}>{who} →</Link> : who}</b><span>{what}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <section className="dx-values">
        <motion.div className="sec-head" {...rise}>
          <span className="kicker kicker--light">Як ми працюємо</span>
          <h2>Чому до нас <em>повертаються</em></h2>
        </motion.div>
        <div className="dx-values__grid">
          {PERKS.map(([t, d], i) => (
            <motion.div key={t} className="dx-value" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <Premises />
      <section className="dx-docs">
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Команда</span>
          <h2>Наші <em>лікарі</em></h2>
        </motion.div>
        <div className="dx-docs__grid">{DOCTORS.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div>
      </section>
      <Stories />
      <Reviews />
    </Shell>
  );
}

/* ───────── /kontakty ───────── */
export function ContactsView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Контакти']]} kicker="Контакти" title="Рибальська, 8 —" accent="біля метро Арсенальна" lead="Пн–Сб з 10:00 до 21:00. Записатися можна онлайн, подзвонити чи написати в Telegram." />
      <section className="dx-contacts">
        <div className="dx-contacts__list">
          <a className="dx-ci" href={phoneHref(CLINIC.phones[0])}><small>Безкоштовно по Україні</small><b>{CLINIC.phones[0]}</b></a>
          <a className="dx-ci" href={phoneHref(CLINIC.phones[1])}><small>Мобільний</small><b>{CLINIC.phones[1]}</b></a>
          <a className="dx-ci" href={CLINIC.telegram} target="_blank" rel="noreferrer"><small>Telegram</small><b>@dentiplex ↗</b></a>
          <a className="dx-ci" href={CLINIC.instagram} target="_blank" rel="noreferrer"><small>Instagram</small><b>@dentiplex.clinic ↗</b></a>
          <a className="dx-ci" href={`mailto:${CLINIC.email}`}><small>Пошта</small><b>{CLINIC.email}</b></a>
          <div className="dx-ci"><small>Графік</small><b>Пн–Сб · 10:00–21:00</b></div>
        </div>
        <div className="dx-map">
          <iframe title="Dentiplex на карті" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent('Рибальська 8, Київ')}&z=16&hl=uk&output=embed`} />
          <a className="btn btn--primary" href={`https://maps.google.com/?q=${encodeURIComponent('Dentiplex Рибальська 8 Київ')}`} target="_blank" rel="noreferrer">Прокласти маршрут ↗</a>
        </div>
      </section>
      <Premises compact />
      <section className="booksec" id="book">
        <div className="booksec__inner">
          <motion.div className="booksec__copy" {...rise}>
            <span className="kicker kicker--light">Онлайн-запис</span>
            <h2>Обери лікаря і час. <em>Дзвонити не треба</em></h2>
          </motion.div>
          <motion.div className="booksec__widget" {...rise}><Booking /></motion.div>
        </div>
      </section>
    </Shell>
  );
}

/* ───────── /tsiny ───────── */
export function PricesView() {
  const groups = [{ title: 'Консультація та діагностика', slug: null, rows: [['Консультація (безкоштовна, якщо лікуєшся в нас)', fmt(CONSULT.from)], ['Сканування зубів (дві щелепи)', '2 000']] }, ...PRICE_GROUPS];
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Ціни']]} kicker="Прайс" title="Ціни" accent="без зірочок" lead="Ціни з прайсу Dentiplex. На більшість послуг є кілька варіантів — лікар пояснить різницю на консультації." />
      <section className="dx-prices">
        {groups.map((g, i) => (
          <motion.div key={g.title} className="dx-pg" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.05 }}>
            <h2>{g.title}</h2>
            {g.rows.map(([n, pr]) => <div key={n} className="prow"><span>{n}</span><b>{pr}{/\d/.test(pr) && !/[$€₴]|грн/.test(pr) ? ' ₴' : ''}</b></div>)}
            {g.slug && <Link className="prow__more" href={`/poslugy/${g.slug}/`}>Про послугу й запис →</Link>}
          </motion.div>
        ))}
        <p className="plist__note">{PRICES_NOTE}</p>
      </section>
    </Shell>
  );
}
