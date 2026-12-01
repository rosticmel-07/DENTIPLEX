export const TOOTH_PATH =
  'M50 14 C38 5 21 6 13 17 C5 28 8 43 12 55 C16 67 18 79 20 92 C22 105 26 114 32 114 C38 114 40 104 42 94 C44 84 46 78 50 78 C54 78 56 84 58 94 C60 104 62 114 68 114 C74 114 78 105 80 92 C82 79 84 67 88 55 C92 43 95 28 87 17 C79 6 62 5 50 14 Z';

export function ToothMark({ size = 22, color = 'currentColor' }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" aria-hidden>
      <path d={TOOTH_PATH} fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" />
    </svg>
  );
}
