import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, type Group as ThreeGroup, type Object3D } from "three";
import { reducedMotion } from "../../motion";
import { Ball, Tube, type V3 } from "../primitives";
import { outside } from "./presence";

// Kedinin rengini ve boyunu buradan değiştirebilirsin.
const fur = "#f0a35e";
const stripe = "#d9803a";
const cream = "#fff1dc";
const SIZE = 0.78;

// Bahçede sırayla uğradığı yerler.
const lawn: [number, number][] = [[-2.5, 4.1], [-3.6, 5.6], [-2.2, 6.6], [-3.2, 4.8]];
const SIT = 7;
const RISE = 0.9;
const SPEED = 0.55;

const legs = lawn.map(([ax, az], i) => {
  const [bx, bz] = lawn[(i + 1) % lawn.length];
  const length = Math.hypot(bx - ax, bz - az);
  return { ax, az, bx, bz, length, heading: Math.atan2(bx - ax, bz - az), walk: length / SPEED };
});
const total = legs.reduce((sum, leg) => sum + SIT + leg.walk + RISE * 2, 0);

// Gövdenin otururkenki ve yürürkenki hali: yer ve ölçü.
type Pose = { at: V3; size: V3 };
const pose = (at: V3, size: V3): Pose => ({ at, size });
const parts: { c: string; sit: Pose; walk: Pose }[] = [
  { c: fur, sit: pose([0, 0.3, -0.06], [0.25, 0.32, 0.28]), walk: pose([0, 0.38, -0.08], [0.19, 0.18, 0.38]) },
  { c: cream, sit: pose([0, 0.33, 0.1], [0.15, 0.22, 0.14]), walk: pose([0, 0.37, 0.2], [0.13, 0.14, 0.12]) },
  { c: fur, sit: pose([-0.19, 0.13, 0], [0.12, 0.13, 0.2]), walk: pose([-0.1, 0.33, -0.31], [0.09, 0.15, 0.12]) },
  { c: fur, sit: pose([0.19, 0.13, 0], [0.12, 0.13, 0.2]), walk: pose([0.1, 0.33, -0.31], [0.09, 0.15, 0.12]) },
  { c: stripe, sit: pose([0, 0.47, -0.21], [0.17, 0.03, 0.09]), walk: pose([0, 0.535, -0.02], [0.12, 0.035, 0.035]) },
  { c: stripe, sit: pose([0, 0.34, -0.3], [0.17, 0.03, 0.06]), walk: pose([0, 0.52, -0.2], [0.12, 0.035, 0.035]) },
];

const tailSit = Array.from({ length: 9 }, (_, i): V3 => {
  const a = i * 0.28;
  return [Math.sin(a) * 0.3, 0.1 + i * 0.012 + Math.max(0, i - 4) * 0.045, -0.32 - Math.sin(a * 0.9) * 0.14];
});
const tailWalk = Array.from({ length: 9 }, (_, i): V3 => [0, 0.42 + (i / 8) ** 1.4 * 0.36, -0.43 - Math.sin((i / 8) * 2.4) * 0.17]);

const mix = (o: Object3D, a: V3, b: V3, t: number) =>
  o.position.set(MathUtils.lerp(a[0], b[0], t), MathUtils.lerp(a[1], b[1], t), MathUtils.lerp(a[2], b[2], t));

/** Bir bacak: kalça ya da omuzdan sallanır. */
function Leg({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0.3, z]}>
      <Tube at={[0, -0.28, 0]} r={0.055} h={0.3} c={fur} />
      <Ball at={[0, -0.26, 0.03]} r={[0.07, 0.045, 0.09]} c={cream} />
    </group>
  );
}

