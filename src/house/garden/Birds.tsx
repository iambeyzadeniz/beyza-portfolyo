import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { reducedMotion } from "../../motion";
import { Ball, Tube, type V3 } from "../primitives";
import { outside } from "./presence";

type Mood = "drink" | "look" | "hop" | "fly";
type BirdSpec = { at: V3; turn: number; mood: Mood; color: string; belly: string };

// Konumlar göletin merkezine göredir.
const birds: BirdSpec[] = [
  { at: [-1.62, 0.16, 0.72], turn: 1.9, mood: "drink", color: "#7fb2ea", belly: "#fff4e4" },
  { at: [1.72, 0.2, -0.35], turn: -0.7, mood: "look", color: "#f5a26f", belly: "#fff1dc" },
  { at: [-0.7, 0, 2.25], turn: 0.9, mood: "hop", color: "#ffd166", belly: "#fffaf0" },
  { at: [0, 2.9, 0], turn: 0, mood: "fly", color: "#f28ea8", belly: "#fff1f3" },
];

function Bird({ at, turn, mood, color, belly, phase }: BirdSpec & { phase: number }) {
  const root = useRef<ThreeGroup>(null);
  const body = useRef<ThreeGroup>(null);
  const head = useRef<ThreeGroup>(null);
  const left = useRef<ThreeGroup>(null);
  const right = useRef<ThreeGroup>(null);

  useFrame(({ clock }) => {
    if (!root.current || !body.current || !head.current || !left.current || !right.current) return;
    const time = reducedMotion() ? 0 : clock.elapsedTime + phase * 2.3;
    root.current.scale.setScalar(outside() * 1.25);
    let flap = 0;
    let bow = 0;

    if (mood === "fly") {
      const a = time * 0.7;
      root.current.position.set(Math.cos(a) * 1.9, at[1] + Math.sin(time * 1.1) * 0.35, Math.sin(a) * 1.6);
      root.current.rotation.set(0, -a, 0.18);
      flap = 0.5 + Math.sin(time * 16) * 0.8;
    } else if (mood === "drink") {
      // Eğilip su içer, arada kanat çırpar.
      const t = time % 4;
      bow = t < 1.8 ? Math.sin((t / 1.8) * Math.PI) * 0.75 : 0;
      flap = t > 3.3 ? Math.abs(Math.sin(time * 18)) * 0.9 : 0;
    } else if (mood === "hop") {
      // Bir ileri bir geri seker, durunca yerden yem gagalar.
      const t = time % 6;
      const forward = t < 1 ? t : t < 3 ? 1 : t < 4 ? 4 - t : 0;
      const moving = t < 1 || (t >= 3 && t < 4);
      root.current.position.set(at[0] + Math.sin(turn) * forward * 0.5, at[1] + (moving ? Math.abs(Math.sin(t * Math.PI * 3)) * 0.12 : 0), at[2] + Math.cos(turn) * forward * 0.5);
      bow = moving ? 0 : Math.max(0, Math.sin(time * 7)) * 0.7;
    }
    body.current.rotation.x = bow;
    head.current.rotation.y = mood === "look" ? Math.round(Math.sin(time * 1.3) * 1.4) * 0.45 : 0;
    left.current.rotation.z = -flap;
    right.current.rotation.z = flap;
  });

  return (
    <group ref={root} position={at} rotation-y={turn}>
      {mood !== "fly" && [-1, 1].map((s) => <Tube key={s} at={[s * 0.045, 0, 0]} r={0.011} h={0.1} c="#d98d4f" />)}
      <group ref={body} position-y={0.17}>
        <Ball at={[0, 0, 0]} r={[0.12, 0.115, 0.16]} c={color} />
        <Ball at={[0, -0.025, 0.045]} r={[0.095, 0.095, 0.125]} c={belly} />
        <Ball at={[0, 0.02, -0.2]} r={[0.055, 0.02, 0.12]} c={color} />
        <group ref={left} position={[-0.1, 0.04, 0]}><Ball at={[-0.03, -0.02, -0.03]} r={[0.045, 0.065, 0.125]} c={color} /></group>
        <group ref={right} position={[0.1, 0.04, 0]}><Ball at={[0.03, -0.02, -0.03]} r={[0.045, 0.065, 0.125]} c={color} /></group>
        <group ref={head} position={[0, 0.14, 0.1]}>
          <Ball at={[0, 0, 0]} r={0.095} c={color} />
          <Tube at={[0, -0.05, 0.12]} r={0.028} h={0.08} rot={[Math.PI / 2, 0, 0]} c="#f2933f" shape="cone" />
          {[-1, 1].map((s) => <Ball key={s} at={[s * 0.055, 0.022, 0.07]} r={0.015} c="#3b3340" />)}
        </group>
      </group>
    </group>
  );
}

export function Birds() {
  return <>{birds.map((bird, i) => <Bird key={i} {...bird} phase={i} />)}</>;
}
