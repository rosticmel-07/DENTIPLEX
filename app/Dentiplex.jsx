'use client';
// Секції, зроблені саме під Dentiplex (не з набору): страх, історії пацієнтів, калькулятор брекетів, родина.
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, animate } from 'motion/react';
import { STORIES, BRACES, ORTHO_EXTRAS, PERKS, WHY } from './client';
import { fmt } from './slots';

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

function Num({ value, prefix = '' }) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const c = animate(v, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{prefix}{fmt(v)}</>;
}

/* ───────── «Наскільки тобі страшно?» ───────── */
const FEAR = [
  { max: 3, title: 'Звичайна анестезія', price: 'від 150 ₴', text: 'Спершу гель, потім укол. Анестетик повністю виводиться з організму за 3–4 години.' },
  { max: 7, title: 'Почни з консультації', price: '550 ₴', text: 'Без жодного втручання: лікар огляне, пояснить план і ціну. Якщо лікуєшся в нас — консультація безкоштовна.' },
  { max: 10, title: 'Седація або медикаментозний сон', price: 'від 4 300 ₴ / год', text: 'Клініка працює з кількома бригадами анестезіологів. Ти спиш — лікар працює. Так лікують зуби, видаляють і ставлять імпланти.' },
];
const FEAR_LABEL = ['Зовсім не страшно', 'Спокійно', 'Трохи напружуюсь', 'Неприємно', 'Неприємно', 'Страшнувато', 'Страшно', 'Дуже страшно', 'Відкладаю роками', 'Відкладаю роками', 'Боюся до тремтіння'];

export function Fear({ onBook }) {
  const [v, setV] = useState(6);
  const tip = FEAR.find((f) => v <= f.max);
  return (
    <section className="dx-fear" id="fear">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker kicker--light">Про страх</span>
        <h2>Наскільки тобі <em>страшно</em> у стоматолога?</h2>
      </motion.div>
      <motion.div className="dx-fear__box" {...rise}>
        <div className="dx-fear__top">
          <b className="dx-fear__n">{v}</b>
          <span className="dx-fear__lbl">{FEAR_LABEL[v]}</span>
        </div>
        <input className="dx-fear__range" type="range" min="0" max="10" value={v} onChange={(e) => setV(+e.target.value)} style={{ '--p': `${v * 10}%` }} aria-label="Рівень страху від 0 до 10" />
        <div className="dx-fear__scale"><span>0</span><span>5</span><span>10</span></div>
        <AnimatePresence mode="wait">
          <motion.div key={tip.title} className="dx-fear__tip" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <small>Що тобі підійде</small>
            <h3>{tip.title}</h3>
            <p>{tip.text}</p>
            <div className="dx-fear__row">
              <span className="dx-fear__price">{tip.price}</span>
              <button className="btn btn--primary" onClick={() => onBook({ service: 'konsultatsiya' })}>Записатися</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <p className="dx-fear__mission">Місія Dentiplex — щоб слова «стоматолог» і «страшно» перестали стояти поруч.</p>
    </section>
  );
}

