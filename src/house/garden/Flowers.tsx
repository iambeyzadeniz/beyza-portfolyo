import { useCallback } from "react";
import { Color, CylinderGeometry, Euler, Float32BufferAttribute, Matrix4, MeshStandardMaterial, Quaternion, SphereGeometry, Vector3, type BufferGeometry, type InstancedMesh } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { V3 } from "../primitives";

const noise = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;
const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });

const sphere = new SphereGeometry(1, 9, 7);
const stalk = new CylinderGeometry(0.8, 1, 1, 6);

/** Boyanıp yerleştirilmiş tek parça. `spin` çiçeğin ekseni çevresinde çevirir. */
function part(base: BufferGeometry, color: string, at: V3, size: V3, tilt: V3 = [0, 0, 0], spin = 0) {
  const g = base.clone();
  g.applyMatrix4(new Matrix4().compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(...tilt)), new Vector3(...size)));
  g.rotateY(spin);
  const c = new Color(color);
  g.setAttribute("color", new Float32BufferAttribute(Array.from({ length: g.getAttribute("position").count }, () => [c.r, c.g, c.b]).flat(), 3));
  return g;
}
const petal = (color: string, at: V3, size: V3, tilt: V3, spin: number) => part(sphere, color, at, size, tilt, spin);
const ring = (n: number, make: (spin: number, i: number) => BufferGeometry, offset = 0) =>
  Array.from({ length: n }, (_, i) => make((i / n) * Math.PI * 2 + offset, i));
const stem = (h: number, r = 0.013) => part(stalk, "#6aae6c", [0, h / 2, 0], [r, h, r]);
const leaf = (h: number, length: number, spin: number, lean = 0.7) =>
  petal("#7cc07f", [Math.cos(lean) * length * 0.9, h + Math.sin(lean) * length * 0.9, 0], [length, 0.012, length * 0.24], [0, 0, lean], spin);

export function daisy(color: string) {
  const h = 0.46;
  return mergeGeometries([
    stem(h), leaf(0.08, 0.11, 0.4), leaf(0.16, 0.09, 3.3),
    ...ring(12, (a, i) => petal(color, [0.105, h + 0.012 + (i % 2) * 0.007, 0], [0.072, 0.01, 0.027], [0, 0, 0.16], a)),
    part(sphere, "#f3d592", [0, h + 0.02, 0], [0.045, 0.03, 0.045]),
  ])!;
}

export function peony(outer: string, inner: string) {
  const h = 0.36;
  return mergeGeometries([
    stem(h, 0.016), leaf(0.1, 0.13, 0.9, 0.5), leaf(0.13, 0.13, 3, 0.5), leaf(0.16, 0.12, 5, 0.5),
    ...ring(8, (a) => petal(outer, [0.1, h + 0.03, 0], [0.075, 0.018, 0.06], [0, 0, 0.35], a)),
    ...ring(7, (a) => petal(outer, [0.07, h + 0.065, 0], [0.066, 0.018, 0.052], [0, 0, 0.8], a), 0.4),
    ...ring(5, (a) => petal(inner, [0.035, h + 0.085, 0], [0.055, 0.018, 0.042], [0, 0, 1.15], a), 0.2),
    part(sphere, inner, [0, h + 0.075, 0], [0.04, 0.045, 0.04]),
  ])!;
}

function lavender(color: string, tip: string) {
  const h = 0.62;
  return mergeGeometries([
    stem(h, 0.009), leaf(0.04, 0.16, 0.6, 1.2), leaf(0.04, 0.15, 2.7, 1.2), leaf(0.04, 0.15, 4.8, 1.2),
    ...Array.from({ length: 21 }, (_, i) => {
      const t = i / 20;
      const s = 0.026 * (1 - t * 0.45);
      return petal(t > 0.7 ? tip : color, [0.03 * (1 - t * 0.7), 0.31 + t * 0.32, 0], [s, s * 1.15, s], [0, 0, 0.4], i * 2.4);
    }),
  ])!;
}

/** Kıvrılan çim ve yaprak öbeği. */
export function tuft(color: string, height: number, spread: number) {
  return mergeGeometries(ring(8, (a, i) => {
    const h = height * (0.65 + noise(i + height * 10) * 0.35);
    const lean = 1.15 + noise(i + 4) * 0.3;
    return petal(color, [Math.cos(lean) * h * 0.5 + spread * 0.2, Math.sin(lean) * h * 0.5, 0], [h * 0.52, 0.007, 0.018], [0, 0, lean], a + noise(i) * 0.5);
  }))!;
}

type Plant = { x: number; z: number; s: number };

export function Planting({ geometry, plants }: { geometry: BufferGeometry; plants: Plant[] }) {
  const place = useCallback((mesh: InstancedMesh | null) => {
    if (!mesh) return;
    plants.forEach(({ x, z, s }, i) => {
      const turn = new Quaternion().setFromEuler(new Euler((noise(i + 3) - 0.5) * 0.22, noise(i + x) * 6.3, (noise(i + 8) - 0.5) * 0.22));
      mesh.setMatrixAt(i, new Matrix4().compose(new Vector3(x, 0, z), turn, new Vector3(s, s, s)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [plants]);
  return <instancedMesh ref={place} args={[geometry, material, plants.length]} castShadow receiveShadow />;
}

/** Aynı türden çiçekler gerçek tarhtaki gibi öbek öbek durur. */
function drift(x: number, z: number, rx: number, rz: number, n: number, size: number): Plant[] {
  return Array.from({ length: n }, (_, i) => {
    const a = i * 2.4;
    const d = Math.sqrt((i + 0.4) / n);
    return { x: x + Math.cos(a) * d * rx, z: z + Math.sin(a) * d * rz, s: size * (0.82 + noise(i + x * 7) * 0.36) };
  });
}

// Öne çıkan zemin kat odaları x -5..5, z 2.2..7.4 alanını süpürür; tarhlar bunun dışında kalır.
const beds = [
  { geometry: lavender("#c9bce6", "#ddd3f1"), plants: drift(8.35, 4.3, 0.3, 0.45, 6, 1.25) },
  { geometry: daisy("#fffdf8"), plants: drift(7.1, 5, 0.45, 0.3, 6, 1.2) },
  { geometry: peony("#fae0de", "#f5cfcf"), plants: drift(5.95, 4.7, 0.25, 0.3, 4, 1.35) },
];
const foliage = {
  geometry: tuft("#74b97a", 0.42, 0.2),
  plants: beds.flatMap((bed) => bed.plants.filter((_, i) => i % 2 === 0).map((p) => ({ ...p, x: p.x + 0.1, s: 0.85 }))),
};
const grass = {
  geometry: tuft("#8ccb86", 0.24, 0.12),
  plants: Array.from({ length: 130 }, (_, i) => {
    const a = noise(i) * Math.PI * 2;
    const d = Math.sqrt(noise(i + 500)) * 8.7;
    return { x: Math.cos(a) * d, z: 0.6 + Math.sin(a) * d, s: 0.75 + noise(i + 900) * 0.5 };
  }).filter(({ x, z }) => !(Math.abs(x) < 5.2 && z > -2.4 && z < 7.6) && Math.hypot(x - 7, z - 2) > 2.2),
};

export function Flowers() {
  return <>{[...beds, foliage, grass].map((bed, i) => <Planting key={i} {...bed} />)}</>;
}
