import { useFrame } from "@react-three/fiber";
import { useCallback, useRef } from "react";
import { Euler, Matrix4, Quaternion, Shape, ShapeGeometry, SplineCurve, Vector2, Vector3, type BufferGeometry, type Group as ThreeGroup, type InstancedMesh } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Ball, Box, paint, type V3 } from "../primitives";
import { openness } from "../scroll";
import { daisy, peony, Planting, tuft } from "./Flowers";

const EDGE = 9.3;
const CENTER_Z = 0.6;

const curve = new SplineCurve([[0, 2.25], [0.35, 3.9], [-0.3, 5.9], [0, 7.9], [0, 10.15]].map(([x, z]) => new Vector2(x, z)));

/** Yolun kenarına paralel nokta: `side` ortadan uzaklık. */
function beside(t: number, side: number): [number, number, number] {
  const p = curve.getPointAt(t);
  const d = curve.getTangentAt(t);
  return [p.x + d.y * side, p.y - d.x * side, Math.atan2(d.x, d.y)];
}

function ribbon(width: number) {
  const steps = Array.from({ length: 41 }, (_, i) => i / 40);
  const edge = (side: number) => steps.map((t) => { const [x, z] = beside(t, side); return new Vector2(x, -z); });
  return new ShapeGeometry(new Shape([...edge(-width / 2), ...edge(width / 2).reverse()]));
}
const pathBed = ribbon(1.35);

type Placed = { at: V3; turn: number };

function Repeat({ geometry, color, items }: { geometry: BufferGeometry; color: string; items: Placed[] }) {
  const place = useCallback((mesh: InstancedMesh | null) => {
    if (!mesh) return;
    items.forEach(({ at, turn }, i) =>
      mesh.setMatrixAt(i, new Matrix4().compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(0, turn, 0)), new Vector3(1, 1, 1))),
    );
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  return <instancedMesh ref={place} args={[geometry, paint(color), items.length]} castShadow receiveShadow />;
}

const slab = new RoundedBoxGeometry(1.08, 0.035, 0.46, 2, 0.016);
const slabs: Placed[] = Array.from({ length: 14 }, (_, i) => {
  const [x, z, turn] = beside((i + 0.5) / 14, 0);
  return { at: [x, 0.026, z], turn };
});

const shrubs = Array.from({ length: 7 }, (_, i) => 0.09 + i * 0.125).flatMap((t) => [-1, 1].map((s) => beside(t, s * 0.98)));
// Çalıların arasındaki çimlerde ikişer üçer papatya.
const gaps = Array.from({ length: 6 }, (_, i) => 0.152 + i * 0.125).flatMap((t, i) => [-1, 1].map((side) => ({ t, side, i })));
const pathDaisies = gaps.flatMap(({ t, side, i }) =>
  [[-0.012, 0.88], [0.014, 1.06], [0.002, 1.26]].slice(0, (i + (side > 0 ? 1 : 0)) % 2 ? 2 : 3).map(([along, out], k) => {
    const [x, z] = beside(t + along, side * out);
    return { x, z, s: 0.78 + k * 0.08 };
  }),
);
const pathGrass = gaps.flatMap(({ t, side }) =>
  [[0, 0.95], [0.01, 1.2]].map(([along, out]) => {
    const [x, z] = beside(t + along, side * out);
    return { x, z, s: 0.9 };
  }),
);
const blades = tuft("#7fc282", 0.27, 0.14);

// Çit adanın ön kenarını izler, ortada yol için açıklık kalır.
const picket = new RoundedBoxGeometry(0.15, 0.62, 0.05, 2, 0.024);
const rail = new RoundedBoxGeometry(0.31, 0.06, 0.035, 1, 0.012);
const angles = Array.from({ length: 27 }, (_, i) => 0.125 + i * 0.0315).flatMap((a) => [-a, a]);
const onEdge = (a: number, y: number): Placed => ({ at: [Math.sin(a) * EDGE, y, CENTER_Z + Math.cos(a) * EDGE], turn: a });
const pickets = angles.map((a) => onEdge(a, 0.33));
const rails = angles.flatMap((a) => [onEdge(a, 0.2), onEdge(a, 0.44)]);

// Yalnız fenerlerin dibinde birer küçük öbek.
const gateFlowers = [-1, 1].flatMap((side) =>
  Array.from({ length: 5 }, (_, i) => {
    const a = side * (0.18 + i * 0.034);
    const r = EDGE - 0.42 - (i % 2) * 0.22;
    return { x: Math.sin(a) * r, z: CENTER_Z + Math.cos(a) * r, s: 1.1 };
  }),
);
const white = daisy("#fffdf8");
const blush = peony("#fae0de", "#f5cfcf");
const daisies = gateFlowers.filter((_, i) => i % 5 % 2 === 1);
const peonies = gateFlowers.filter((_, i) => i % 5 % 2 === 0);

function Lantern({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Box at={[0, 0, 0]} size={[0.2, 0.86, 0.2]} c="#fffaf0" />
      <Box at={[0, 0.86, 0]} size={[0.28, 0.06, 0.28]} c="#f0e6d6" />
      <Ball at={[0, 1.04, 0]} r={0.14} c="#ffe3a0" glow={0.7} />
    </group>
  );
}

export function FrontYard() {
  const tall = useRef<ThreeGroup>(null);
  useFrame(() => {
    // Zemin kat odası öne çıkarken bu alanın üstünden geçer; o sırada bitkiler yere çekilir.
    if (!tall.current) return;
    const height = 1 - Math.min(1, Math.max(openness(0), openness(1)) * 1.8);
    tall.current.visible = height > 0.02;
    tall.current.scale.y = Math.max(0.02, height);
  });
  return (
    <>
      <mesh geometry={pathBed} material={paint("#eadcc2")} position-y={0.008} rotation-x={-Math.PI / 2} receiveShadow />
      <Repeat geometry={slab} color="#fbf5e9" items={slabs} />
      <group ref={tall}>
        {shrubs.map(([x, z], i) => <Ball key={i} at={[x, 0.17, z]} r={[0.27, 0.25, 0.27]} c={i % 4 < 2 ? "#7cc683" : "#6bb876"} />)}
        <Planting geometry={blades} plants={pathGrass} />
        <Planting geometry={white} plants={pathDaisies} />
        <Planting geometry={white} plants={daisies} />
        <Planting geometry={blush} plants={peonies} />
        <Repeat geometry={picket} color="#fffaf2" items={pickets} />
        <Repeat geometry={rail} color="#f6eee0" items={rails} />
        <Lantern x={-0.92} z={9.86} />
        <Lantern x={0.92} z={9.86} />
      </group>
    </>
  );
}
