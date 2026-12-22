import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { Ball, Books, Box, Frame, Group, Legs, Plant, Tube } from "../primitives";

function Globe() {
  const ref = useRef<ThreeGroup>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.5;
  });
  return (
    <>
      <Tube at={[0, 0, 0]} r={0.14} h={0.05} c="#5b3420" />
      <Tube at={[0, 0.05, 0]} r={0.025} h={0.15} c="#ffd166" />
      <group ref={ref} position={[0, 0.4, 0]}>
        <Ball at={[0, 0, 0]} r={0.24} c="#4aa3df" />
        <Ball at={[0.1, 0.07, 0.13]} r={[0.12, 0.12, 0.1]} c="#8bbf4d" />
        <Ball at={[-0.13, -0.03, -0.09]} r={[0.11, 0.15, 0.1]} c="#8bbf4d" />
      </group>
    </>
  );
}

function Bookcase({ x, seed }: { x: number; seed: number }) {
  return (
    <Group at={[x, 0, -1.95]}>
      <Box at={[0, 0, -0.17]} size={[1.42, 2.6, 0.04]} c="#5b3420" />
      {[-0.7, 0.7].map((sx) => <Box key={sx} at={[sx, 0, 0]} size={[0.07, 2.6, 0.4]} c="#7a4a2c" />)}
      {[0, 0.52, 1.04, 1.56, 2.08, 2.55].map((y, i) => (
        <Group key={y}>
          <Box at={[0, y, 0]} size={[1.42, 0.06, 0.4]} c="#7a4a2c" />
          {i < 5 && <Books at={[-0.64, y + 0.06, 0.02]} width={i === 2 ? 0.8 : 1.26} seed={seed + i} max={0.4} />}
        </Group>
      ))}
      <Ball at={[0.42, 1.24, 0.03]} r={0.13} c="#ffd166" />
    </Group>
  );
}

export function Library() {
  return (
    <>
      <Bookcase x={-1.6} seed={11} />
      <Bookcase x={-0.12} seed={29} />

      <Group at={[0.35, 0, -1.4]}>
        {[-0.2, 0.2].map((x) => <Box key={x} at={[x, 0, 0]} size={[0.06, 2.5, 0.06]} rot={[-0.16, 0, 0]} c="#ffd166" />)}
        {[0.35, 0.75, 1.15, 1.55, 1.95].map((y) => <Box key={y} at={[0, y, 0.2 - (y / 2.5) * 0.4]} size={[0.4, 0.05, 0.07]} c="#ffd166" />)}
      </Group>

      <Frame at={[1.62, 1.65, -2.13]} w={0.95} h={0.7} c="#fff8e6" border="#ffd166" />
      <Box at={[1.62, 2.1, -2.07]} size={[0.5, 0.05, 0.02]} c="#8a3f86" shadow={false} />
      <Box at={[1.62, 1.98, -2.07]} size={[0.62, 0.03, 0.02]} c="#b9a9b8" shadow={false} />
      <Box at={[1.62, 1.9, -2.07]} size={[0.56, 0.03, 0.02]} c="#b9a9b8" shadow={false} />
      <Tube at={[1.88, 1.74, -2.07]} r={0.07} h={0.02} rot={[Math.PI / 2, 0, 0]} c="#e0452e" />

      <Group at={[1.7, 0, -1.7]}>
        <Legs w={0.9} d={0.55} h={0.72} c="#5b3420" />
        <Box at={[0, 0.72, 0]} size={[1.0, 0.07, 0.65]} c="#7a4a2c" />
        <Group at={[-0.2, 0.79, 0]}><Globe /></Group>
        <Box at={[0.28, 0.79, 0]} size={[0.32, 0.06, 0.24]} rot={[0, 0.2, 0]} c="#ef6f53" />
        <Box at={[0.28, 0.85, 0]} size={[0.28, 0.06, 0.22]} rot={[0, -0.2, 0]} c="#3aa6a0" />
      </Group>

      <Tube at={[0.1, 0, 0.55]} r={1.35} h={0.03} c="#f0c9a0" shape="disc" />
      <Tube at={[0.1, 0.01, 0.55]} r={1.15} h={0.03} c="#c94f7c" shape="disc" />
      <Group at={[-0.35, 0, 0.35]} turn={0.55}>
        <Box at={[0, 0.14, 0]} size={[0.95, 0.32, 0.9]} c="#3f8f6a" />
        <Box at={[0, 0.4, -0.38]} size={[0.95, 0.95, 0.22]} rot={[-0.14, 0, 0]} c="#3f8f6a" />
        <Box at={[-0.45, 0.14, 0.02]} size={[0.16, 0.56, 0.86]} c="#34795a" />
        <Box at={[0.45, 0.14, 0.02]} size={[0.16, 0.56, 0.86]} c="#34795a" />
        <Box at={[0, 0.46, 0.05]} size={[0.7, 0.1, 0.7]} c="#53a87f" />
        <Box at={[0.02, 0.57, 0.12]} size={[0.36, 0.04, 0.26]} rot={[0, 0.3, 0]} c="#ffd166" />
      </Group>
      <Group at={[0.95, 0, 0.75]}>
        <Tube at={[0, 0, 0]} r={0.05} h={0.42} c="#5b3420" />
        <Tube at={[0, 0.42, 0]} r={0.3} h={0.05} c="#8a5432" />
        <Tube at={[0, 0.47, 0]} r={0.07} h={0.12} c="#f6f1e4" />
      </Group>
      <Group at={[-1.55, 0, -0.35]}>
        <Tube at={[0, 0, 0]} r={0.2} h={0.05} c="#2b2430" />
        <Tube at={[0, 0.05, 0]} r={0.025} h={1.55} c="#2b2430" />
        <Tube at={[0, 1.45, 0]} r={0.27} h={0.34} c="#fff0c2" glow={0.7} shape="cone" />
      </Group>
      <Group at={[-1.85, 0, 1.2]}>
        {["#3566d6", "#ffd166", "#ef6f53", "#f6f1e4", "#3aa6a0"].map((c, i) => (
          <Box key={c} at={[0, i * 0.09, 0]} size={[0.5, 0.09, 0.36]} rot={[0, (i % 3) * 0.25 - 0.2, 0]} c={c} />
        ))}
      </Group>
      <Plant at={[2.1, 0, 0.9]} s={1.1} pot="#ffd166" />
    </>
  );
}
