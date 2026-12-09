import { Delaunay } from 'd3-delaunay';

// Gerador pseudoaleatório com semente: o mesmo desenho de células a cada visita.
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Polígonos de Voronoi (as "células") dentro de um retângulo, como strings de pontos para SVG.
export function cellPolygons(count: number, seed: number, w = 100, h = 100, relax = 2) {
  const r = rng(seed);
  let pts: [number, number][] = Array.from({ length: count }, () => [r() * w, r() * h]);
  // Relaxamento de Lloyd: células mais regulares, como tecido.
  for (let k = 0; k < relax; k++) {
    const v = Delaunay.from(pts).voronoi([0, 0, w, h]);
    pts = pts.map((p, i) => {
      const poly = v.cellPolygon(i);
      if (!poly) return p;
      let x = 0, y = 0;
      const n = poly.length - 1;
      for (let j = 0; j < n; j++) { x += poly[j][0]; y += poly[j][1]; }
      return [x / n, y / n];
    });
  }
  const v = Delaunay.from(pts).voronoi([0, 0, w, h]);
  return pts.map((p, i) => {
    const poly = v.cellPolygon(i) ?? [];
    return {
      cx: p[0], cy: p[1],
      points: poly.slice(0, -1).map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' '),
    };
  });
}
