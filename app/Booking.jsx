'use client';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BOOKABLE, DOCTORS, ANY_DOCTOR, doctorsFor, initials } from './client';
import { days, slotsFor, dayShort, dayLabel, key, fmt } from './slots';

const slide = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, x: -28, transition: { duration: 0.2 } },
};

function maskPhone(v) {
  const d = v.replace(/\D/g, '').replace(/^380|^38|^0/, '').slice(0, 9);
  if (!d.length) return '';
  let out = '+38 (0' + d.slice(0, 2);
  if (d.length >= 2) out += ') ';
  if (d.slice(2, 5)) out += d.slice(2, 5);
  if (d.slice(5, 7)) out += '-' + d.slice(5, 7);
  if (d.slice(7, 9)) out += '-' + d.slice(7, 9);
  return out;
}

const price = (s) => (s?.from ? `${s.exact ? '' : 'від '}${fmt(s.from)} грн` : 'на консультації');

function firstFree(docId, list) {
  for (const day of list) {
    const f = slotsFor(day, docId).find((s) => s.free);
    if (f) return `${dayLabel(day)} ${f.t}`;
  }
  return '';
}

function Ava({ d, size = 52 }) {
  if (!d.photo) return <span className="ava ava--any" style={{ width: size, height: size }}>{d.id === 'any' ? '★' : initials(d.name)}</span>;
  return <img className="ava" src={d.photo} alt="" style={{ width: size, height: size }} />;
}

