import { useCallback } from "react";
import { CatmullRomCurve3, CircleGeometry, Color, DoubleSide, IcosahedronGeometry, Matrix4, MeshStandardMaterial, Quaternion, TubeGeometry, Vector3, type BufferGeometry, type InstancedMesh, type Material } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { paint, type V3 } from "../primitives";

const noise = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;

/** Uca doğru incelen, kıvrımlı dal. */
function limb(points: V3[], from: number, to: number) {
  const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
  const steps = 14;
  const sides = 9;
  const tube = new TubeGeometry(curve, steps, 1, sides);
  const p = tube.getAttribute("position");
  for (let i = 0; i <= steps; i++) {
    const center = curve.getPointAt(i / steps);
    const r = from + (to - from) * (i / steps);
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      const v = new Vector3().fromBufferAttribute(p, k).sub(center).multiplyScalar(r).add(center);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  return tube;
}

const wood = mergeGeometries([
  limb([[0, -0.05, 0], [0.1, 0.5, 0.02], [-0.06, 1, 0.04], [0.05, 1.5, 0]], 0.2, 0.12),
  limb([[-0.02, 1.05, 0.03], [-0.4, 1.5, 0.12], [-0.95, 1.75, 0.15], [-1.4, 2.05, 0.1]], 0.1, 0.035),
  limb([[0.03, 1.35, 0], [0.45, 1.75, 0.1], [0.95, 1.95, 0.05], [1.4, 2.3, 0]], 0.1, 0.035),
  limb([[0.05, 1.45, 0], [-0.05, 1.95, -0.05], [0.15, 2.4, 0], [0.1, 2.95, 0]], 0.11, 0.035),
  limb([[0, 1.3, 0], [0.1, 1.7, 0.4], [0.05, 1.95, 0.85]], 0.07, 0.03),
  limb([[0, 1.4, 0], [-0.1, 1.8, -0.45], [0, 2.1, -0.85]], 0.07, 0.03),
])!;

// Dal uçlarındaki yassı çiçek bulutları: merkez ve yarıçaplar.
const clouds: { at: V3; r: V3 }[] = [
  { at: [-1.4, 2.12, 0.1], r: [0.68, 0.4, 0.58] },
  { at: [-0.78, 2.45, 0.05], r: [0.7, 0.46, 0.64] },
  { at: [0.1, 2.95, 0], r: [0.78, 0.48, 0.68] },
  { at: [0.85, 2.6, 0], r: [0.68, 0.43, 0.6] },
  { at: [1.42, 2.28, 0], r: [0.6, 0.36, 0.52] },
  { at: [0.1, 2.12, 0.85], r: [0.68, 0.36, 0.48] },
  { at: [0, 2.3, -0.85], r: [0.75, 0.42, 0.5] },
  { at: [-0.25, 2.55, 0.5], r: [0.55, 0.38, 0.45] },
];

/** Beş yapraklı tek çiçek, +z yönüne bakar. */
const blossom = mergeGeometries(
  Array.from({ length: 5 }, (_, i) => {
    const petal = new CircleGeometry(1, 7);
    petal.scale(0.4, 0.55, 1).translate(0, 0.55, 0).rotateX(0.35).rotateZ((i / 5) * Math.PI * 2);
    return petal;
  }),
)!;
const puff = new IcosahedronGeometry(1, 2);
const blossomMaterial = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.9, emissive: "#ffc9d8", emissiveIntensity: 0.12 });
const puffMaterial = new MeshStandardMaterial({ roughness: 1 });
const tones = ["#fff1f4", "#ffdfe7", "#ffd0dc", "#fbbfcf"].map((c) => new Color(c));
const inner = ["#f8c3d1", "#f5b4c6"].map((c) => new Color(c));

type Piece = { matrix: Matrix4; color: Color };

const puffs: Piece[] = clouds.flatMap(({ at, r }, c) =>
  Array.from({ length: 7 }, (_, i) => {
    const a = i * 2.4;
    const d = Math.sqrt(i / 7) * 0.62;
    const s = 0.5 + noise(c * 9 + i) * 0.16;
    return {
      matrix: new Matrix4().compose(
        new Vector3(at[0] + Math.cos(a) * d * r[0], at[1] + (noise(c + i * 3) - 0.5) * r[1] * 0.5, at[2] + Math.sin(a) * d * r[2]),
        new Quaternion(),
        new Vector3(r[0] * s, r[1] * (s + 0.12), r[2] * s),
      ),
      color: inner[i % 2],
    };
  }),
);

const FRONT = new Vector3(0, 0, 1);
const flowers: Piece[] = clouds.flatMap(({ at, r }, c) =>
  Array.from({ length: 95 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 95;
    const a = i * 2.39996 + c;
    const ring = Math.sqrt(1 - y * y);
    const out = new Vector3(Math.cos(a) * ring, y, Math.sin(a) * ring);
    const n = noise(c * 101 + i);
    const reach = 0.86 + n * 0.2;
    const size = 0.075 + noise(c * 57 + i) * 0.045;
    return {
      matrix: new Matrix4().compose(
        new Vector3(at[0] + out.x * r[0] * reach, at[1] + out.y * r[1] * reach, at[2] + out.z * r[2] * reach),
        new Quaternion().setFromUnitVectors(FRONT, out),
        new Vector3(size, size, size),
      ),
      // Üst taraf açık, alt taraf biraz daha pembe.
      color: tones[Math.min(3, Math.max(0, Math.round(1.4 - y * 1.2 + (n - 0.5) * 1.6)))],
    };
  }),
);

// Dibine dökülmüş birkaç yaprak.
const petal = new CircleGeometry(1, 7).rotateX(-Math.PI / 2);
const fallen: Piece[] = Array.from({ length: 34 }, (_, i) => {
  const a = i * 2.4;
  const d = 0.35 + Math.sqrt(i / 34) * 1.25;
  return {
    matrix: new Matrix4().compose(new Vector3(Math.cos(a) * d, 0.012, Math.sin(a) * d), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), i), new Vector3(0.06, 1, 0.038)),
    color: tones[i % 4],
  };
});

function Many({ geometry, material, pieces, shadow = false }: { geometry: BufferGeometry; material: Material; pieces: Piece[]; shadow?: boolean }) {
  const place = useCallback((mesh: InstancedMesh | null) => {
    if (!mesh) return;
    pieces.forEach(({ matrix, color }, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [pieces]);
  return <instancedMesh ref={place} args={[geometry, material, pieces.length]} castShadow={shadow} receiveShadow />;
}

/** Japon kiraz ağacı. */
export function Sakura({ at, s = 1, turn = 0 }: { at: V3; s?: number; turn?: number }) {
  return (
    <group position={at} rotation-y={turn} scale={s}>
      <mesh geometry={wood} material={paint("#6f4a40")} castShadow receiveShadow />
      <Many geometry={puff} material={puffMaterial} pieces={puffs} shadow />
      <Many geometry={blossom} material={blossomMaterial} pieces={flowers} />
      <Many geometry={petal} material={blossomMaterial} pieces={fallen} />
    </group>
  );
}
