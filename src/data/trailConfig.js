export const STONE_LAYOUT = [
  { level: 1, x: 9.5, y: 80, scale: 1.0 },
  { level: 2, x: 21, y: 74, scale: 0.99 },
  { level: 3, x: 32.5, y: 78, scale: 0.97 },
  { level: 4, x: 44, y: 70, scale: 0.95 },
  { level: 5, x: 56, y: 75, scale: 0.94 },
  { level: 6, x: 67.5, y: 67, scale: 0.92 },
  { level: 7, x: 79, y: 72, scale: 0.9 },
  { level: 8, x: 90.5, y: 63, scale: 0.93 },
];

export function buildSmoothPath(points, width, height) {
  const pts = [
    { x: -30, y: (84 / 100) * height },
    ...points.map((p) => ({ x: (p.x / 100) * width, y: (p.y / 100) * height })),
    { x: width + 30, y: (59 / 100) * height },
  ];

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const TRAIL_PATH_D = buildSmoothPath(STONE_LAYOUT, 1440, 440);

// Muted authentic Himalayan prayer flag colors (weathered indigo, ivory, terracotta, sage, saffron)
export const PRAYER_FLAGS = [
  '#4e677a', '#dfd6c2', '#a85042', '#5b7568', '#cfa052',
  '#4e677a', '#dfd6c2', '#a85042', '#5b7568', '#cfa052',
  '#4e677a', '#dfd6c2', '#a85042', '#5b7568', '#cfa052',
];

export const SNOW_FLAKES = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 3.1 + (i % 5) * 1.1) % 100}%`,
  size: i % 5 === 0 ? 4.4 : 1.8 + (i % 3) * 0.9,
  blur: i % 5 === 0 ? 1.1 : 0,
  duration: 8 + (i % 6) * 1.9,
  delay: -(i * 0.7),
  opacity: i % 5 === 0 ? 0.55 : 0.42 + (i % 3) * 0.16,
}));

export const CONFETTI_PIECES = Array.from({ length: 22 }, (_, i) => {
  const colors = ['#17332d', '#c49d56', '#9b3b2f', '#f0e4cc', '#4e677a', '#d7b778'];
  return {
    id: i,
    left: `${6 + (i * 4.3) % 88}%`,
    color: colors[i % colors.length],
    delay: (i % 6) * 0.07,
    duration: 1.4 + (i % 4) * 0.25,
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + (i % 5) * 35),
  };
});