/* ───────── Історії пацієнтів ───────── */
export function Stories({ list = STORIES, title = true }) {
  const [open, setOpen] = useState(null);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [open]);
  return (
    <section className="dx-stories" id="works">
      {title && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker kicker--light">Історії пацієнтів</span>
          <h2>Було → <em>стало</em></h2>
          <p>Справжні пацієнти Dentiplex. Ліворуч — до лікування, праворуч — після.</p>
        </motion.div>
      )}
      <div className="dx-stories__rail">
        {list.map((s, i) => (
          <motion.button key={s.id} className="dx-story" onClick={() => setOpen(s)} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7 }}>
            <span className="dx-story__ph"><img src={s.cover} alt={`${s.name}: до і після`} loading="lazy" /><i>до</i><i>після</i></span>
            <span className="dx-story__txt">
              <b>Історія {s.name === 'Ірина' ? 'Ірини' : s.name === 'Юлія' ? 'Юлії' : s.name === 'Борис' ? 'Бориса' : 'Віктора'}</b>
              <small>{s.term}</small>
              <span>{s.done[0]}</span>
              <em>Читати історію →</em>
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="dx-sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.article className="dx-sheet__body" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()}>
              <button className="dx-sheet__x" onClick={() => setOpen(null)} aria-label="Закрити">×</button>
              <img className="dx-sheet__cover" src={open.cover} alt="" />
              <h3>{open.name} <small>· {open.term}</small></h3>
              <div className="dx-sheet__cols">
                <div><small>З чим прийшли</small><ul>{open.complaint.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><small>Що зробили</small><ul className="is-done">{open.done.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <p className="dx-sheet__res">{open.result}</p>
              {open.gallery.length > 0 && <div className="dx-sheet__gal">{open.gallery.map((g) => <img key={g} src={g} alt="" loading="lazy" />)}</div>}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── Калькулятор брекетів ───────── */
export function BracesCalc({ onBook }) {
  const [type, setType] = useState('ceramic');
  const [jaws, setJaws] = useState(2);
  const [ret, setRet] = useState('retainer');
  const b = BRACES.find((x) => x.id === type);
  const rows = useMemo(() => {
    const r = [[b.perCase ? `${b.name} (залежить від кількості кап)` : `${b.name} × ${jaws === 2 ? '2 щелепи' : '1 щелепа'}`, b.perCase ? b.price : b.price * jaws]];
    r.push(['Сканування обох щелеп', ORTHO_EXTRAS.scan]);
    if (!b.perCase) r.push([`Зняття брекетів${jaws === 2 ? ' × 2' : ''}`, ORTHO_EXTRAS.removal * jaws]);
    r.push([`${ret === 'retainer' ? 'Незнімний ретейнер' : 'Ретенційна капа'}${jaws === 2 ? ' × 2' : ''}`, (ret === 'retainer' ? ORTHO_EXTRAS.retainer : ORTHO_EXTRAS.cap) * jaws]);
    return r;
  }, [b, jaws, ret]);
  const total = rows.reduce((s, [, v]) => s + v, 0);
  return (
    <section className="dx-calc" id="calc">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Калькулятор</span>
        <h2>Скільки коштують <em>рівні зуби</em></h2>
        <p>Усе лікування разом: брекети, сканування, зняття і ретейнер. Ціни — з прайсу клініки.</p>
      </motion.div>
      <motion.div className="dx-calc__box" {...rise}>
        <small className="dx-calc__lbl">Система</small>
        <div className="dx-calc__types">
          {BRACES.map((x) => (
            <button key={x.id} className={`dx-opt ${type === x.id ? 'is-on' : ''}`} onClick={() => setType(x.id)}>
              <b>{x.name}</b>
              <span>{x.from ? 'від ' : ''}{fmt(x.price)} ₴{x.perCase ? '' : ' / щелепа'}</span>
              {x.story && <em>{x.story}</em>}
            </button>
          ))}
        </div>
        <div className="dx-calc__two">
          <div>
            <small className="dx-calc__lbl">Щелепи</small>
            <div className="dx-seg">{[1, 2].map((n) => <button key={n} className={jaws === n ? 'is-on' : ''} onClick={() => setJaws(n)} disabled={b.perCase && n === 1}>{n === 1 ? 'Одна' : 'Обидві'}</button>)}</div>
          </div>
          <div>
            <small className="dx-calc__lbl">Після лікування</small>
            <div className="dx-seg">{[['retainer', 'Ретейнер'], ['cap', 'Капа']].map(([k, l]) => <button key={k} className={ret === k ? 'is-on' : ''} onClick={() => setRet(k)}>{l}</button>)}</div>
          </div>
        </div>
        <div className="dx-calc__sum">
          {rows.map(([n, v]) => <div key={n} className="prow"><span>{n}</span><b>{fmt(v)} ₴</b></div>)}
          <div className="dx-calc__total"><span>Разом{b.from ? ', від' : ''}</span><b><Num value={total} /> ₴</b></div>
          <p className="dx-calc__note">Ціни з прайсу Dentiplex. Стерильний набір оплачується окремо. Точний план і термін ортодонт назве після консультації.</p>
        </div>
        <button className="btn btn--primary btn--block btn--lg" onClick={() => onBook({ service: 'ortodontiya' })}>Записатися до ортодонта</button>
      </motion.div>
    </section>
  );
}

/* ───────── Родина ───────── */
const FAMILY = [
  ['Дідусь', 'щелепно-лицевий хірург'],
  ['Тато', 'зубний технік'],
  ['Мама — Леся Ракша', 'ортодонт, 22 роки практики, працює в Dentiplex'],
  ['Донька — Ганна Цветкова', 'головний лікар, ортодонт. Відкрила Dentiplex разом з родиною'],
];

export function Family() {
  return (
    <section className="dx-family" id="why">
      <div className="dx-family__photo">
        <motion.img src={WHY.photo} alt={WHY.photoAlt} {...rise} />
      </div>
      <div>
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">{WHY.kicker}</span>
          <h2>{WHY.title[0]} <em>{WHY.title[1]}</em></h2>
          <p className="dx-quote">«А я із самого малого віку в мами на руках слухала лекції на стоматологічному факультеті. Так і стала ортодонтом.» <span>— Ганна Цветкова</span></p>
        </motion.div>
        <ol className="dx-tree">
          {FAMILY.map(([who, what], i) => (
            <motion.li key={who} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
              <b>{who}</b><span>{what}</span>
            </motion.li>
          ))}
        </ol>
        <div className="why__list">
          {PERKS.map(([t, d], i) => (
            <motion.div key={t} className="perk" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.6 }}>
              <span className="perk__n">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
