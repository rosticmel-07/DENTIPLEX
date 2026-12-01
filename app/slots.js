import { SCHEDULE } from './client';

// Демо-генератор вільних вікон: детермінований, щоб показ виглядав однаково.
const DAY = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTH = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];

export function kyivNow() {
  const s = new Date().toLocaleString('en-US', { timeZone: 'Europe/Kyiv' });
  return new Date(s);
}

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export const key = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const dayShort = (d) => DAY[d.getDay()];
export const monthShort = (d) => MONTH[d.getMonth()];

export function days(n = 14) {
  const now = kyivNow();
  const out = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push(d);
  }
  return out;
}

export function isOpenNow(now = kyivNow()) {
  const w = SCHEDULE[now.getDay()];
  if (!w) return false;
  const h = now.getHours() + now.getMinutes() / 60;
  return h >= w[0] && h < w[1];
}

export function slotsFor(date, doctor = 'any') {
  const w = SCHEDULE[date.getDay()];
  if (!w) return [];
  const end = w[1] - 0.5;
  const now = kyivNow();
  const isToday = key(date) === key(now);
  const minNow = now.getHours() * 60 + now.getMinutes() + 60;
  const out = [];
  for (let h = w[0]; h <= end; h += 0.5) {
    const hh = Math.floor(h);
    const mm = h % 1 ? 30 : 0;
    const t = `${hh}:${mm ? '30' : '00'}`;
    const busyScore = hash(`${key(date)}|${doctor}|${t}`);
    const taken = busyScore < (doctor === 'any' ? 0.42 : 0.58);
    const past = isToday && hh * 60 + mm < minNow;
    out.push({ t, free: !taken && !past, past });
  }
  return out;
}

export function nextFree(count = 3) {
  const res = [];
  for (const d of days(10)) {
    for (const s of slotsFor(d)) {
      if (s.free) {
        res.push({ date: d, t: s.t });
        if (res.length >= count) return res;
        break; // одне вікно на день — так наочніше
      }
    }
  }
  return res;
}

export function dayLabel(d) {
  const now = kyivNow();
  const diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  if (diff === 0) return 'Сьогодні';
  if (diff === 1) return 'Завтра';
  return `${dayShort(d)}, ${d.getDate()} ${monthShort(d)}`;
}

export const fmt = (n) => n.toLocaleString('uk-UA').replace(/,/g, ' ');