export function Cat() {
  const root = useRef<ThreeGroup>(null);
  const body = useRef<ThreeGroup>(null);
  const front = useRef<ThreeGroup>(null);
  const hind = useRef<ThreeGroup>(null);
  const head = useRef<ThreeGroup>(null);
  const eyes = useRef<ThreeGroup>(null);
  const tail = useRef<ThreeGroup>(null);

  useFrame(({ clock }) => {
    const cat = root.current;
    if (!cat || !body.current || !front.current || !hind.current || !head.current || !eyes.current || !tail.current) return;
    const time = reducedMotion() ? 0 : clock.elapsedTime;

    // Oturur, kalkıp döner, yürür, yeniden oturur.
    let rest = time % total;
    let leg = legs[0];
    for (leg of legs) {
      const span = SIT + leg.walk + RISE * 2;
      if (rest < span) break;
      rest -= span;
    }
    const u = Math.max(0, rest - SIT);
    const end = leg.walk + RISE * 2;
    const up = MathUtils.smoothstep(u, 0, RISE) * (1 - MathUtils.smoothstep(u, end - RISE, end));
    const way = MathUtils.clamp((u - RISE * 0.7) / (end - RISE * 1.4), 0, 1);
    const along = way * way * (3 - 2 * way) * 0.4 + way * 0.6;

    cat.position.set(MathUtils.lerp(leg.ax, leg.bx, along), -0.25, MathUtils.lerp(leg.az, leg.bz, along));
    const turn = MathUtils.euclideanModulo(leg.heading - 0.25 + Math.PI, Math.PI * 2) - Math.PI;
    cat.rotation.y = 0.25 + turn * up;
    cat.scale.setScalar(outside() * SIZE);

    body.current.children.forEach((part, i) => {
      const { sit, walk } = parts[i];
      mix(part, sit.at, walk.at, up);
      part.scale.set(MathUtils.lerp(sit.size[0], walk.size[0], up), MathUtils.lerp(sit.size[1], walk.size[1], up), MathUtils.lerp(sit.size[2], walk.size[2], up));
    });
    body.current.scale.y = 1 + Math.sin(time * 2.2) * 0.01;

    // Adımlar gidilen yola bağlı, ayaklar kaymaz. Çapraz bacaklar birlikte gider.
    const step = Math.sin(along * leg.length * 9) * 0.42 * up * MathUtils.smoothstep(way, 0, 0.06) * (1 - MathUtils.smoothstep(way, 0.94, 1));
    front.current.children.forEach((l, i) => { l.rotation.x = i ? -step : step; });
    hind.current.children.forEach((l, i) => { l.rotation.x = i ? step : -step; });
    front.current.position.z = up * 0.03;
    hind.current.scale.setScalar(Math.max(0.001, up));

    mix(head.current, [0, 0.72, 0.06], [0, 0.62, 0.36], up);
    head.current.rotation.y = Math.sin(time * 0.6) * 0.4 * (1 - up * 0.8);
    head.current.rotation.z = Math.sin(time * 0.43) * 0.1 * (1 - up);
    eyes.current.scale.y = time % 3.7 > 3.58 ? 0.1 : 1;

    tail.current.children.forEach((bead, i) => {
      mix(bead, tailSit[i], tailWalk[i], up);
      bead.position.x += Math.sin(time * 1.8 - i * 0.25) * 0.014 * i;
    });
  });

  return (
    <group ref={root}>
      <group ref={body}>
        {parts.map((part, i) => <Ball key={i} at={part.sit.at} r={part.sit.size} c={part.c} />)}
      </group>
      <group ref={front}>
        <Leg x={-0.09} z={0.17} />
        <Leg x={0.09} z={0.17} />
      </group>
      <group ref={hind}>
        <Leg x={-0.1} z={-0.32} />
        <Leg x={0.1} z={-0.32} />
      </group>
      <group ref={tail}>
        {tailSit.map((at, i) => <Ball key={i} at={at} r={0.06} c={i > 6 ? cream : i % 3 === 2 ? stripe : fur} />)}
      </group>
      <group ref={head}>
        <Ball at={[0, 0, 0]} r={[0.26, 0.225, 0.22]} c={fur} />
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.155, 0.15, 0]} rotation-z={-s * 0.28}>
            <Tube at={[0, 0, 0]} r={0.09} h={0.17} c={fur} shape="cone" />
            <Tube at={[0, 0.01, 0.035]} r={0.055} h={0.12} c="#ffb9a8" shape="cone" />
          </group>
        ))}
        {[-0.07, 0, 0.07].map((x) => <Ball key={x} at={[x, 0.19 - Math.abs(x) * 0.3, 0.09]} r={[0.018, 0.05, 0.05]} c={stripe} />)}
        <group ref={eyes} position={[0, 0.02, 0]}>
          {[-1, 1].map((s) => (
            <group key={s}>
              <Ball at={[s * 0.1, 0, 0.185]} r={[0.038, 0.048, 0.025]} c="#3b3340" />
              <Ball at={[s * 0.1 + 0.012, 0.018, 0.207]} r={0.012} c="#ffffff" glow={0.6} />
            </group>
          ))}
        </group>
        {[-1, 1].map((s) => <Ball key={s} at={[s * 0.045, -0.075, 0.185]} r={[0.062, 0.048, 0.045]} c={cream} />)}
        <Ball at={[0, -0.04, 0.225]} r={[0.026, 0.019, 0.018]} c="#f07f86" />
      </group>
    </group>
  );
}
