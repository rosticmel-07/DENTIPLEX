// Готові палітри. Обирається в client.js → BRAND.skin; окремі кольори можна
// перебити через BRAND.colors (наприклад, accent — під колір логотипу клієнта).
// dark* — темні секції, accent — кнопки й акценти (на ньому білий текст, тож не надто світлий),
// light* — світлі секції, ink/muted — текст, onDark — текст на темному,
// onAccent — текст на кнопках (для світлого акценту, напр. золота, ставимо темний).
export const SKINS = {
  cocoa: { dark: '#1f0e09', dark2: '#2e1610', dark3: '#45231a', accent: '#f27a1a', accent2: '#ff9b45', accentSoft: '#ffe6cf', light: '#fbf4ec', light2: '#f3e5d5', ink: '#2a1610', muted: '#80665a', onDark: '#fff3e8', onAccent: '#fff' },
  ocean: { dark: '#0b1d2a', dark2: '#12293a', dark3: '#1d3c52', accent: '#0e9f8f', accent2: '#3fd0bf', accentSoft: '#d5f5f0', light: '#f3f8f8', light2: '#dfeceb', ink: '#0f2330', muted: '#5d7380', onDark: '#eef8f7', onAccent: '#fff' },
  plum: { dark: '#1e0f1f', dark2: '#2c1730', dark3: '#452448', accent: '#e2557a', accent2: '#f47f9c', accentSoft: '#fde0e8', light: '#fbf4f6', light2: '#f1e2e8', ink: '#2a1426', muted: '#7d6476', onDark: '#fdf0f4', onAccent: '#fff' },
  forest: { dark: '#0f1c14', dark2: '#18291f', dark3: '#26402f', accent: '#1f9e5c', accent2: '#4cc785', accentSoft: '#d8f3e3', light: '#f4f7f2', light2: '#e3ebe0', ink: '#142219', muted: '#5f7365', onDark: '#eef6f0', onAccent: '#fff' },
};

const VARS = { dark: '--dark', dark2: '--dark2', dark3: '--dark3', accent: '--accent', accent2: '--accent2', accentSoft: '--accent-soft', light: '--light', light2: '--light2', ink: '--ink', muted: '--muted', onDark: '--on-dark', onAccent: '--on-accent' };

export function palette(skin = 'cocoa', overrides = {}) {
  return { ...(SKINS[skin] || SKINS.cocoa), ...overrides };
}

export function skinCss(p) {
  return `:root{${Object.entries(VARS).map(([k, v]) => `${v}:${p[k]}`).join(';')}}`;
}
