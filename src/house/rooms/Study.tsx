import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { Box, Books, Group, Legs, Plant, SideWindow, Tube } from "../primitives";

const code = [
  [0, 0.34, "#c94f7c"], [1, 0.5, "#8bd3ff"], [1, 0.38, "#ffd166"], [2, 0.46, "#f6f1e4"], [2, 0.26, "#8bbf4d"], [1, 0.3, "#8bd3ff"], [0, 0.2, "#c94f7c"],
] as const;

/** Ekrana satır satır yazılan kod. */
function CodeScreen() {
  const ref = useRef<ThreeGroup>(null);
  useFrame(({ clock }) => {
    const typed = (clock.elapsedTime * 2.2) % (code.length + 4);
    ref.current?.children.forEach((line, i) => {
      line.scale.x = Math.max(0.001, Math.min(1, typed - i));
    });
  });
  return (
    <group ref={ref}>
      {code.map(([indent, width, color], i) => (
        <group key={i} position={[-0.46 + indent * 0.09, 0.5 - i * 0.068, 0.045]}>
          <Box at={[width / 2, 0, 0]} size={[width, 0.03, 0.01]} c={color} glow={0.9} shadow={false} />
        </group>
      ))}
    </group>
  );
}

export function Study() {
  return (
    <>
      <SideWindow z={0.3} w={1.5} />
      <Box at={[0.3, 0, 0.2]} size={[2.9, 0.03, 2]} c="#f6f1e4" />
      <Box at={[0.3, 0.01, 0.2]} size={[2.6, 0.03, 1.7]} c="#ffd166" />

      <Group at={[0.3, 0, -1.55]}>
        <Legs w={2.7} d={0.8} h={0.76} c="#5b3420" t={0.09} />
        <Box at={[0, 0.76, 0]} size={[2.9, 0.08, 0.95]} c="#8a5432" />
        <Box at={[1.05, 0.2, 0]} size={[0.6, 0.56, 0.75]} c="#f6f1e4" />
        <Box at={[1.05, 0.46, 0.38]} size={[0.24, 0.04, 0.03]} c="#5b3420" />

        <Group at={[-0.25, 1.0, -0.2]}>
          <Tube at={[0, -0.16, -0.03]} r={0.2} h={0.03} c="#1c2436" />
          <Box at={[0, -0.14, -0.04]} size={[0.07, 0.2, 0.05]} c="#1c2436" />
          <Box at={[0, 0, 0]} size={[1.15, 0.68, 0.06]} c="#1c2436" />
          <CodeScreen />
        </Group>
        <Group at={[0.78, 0.98, -0.12]} turn={-0.35}>
          <Box at={[0, -0.14, -0.04]} size={[0.06, 0.2, 0.05]} c="#1c2436" />
          <Box at={[0, 0, 0]} size={[0.44, 0.78, 0.06]} c="#1c2436" />
          <Box at={[0, 0.05, 0.02]} size={[0.36, 0.3, 0.04]} c="#ef6f53" glow={0.4} />
          <Box at={[0, 0.4, 0.02]} size={[0.36, 0.3, 0.04]} c="#f6f1e4" glow={0.35} />
        </Group>
        <Box at={[-0.25, 0.84, 0.22]} size={[0.72, 0.03, 0.22]} c="#f6f1e4" />
        <Box at={[0.3, 0.84, 0.24]} size={[0.1, 0.03, 0.15]} c="#f6f1e4" />
        <Tube at={[-1.05, 0.84, 0.15]} r={0.07} h={0.14} c="#ef6f53" />
        <Tube at={[-1.2, 0.84, -0.25]} r={0.1} h={0.03} c="#ffd166" />
        <Tube at={[-1.2, 0.87, -0.25]} r={0.02} h={0.4} c="#ffd166" />
        <Tube at={[-1.2, 1.2, -0.25]} r={0.16} h={0.18} c="#fff0c2" glow={0.7} shape="cone" />
      </Group>

      <Group at={[0.05, 0, -0.45]} turn={Math.PI + 0.45}>
        <Tube at={[0, 0, 0]} r={0.28} h={0.05} c="#1c2436" />
        <Tube at={[0, 0.05, 0]} r={0.04} h={0.4} c="#1c2436" />
        <Box at={[0, 0.45, 0]} size={[0.62, 0.12, 0.58]} c="#ef6f53" />
        <Box at={[0, 0.6, -0.28]} size={[0.58, 0.68, 0.1]} rot={[-0.1, 0, 0]} c="#ef6f53" />
      </Group>

      <Box at={[1.35, 2.05, -2.0]} size={[1.5, 0.06, 0.32]} c="#f6f1e4" />
      <Books at={[0.7, 2.11, -1.99]} width={0.95} seed={3} />
      <Plant at={[1.92, 2.11, -1.99]} s={0.4} pot="#ffd166" />

      <Box at={[-0.75, 1.72, -2.12]} size={[1.5, 0.95, 0.06]} c="#b97a45" />
      {[
        [-1.2, 2.25, "#ffd166"], [-0.85, 2.3, "#f6f1e4"], [-0.4, 2.22, "#ff9fb0"], [-1.1, 1.85, "#8bd3ff"], [-0.62, 1.85, "#ffd166"], [-0.25, 1.88, "#b8e08a"],
      ].map(([x, y, c], i) => (
        <Box key={i} at={[x as number, y as number, -2.08]} size={[0.24, 0.24, 0.02]} rot={[0, 0, i % 2 ? 0.08 : -0.06]} c={c as string} shadow={false} />
      ))}
      <Plant at={[-1.95, 0, -1.55]} s={1.3} pot="#ef6f53" />
      <Group at={[1.75, 0, 0.9]}>
        <Box at={[0, 0, 0]} size={[0.55, 0.45, 0.5]} c="#ef6f53" />
        <Box at={[0.02, 0.45, 0]} size={[0.4, 0.07, 0.3]} rot={[0, 0.3, 0]} c="#f6f1e4" />
        <Box at={[0, 0.52, 0]} size={[0.36, 0.06, 0.28]} rot={[0, -0.2, 0]} c="#3aa6a0" />
      </Group>
    </>
  );
}
