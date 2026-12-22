import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { CircleGeometry, DoubleSide, MeshStandardMaterial, type Group as ThreeGroup } from "three";
import { reducedMotion } from "../../motion";
import { Ball, type V3 } from "../primitives";
import { outside } from "./presence";

const wing = new CircleGeometry(1, 20);
const wingMaterial = (color: string) => new MeshStandardMaterial({ color, side: DoubleSide, roughness: 0.8, emissive: color, emissiveIntensity: 0.25 });

// home: çevresinde dolaştığı nokta, range: ne kadar açıldığı.
const flock: { home: V3; range: V3; color: string; speed: number }[] = [
  { home: [-6.7, 1.5, 3.4], range: [1.1, 0.6, 1.2], color: "#f59a7b", speed: 0.5 },
  { home: [-7, 2.6, 1.2], range: [1, 0.7, 1.3], color: "#ffd166", speed: 0.42 },
  { home: [6.9, 1.9, 5], range: [1.1, 0.7, 1.1], color: "#c08fd0", speed: 0.47 },
  { home: [6.8, 4.2, 1], range: [1.1, 0.7, 1.4], color: "#ffd166", speed: 0.38 },
];

function Butterfly({ home, range, color, speed, phase }: (typeof flock)[number] & { phase: number }) {
  const body = useRef<ThreeGroup>(null);
  const left = useRef<ThreeGroup>(null);
  const right = useRef<ThreeGroup>(null);
  const material = useRef(wingMaterial(color)).current;

  useFrame(({ clock }) => {
    if (!body.current || !left.current || !right.current) return;
    const time = reducedMotion() ? phase : clock.elapsedTime + phase * 3;
    const t = time * speed;
    const x = Math.sin(t) * range[0];
    const z = Math.sin(t * 1.7 + phase) * range[2];
    const y = Math.sin(t * 2.3 + phase) * range[1] + Math.sin(time * 5) * 0.06;
    body.current.position.set(home[0] + x, home[1] + y, home[2] + z);
    body.current.rotation.y = Math.atan2(Math.cos(t) * range[0], Math.cos(t * 1.7 + phase) * 1.7 * range[2]);
    body.current.scale.setScalar(outside() * 0.9);
    const flap = 0.1 + (Math.sin(time * 11) * 0.5 + 0.5) * 0.85;
    left.current.rotation.z = -flap;
    right.current.rotation.z = flap;
  });

  const wings = (side: number) => (
    <>
      <mesh geometry={wing} material={material} position={[side * 0.17, 0, 0.07]} rotation={[-Math.PI / 2, 0, side * 0.5]} scale={[0.18, 0.13, 1]} />
      <mesh geometry={wing} material={material} position={[side * 0.13, 0, -0.1]} rotation={[-Math.PI / 2, 0, -side * 0.5]} scale={[0.13, 0.1, 1]} />
    </>
  );
  return (
    <group ref={body}>
      <Ball at={[0, 0, 0]} r={[0.03, 0.03, 0.15]} c="#5a4a55" />
      <group ref={left}>{wings(-1)}</group>
      <group ref={right}>{wings(1)}</group>
    </group>
  );
}

export function Butterflies() {
  return <>{flock.map((b, i) => <Butterfly key={i} {...b} phase={i * 1.7} />)}</>;
}
