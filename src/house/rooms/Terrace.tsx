import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { Ball, Box, Group, Plant, Tube, type V3 } from "../primitives";
import { StringLights } from "../StringLights";

function Telescope() {
  const ref = useRef<ThreeGroup>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = 0.5 + Math.sin(clock.elapsedTime * 0.4) * 0.5;
  });
  return (
    <>
      {[0, 2.1, 4.2].map((a) => (
        <group key={a} rotation-y={a}><Tube at={[0.17, 0, 0]} r={0.025} h={0.95} rot={[0, 0, 0.36]} c="#5b3420" /></group>
      ))}
      <group ref={ref} position={[0, 0.98, 0]}>
        <Tube at={[0, -0.45, 0]} r={0.1} h={0.9} rot={[0.95, 0, 0]} c="#f6f1e4" />
        <Tube at={[0, 0.2, 0.36]} r={0.13} h={0.12} rot={[0.95, 0, 0]} c="#ef6f53" />
      </group>
    </>
  );
}

const bulbs = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8;
  return { x: -2.2 + t * 4.5, y: 2.35 - Math.sin(t * Math.PI) * 0.42 };
});

const lights = bulbs.map(({ x, y }): V3 => [x, y - 0.08, -1.95]);

export function Terrace() {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => <Box key={i} at={[-2.12 + i * 0.62, 0, 0.05]} size={[0.03, 0.012, 4.2]} c="#8a5f3a" shadow={false} />)}

      {[-2.2, 2.3].map((x) => <Tube key={x} at={[x, 0, -1.95]} r={0.045} h={2.45} c="#5b3420" />)}
      {bulbs.map(({ x, y }, i) => (
        <group key={i}>
          {i < 8 && (
            <Box
              at={[(x + bulbs[i + 1].x) / 2, (y + bulbs[i + 1].y) / 2, -1.95]}
              size={[Math.hypot(bulbs[i + 1].x - x, bulbs[i + 1].y - y), 0.02, 0.02]}
              rot={[0, 0, Math.atan2(bulbs[i + 1].y - y, bulbs[i + 1].x - x)]}
              c="#1c2436"
            />
          )}
        </group>
      ))}

      <StringLights points={lights} />

      <Group at={[-1.35, 0, -0.9]}><Telescope /></Group>

      <Group at={[0.35, 0, -0.6]} turn={0.35}>
        <Box at={[0, 0.24, 0.3]} size={[0.8, 0.1, 1.2]} c="#f6f1e4" />
        <Box at={[0, 0.48, -0.55]} size={[0.8, 0.1, 0.9]} rot={[0.85, 0, 0]} c="#f6f1e4" />
        <Box at={[0, 0.34, 0.3]} size={[0.62, 0.06, 1.1]} c="#ef6f53" />
        {[-0.34, 0.34].map((x) => <Box key={x} at={[x, 0, 0.75]} size={[0.07, 0.26, 0.07]} c="#5b3420" />)}
        {[-0.34, 0.34].map((x) => <Box key={x} at={[x, 0, -0.25]} size={[0.07, 0.26, 0.07]} c="#5b3420" />)}
      </Group>
      <Group at={[1.35, 0, -0.35]}>
        <Tube at={[0, 0, 0]} r={0.05} h={0.4} c="#5b3420" />
        <Tube at={[0, 0.4, 0]} r={0.27} h={0.05} c="#ffd166" />
        <Tube at={[0, 0.45, 0]} r={0.06} h={0.18} c="#ef6f53" />
      </Group>

      <Group at={[-0.6, 0, 1.15]} turn={0.35}>
        <Box at={[0, 0, 0]} size={[0.09, 0.85, 0.09]} c="#5b3420" />
        <Box at={[0, 0.85, 0]} size={[0.42, 0.36, 0.62]} c="#ffd166" />
        <Box at={[0, 0.93, 0.32]} size={[0.3, 0.2, 0.02]} c="#c9962b" />
        <Box at={[0.24, 0.95, -0.1]} size={[0.03, 0.34, 0.05]} c="#e0452e" />
        <Box at={[0.24, 1.2, 0]} size={[0.03, 0.12, 0.2]} c="#e0452e" />
        <Box at={[0.02, 1.0, 0.36]} size={[0.24, 0.03, 0.22]} c="#ffffff" />
      </Group>

      <Box at={[1.5, 0, -1.8]} size={[1.5, 0.42, 0.45]} c="#8a5432" />
      {[0.95, 1.3, 1.7, 2.05].map((x, i) => (
        <Group key={x} at={[x, 0.42, -1.8]}>
          <Tube at={[0, 0, 0]} r={0.02} h={0.3 + (i % 2) * 0.12} c="#3f8f4f" />
          <Ball at={[0, 0.36 + (i % 2) * 0.12, 0]} r={0.12} c={["#fdf3ea", "#f8d3d3", "#fdf3ea", "#f8d3d3"][i]} />
        </Group>
      ))}
      <Plant at={[1.95, 0, 0.95]} s={1.35} pot="#ef6f53" />
      <Plant at={[-2.0, 0, 0.75]} s={1.1} />
    </>
  );
}
