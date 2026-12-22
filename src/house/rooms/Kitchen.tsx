import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { Ball, Box, Group, Legs, Plant, Tube } from "../primitives";

function Steam() {
  const ref = useRef<ThreeGroup>(null);
  useFrame(({ clock }) => {
    ref.current?.children.forEach((puff, i) => {
      const t = (clock.elapsedTime * 0.35 + i / 3) % 1;
      puff.position.set(Math.sin(t * 5 + i) * 0.06, t * 0.7, 0);
      puff.scale.setScalar(0.09 * Math.sin(t * Math.PI) + 0.001);
    });
  });
  return (
    <group ref={ref} position={[0.62, 1.32, -1.75]}>
      {[0, 1, 2].map((i) => <Ball key={i} at={[0, 0, 0]} r={0.05} c="#ffffff" />)}
    </group>
  );
}

const jars = ["#ef6f53", "#ffd166", "#f6f1e4", "#3aa6a0", "#8a5432", "#c94f7c"];

export function Kitchen() {
  return (
    <>
      <Group at={[-1.95, 0, -1.7]}>
        <Box at={[0, 0, 0]} size={[0.85, 2.05, 0.8]} c="#ef6f53" />
        <Box at={[0, 1.28, 0.41]} size={[0.8, 0.03, 0.02]} c="#a83f28" />
        <Box at={[0.3, 1.42, 0.43]} size={[0.05, 0.4, 0.05]} c="#f6f1e4" />
        <Box at={[0.3, 0.75, 0.43]} size={[0.05, 0.4, 0.05]} c="#f6f1e4" />
        <Box at={[-0.12, 1.55, 0.41]} size={[0.2, 0.24, 0.02]} rot={[0, 0, 0.08]} c="#ffd166" />
      </Group>

      <Box at={[0.45, 0, -1.75]} size={[3.7, 0.85, 0.7]} c="#f6f1e4" />
      <Box at={[0.45, 0.85, -1.73]} size={[3.8, 0.08, 0.78]} c="#7a4a2c" />
      {[-0.95, -0.25, 1.35, 2.0].map((x) => (
        <Group key={x} at={[x, 0, -1.39]}>
          <Box at={[0, 0.1, 0]} size={[0.6, 0.66, 0.03]} c="#dcd4bd" />
          <Box at={[0, 0.66, 0.03]} size={[0.24, 0.035, 0.03]} c="#7a4a2c" />
        </Group>
      ))}

      <Box at={[0.55, 0.04, -1.39]} size={[0.8, 0.8, 0.04]} c="#2f3a3d" />
      <Box at={[0.55, 0.2, -1.36]} size={[0.58, 0.36, 0.03]} c="#ff9a4a" glow={0.6} />
      <Box at={[0.55, 0.93, -1.73]} size={[0.78, 0.02, 0.62]} c="#2f3a3d" />
      <Tube at={[0.62, 0.95, -1.75]} r={0.2} h={0.24} c="#3566d6" />
      <Tube at={[0.62, 1.19, -1.75]} r={0.21} h={0.03} c="#2649a8" />
      <Steam />
      <Box at={[0.55, 2.0, -1.85]} size={[0.9, 0.22, 0.6]} c="#2f3a3d" />
      <Box at={[0.55, 2.2, -1.95]} size={[0.4, 0.9, 0.35]} c="#2f3a3d" />

      <Box at={[-0.7, 1.72, -2.0]} size={[1.35, 0.06, 0.32]} c="#7a4a2c" />
      {jars.map((c, i) => (
        <Group key={c} at={[-1.25 + i * 0.22, 1.78, -1.98]}>
          <Tube at={[0, 0, 0]} r={0.08} h={0.22} c={c} />
          <Tube at={[0, 0.22, 0]} r={0.07} h={0.05} c="#5b3420" />
        </Group>
      ))}
      <Box at={[1.75, 1.72, -2.0]} size={[1.2, 0.06, 0.32]} c="#7a4a2c" />
      {[1.35, 1.6, 1.85].map((x) => <Tube key={x} at={[x, 1.78, -1.98]} r={0.09} h={0.12} c="#3aa6a0" />)}
      <Plant at={[2.12, 1.78, -1.98]} s={0.42} />
      <Box at={[1.75, 0.93, -1.7]} size={[0.6, 0.03, 0.4]} c="#a9bcc0" />
      <Tube at={[1.75, 0.93, -1.98]} r={0.03} h={0.36} c="#a9bcc0" />
      <Box at={[1.75, 1.26, -1.88]} size={[0.05, 0.05, 0.24]} c="#a9bcc0" />

      <Group at={[0.3, 0, 0.55]}>
        <Box at={[0, 0, 0]} size={[1.9, 0.82, 0.7]} c="#3aa6a0" />
        <Box at={[0, 0.82, 0]} size={[2.1, 0.08, 0.9]} c="#f6f1e4" />
        <Box at={[-0.45, 0.9, 0]} size={[0.6, 0.04, 0.38]} rot={[0, 0.15, 0]} c="#b97a45" />
        <Ball at={[-0.55, 1.0, 0]} r={0.09} c="#e0452e" />
        <Ball at={[-0.35, 0.99, 0.06]} r={0.08} c="#e0452e" />
        <Tube at={[0.5, 0.9, 0]} r={0.22} h={0.1} c="#ffd166" />
        <Ball at={[0.44, 1.05, 0.03]} r={0.1} c="#8bbf4d" />
        <Ball at={[0.6, 1.05, -0.04]} r={0.1} c="#ff9a4a" />
      </Group>
      {[-0.35, 0.95].map((x) => (
        <Group key={x} at={[x, 0, 1.4]}>
          <Legs w={0.34} d={0.34} h={0.58} c="#5b3420" t={0.05} />
          <Tube at={[0, 0.58, 0]} r={0.23} h={0.08} c="#ef6f53" />
        </Group>
      ))}
      <Box at={[-1.7, 0, 0.7]} size={[0.9, 0.03, 1.4]} c="#ffd166" />
    </>
  );
}
