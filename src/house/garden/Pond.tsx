import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MeshStandardMaterial, Shape, ShapeGeometry, SphereGeometry, TorusGeometry, Vector2, type Group as ThreeGroup } from "three";
import { reducedMotion } from "../../motion";
import { Ball, paint, Tube } from "../primitives";
import { outside } from "./presence";

const noise = (n: number) => Math.abs(Math.sin(n * 91.3) * 24634.63) % 1;

/** Göletin düzensiz kıyısı: açıya göre nokta. */
export function shore(a: number, scale = 1): [number, number] {
  const r = (1 + 0.13 * Math.sin(2 * a + 0.7) + 0.07 * Math.sin(3 * a + 2)) * scale;
  return [Math.cos(a) * r * 1.75, Math.sin(a) * r * 1.4];
}

const outline = (scale: number) =>
  new ShapeGeometry(new Shape(Array.from({ length: 72 }, (_, i) => {
    const [x, z] = shore((i / 72) * Math.PI * 2, scale);
    return new Vector2(x, -z);
  })));

const bank = outline(1.13);
const shallow = outline(1);
const middle = outline(0.8);
const deep = outline(0.55);
const surface = new MeshStandardMaterial({ color: "#c9f0f7", transparent: true, opacity: 0.32, roughness: 0.08, metalness: 0.1 });
const ripple = new TorusGeometry(1, 0.01, 6, 48);
const pebble = new SphereGeometry(1, 18, 12);
const stoneColors = ["#d8d2ca", "#c4beb8", "#e6e0d6", "#b5b0ad"];

const stones = Array.from({ length: 23 }, (_, i) => {
  const a = (i / 23) * Math.PI * 2 + (noise(i) - 0.5) * 0.12;
  const [x, z] = shore(a, 1.06 + noise(i + 40) * 0.05);
  // Arka kıyıdaki taşlar daha iri, öndekiler alçak: su önden görünür.
  const back = Math.max(0, -Math.sin(a));
  return { x, z, w: 0.22 + noise(i + 9) * 0.1 + back * 0.12, h: 0.09 + noise(i + 70) * 0.04 + back * 0.12, turn: noise(i + 17) * 3, c: stoneColors[i % 4] };
});

function Layer({ shape, y, c }: { shape: ShapeGeometry; y: number; c: string }) {
  return <mesh geometry={shape} material={paint(c)} position-y={y} rotation-x={-Math.PI / 2} receiveShadow />;
}

function Lotus({ x, z, s = 1, c }: { x: number; z: number; s?: number; c: string }) {
  return (
    <group position={[x, 0.075, z]} scale={s}>
      {[0, 1].flatMap((ring) =>
        Array.from({ length: 8 - ring * 2 }, (_, i) => {
          const a = (i / (8 - ring * 2)) * Math.PI * 2 + ring * 0.4;
          return (
            <group key={`${ring}${i}`} rotation-y={a}>
              <mesh geometry={pebble} material={paint(c)} position={[0.1 - ring * 0.04, 0.05 + ring * 0.035, 0]} rotation-z={0.6 + ring * 0.45} scale={[0.1, 0.018, 0.045]} castShadow />
            </group>
          );
        }),
      )}
      <Ball at={[0, 0.08, 0]} r={0.035} c="#ffd166" />
    </group>
  );
}

function Reeds({ x, z, n, seed }: { x: number; z: number; n: number; seed: number }) {
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: n }, (_, i) => {
        const r = noise(seed + i);
        const h = 0.75 + r * 0.6;
        const px = (noise(seed + i + 50) - 0.5) * 0.7;
        const pz = (noise(seed + i + 90) - 0.5) * 0.35;
        const lean = (r - 0.5) * 0.35;
        return (
          <group key={i} position={[px, 0, pz]} rotation-z={lean}>
            <mesh geometry={pebble} material={paint(i % 2 ? "#74b77a" : "#5da56b")} position-y={h / 2} scale={[0.028, h / 2, 0.012]} castShadow />
            {i % 3 === 0 && (
              <>
                <Tube at={[0.05, 0, 0]} r={0.01} h={h + 0.15} c="#7fae6a" />
                <mesh geometry={pebble} material={paint("#9a6a4a")} position={[0.05, h + 0.12, 0]} scale={[0.035, 0.13, 0.035]} castShadow />
              </>
            )}
          </group>
        );
      })}
    </group>
  );
}