/** lockService — на сторінці послуги: послуга вже обрана, крок «Послуга» прихований */
export default function Booking({ preset, lockService }) {
  const steps = lockService ? ['Лікар', 'Час', 'Контакти'] : ['Послуга', 'Лікар', 'Час', 'Контакти'];
  const base = lockService ? 1 : 0;
  const [step, setStep] = useState(base);
  const [service, setService] = useState(lockService || null);
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [remind, setRemind] = useState(true);
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);
  const allDays = useMemo(() => days(14), []);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!preset) return;
    setDone(false);
    if (preset.service) { setService(preset.service); setDoctor(null); setTime(null); setStep(1); }
    if (preset.doctor) { setDoctor(preset.doctor); setTime(null); setDate(null); setService(lockService || null); setStep(lockService ? 2 : 0); }
    if (preset.date) { setDoctor('any'); setDate(preset.date); setTime(preset.t); setService(lockService || null); setStep(lockService ? 3 : 0); }
  }, [preset, lockService]);

  const svc = BOOKABLE.find((s) => s.slug === service);
  const doc = doctor === 'any' ? ANY_DOCTOR : DOCTORS.find((d) => d.id === doctor);
  const services = doctor && doctor !== 'any' ? BOOKABLE.filter((s) => doctorsFor(s.tag).some((d) => d.id === doctor)) : BOOKABLE;
  const docs = [...doctorsFor(svc?.tag), ANY_DOCTOR];
  const activeDate = date || allDays.find((d) => slotsFor(d, doctor || 'any').some((s) => s.free));
  const slots = activeDate ? slotsFor(activeDate, doctor || 'any') : [];
  const canSubmit = name.trim().length > 1 && phone.replace(/\D/g, '').length === 12;

  const pickService = (slug) => {
    setService(slug);
    if (time && doctor) setStep(3);
    else if (doctor) setStep(2);
    else setStep(1);
  };
  const pickDoctor = (id) => { setDoctor(id); setTime(null); setStep(2); };
  const pickTime = (t) => { setDate(activeDate); setTime(t); setTimeout(() => setStep(3), 200); };
  const reset = () => { setDone(false); setStep(base); setService(lockService || null); setDoctor(null); setDate(null); setTime(null); };

  if (done) {
    return (
      <div className="bk">
        <motion.div className="ticket" initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
          <div className="ticket__top">
            <svg className="ticket__check" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="3" />
              <path d="M15 27 l7 7 l15 -16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <div className="ticket__kicker">Тебе записано</div>
              <div className="ticket__title">{name.split(' ')[0]}, чекаємо на тебе!</div>
            </div>
          </div>
          <div className="ticket__grid">
            <div><span>Коли</span><b>{dayLabel(date)}, {time}</b></div>
            <div><span>Послуга</span><b>{svc?.short}</b></div>
            <div><span>Лікар</span><b>{doc?.id === 'any' ? 'підберемо' : doc?.name}</b></div>
            <div><span>Вартість</span><b>{price(svc)}</b></div>
          </div>
          <div className="ticket__cut" />
          <div className="ticket__foot">{remind ? 'Нагадаємо про візит за добу і за 2 години' : 'Адміністратор надішле підтвердження'}</div>
        </motion.div>
        <p className="bk__demo">Демо-версія: запис не надсилається в клініку.</p>
        <button className="btn btn--ghost" onClick={reset}>Записатись ще раз</button>
      </div>
    );
  }

  const vis = step - base;

  return (
    <div className="bk">
      <div className="bk__progress" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map((s, i) => (
          <button key={s} className={`bk__pstep ${i === vis ? 'is-on' : ''} ${i < vis ? 'is-done' : ''}`} onClick={() => i < vis && setStep(i + base)} disabled={i > vis}>
            <i>{i < vis ? '✓' : i + 1}</i>
            <span>{s}</span>
          </button>
        ))}
      </div>

      <div className="bk__body">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" {...slide}>
              <h3 className="bk__q">Що турбує?</h3>
              {doc && doc.id !== 'any' && <div className="bk__note"><Ava d={doc} size={28} /> Запис до: <b>{doc.name}</b></div>}
              {time && <div className="bk__note">Час уже обрано: <b>{dayLabel(date)}, {time}</b></div>}
              <div className="bk__services">
                {services.map((s) => (
                  <button key={s.slug} className={`svcopt ${service === s.slug ? 'is-on' : ''}`} onClick={() => pickService(s.slug)}>
                    <span className="svcopt__name">{s.short}</span>
                    <span className="svcopt__price">{s.from ? `${s.exact ? '' : 'від '}${fmt(s.from)} ₴` : 'ціна на консультації'}</span>
                  </button>
                ))}
              </div>
              <p className="bk__hint">Не знаєш, що обрати? Почни з консультації — лікар складе мінімум 2 плани лікування.</p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s1" {...slide}>
              <h3 className="bk__q">До кого записати?</h3>
              <div className="bk__docs">
                {docs.map((d) => (
                  <button key={d.id} className={`docopt ${doctor === d.id ? 'is-on' : ''}`} onClick={() => pickDoctor(d.id)}>
                    <Ava d={d} />
                    <span className="docopt__txt"><b>{d.name}</b><small>{d.role}</small></span>
                    {mounted && <span className="docopt__next">вільно<br /><b>{firstFree(d.id, allDays)}</b></span>}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" {...slide}>
              <h3 className="bk__q">Коли зручно?</h3>
              {doc && <div className="bk__note"><Ava d={doc} size={28} /> <b>{doc.name}</b></div>}
              <div className="dates">
                {allDays.map((d) => {
                  const free = slotsFor(d, doctor || 'any').filter((s) => s.free).length;
                  const on = activeDate && key(d) === key(activeDate);
                  return (
                    <button key={key(d)} className={`date ${on ? 'is-on' : ''}`} disabled={!free} onClick={() => { setDate(d); setTime(null); }}>
                      <small>{dayShort(d)}</small>
                      <b>{d.getDate()}</b>
                      <small>{free ? `${free} вільн.` : d.getDay() === 0 ? 'вихідний' : 'зайнято'}</small>
                    </button>
                  );
                })}
              </div>
              <div className="slots">
                {slots.map((s) => (
                  <button key={s.t} className={`slot ${time === s.t && date && key(date) === key(activeDate) ? 'is-on' : ''}`} disabled={!s.free} onClick={() => pickTime(s.t)}>{s.t}</button>
                ))}
              </div>
              <div className="bk__legend"><i className="lg lg--free" /> вільно <i className="lg lg--busy" /> зайнято</div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" {...slide}>
              <h3 className="bk__q">Останній крок</h3>
              <div className="sum">
                <div className="sum__row"><span>Послуга</span><b>{svc?.title}</b></div>
                <div className="sum__row"><span>Лікар</span><b>{doc?.id === 'any' ? 'Будь-який вільний' : doc?.name}</b></div>
                <div className="sum__row"><span>Коли</span><b>{date ? dayLabel(date) : ''}, {time}</b></div>
                <div className="sum__row"><span>Орієнтовно</span><b className="sum__price">{price(svc)}</b></div>
              </div>
              <label className="field"><span>Твоє ім’я</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Олена" autoComplete="given-name" /></label>
              <label className="field"><span>Телефон</span><input value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} placeholder="+38 (0__) ___-__-__" inputMode="tel" autoComplete="tel" /></label>
              <label className="toggle">
                <input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} />
                <span className="toggle__ui" />
                <span>Нагадати про візит</span>
              </label>
              <button className="btn btn--primary btn--block" disabled={!canSubmit} onClick={() => setDone(true)}>Підтвердити запис</button>
              <p className="bk__hint">Без дзвінків і очікування. Перенести чи скасувати — в один дотик.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