function Koi({ phase, c, patch }: { phase: number; c: string; patch: string }) {
  const root = useRef<ThreeGroup>(null);
  const tail = useRef<ThreeGroup>(null);
  useFrame(({ clock }) => {
    if (!root.current || !tail.current) return;
    const time = reducedMotion() ? 0 : clock.elapsedTime;
    const a = time * 0.28 + phase;
    const [x, z] = shore(a, 0.56);
    const [nx, nz] = shore(a + 0.05, 0.56);
    root.current.position.set(x, 0.035, z);
    root.current.rotation.y = Math.atan2(nx - x, nz - z) + Math.sin(time * 4 + phase) * 0.12;
    root.current.scale.setScalar(outside());
    tail.current.rotation.y = Math.sin(time * 6 + phase) * 0.5;
  });
  return (
    <group ref={root}>
      <mesh geometry={pebble} material={paint(c)} scale={[0.08, 0.022, 0.21]} />
      <mesh geometry={pebble} material={paint(patch)} position={[0.01, 0.012, 0.04]} scale={[0.055, 0.016, 0.08]} />
      <group ref={tail} position-z={-0.18}>
        <mesh geometry={pebble} material={paint(c)} position-z={-0.08} scale={[0.055, 0.01, 0.09]} />
      </group>
    </group>
  );
}

function LilyPad({ x, z, r, c }: { x: number; z: number; r: number; c: string }) {
  return (
    <mesh material={paint(c)} position={[x, 0.066, z]} rotation-y={x * 5} receiveShadow castShadow>
      <cylinderGeometry args={[r, r * 0.94, 0.018, 28, 1, false, 0.22, Math.PI * 2 - 0.44]} />
    </mesh>
  );
}

export function Pond() {
  const rings = useRef<ThreeGroup>(null);
  useFrame(({ clock }) => {
    if (reducedMotion()) return;
    rings.current?.children.forEach((ring, i) => {
      const t = (clock.elapsedTime * 0.16 + i / 2) % 1;
      ring.scale.set(0.1 + t * 0.55, 0.1 + t * 0.55, 1 - t);
    });
  });
  return (
    <>
      <Layer shape={bank} y={0.012} c="#ead9b8" />
      <Layer shape={shallow} y={0.02} c="#a5dfe6" />
      <Layer shape={middle} y={0.026} c="#7ccbdc" />
      <Layer shape={deep} y={0.031} c="#5cb7d0" />
      <Koi phase={0} c="#ff9a62" patch="#fff6ea" />
      <Koi phase={2.6} c="#fff6ea" patch="#ff8a5c" />
      <mesh geometry={shallow} material={surface} position-y={0.06} rotation-x={-Math.PI / 2} receiveShadow />
      <group ref={rings} position={[0.35, 0.064, 0.3]} rotation-x={-Math.PI / 2}>
        {[0, 1].map((i) => <mesh key={i} geometry={ripple} material={paint("#effbfd", 0.3)} scale={0.1} />)}
      </group>

      {stones.map((s, i) => (
        <mesh key={i} geometry={pebble} material={paint(s.c)} position={[s.x, s.h * 0.55, s.z]} rotation-y={s.turn} scale={[s.w, s.h, s.w * 0.78]} castShadow receiveShadow />
      ))}
      <mesh geometry={pebble} material={paint("#8ccf8b")} position={[-0.75, 0.3, -1.42]} scale={[0.24, 0.07, 0.18]} />

      <LilyPad x={-0.95} z={0.35} r={0.24} c="#7cc683" />
      <LilyPad x={-0.62} z={0.62} r={0.17} c="#93d494" />
      <LilyPad x={-1.12} z={-0.05} r={0.15} c="#68b775" />
      <LilyPad x={0.95} z={-0.45} r={0.22} c="#7cc683" />
      <LilyPad x={1.22} z={-0.12} r={0.16} c="#93d494" />
      <Lotus x={-0.95} z={0.35} c="#ffb6cb" />
      <Lotus x={0.95} z={-0.45} s={0.85} c="#fff3f6" />

      <Reeds x={-1.05} z={-1.4} n={9} seed={3} />
      <Reeds x={1.35} z={-1.25} n={11} seed={31} />
    </>
  );
}
