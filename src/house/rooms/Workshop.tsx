import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group as ThreeGroup } from "three";
import { roomColors } from "../../theme";
import { Ball, Box, Group, Legs, SideWindow, Tube } from "../primitives";

/** Tezgâhın üstünde evin kendi maketi döner. */
function HouseModel() {
  const ref = useRef<ThreeGroup>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.35;
  });
  return (
    <group ref={ref}>
      <Tube at={[0, 0, 0]} r={0.5} h={0.05} c="#57a85b" />
      {roomColors.map((room, i) => (
        <Box key={i} at={[i % 2 ? 0.17 : -0.17, 0.05 + Math.floor(i / 2) * 0.23, 0]} size={[0.33, 0.22, 0.32]} c={room.wall} />
      ))}
      <Box at={[-0.17, 0.77, 0]} size={[0.4, 0.05, 0.4]} rot={[0, 0, 0.18]} c="#f6f1e4" />
    </group>
  );
}

export function Workshop() {
  return (
    <>
      <SideWindow z={0.2} w={1.4} y={1.25} h={1.05} />
      <Group at={[0.2, 0, -1.6]}>
        <Legs w={3} d={0.75} h={0.8} c="#5b3420" t={0.13} />
        <Box at={[0, 0.25, 0]} size={[2.9, 0.06, 0.7]} c="#8a5432" />
        <Box at={[0, 0.8, 0]} size={[3.3, 0.12, 0.9]} c="#b97a45" />
        <Box at={[-0.9, 0.31, 0]} size={[0.6, 0.35, 0.5]} c="#ef6f53" />
        <Box at={[0, 0.31, 0]} size={[0.7, 0.28, 0.5]} c="#ffd166" />
        <Box at={[0.95, 0.31, 0]} size={[0.5, 0.4, 0.5]} c="#3566d6" />
        <Group at={[-1.1, 0.92, 0]}>
          <Box at={[0, 0, 0]} size={[0.62, 0.06, 0.5]} c="#2b2430" />
          {[-0.28, 0.28].map((x) => <Box key={x} at={[x, 0, -0.15]} size={[0.05, 0.62, 0.05]} c="#2b2430" />)}
          <Box at={[0, 0.58, -0.15]} size={[0.62, 0.06, 0.06]} c="#2b2430" />
          <Box at={[0.05, 0.4, -0.1]} size={[0.14, 0.18, 0.12]} c="#ef6f53" />
          <Box at={[0.02, 0.06, 0]} size={[0.2, 0.2, 0.2]} c="#ffd166" />
        </Group>
        <Box at={[0.35, 0.92, 0.1]} size={[0.8, 0.02, 0.5]} rot={[0, 0.12, 0]} c="#3566d6" />
        <Box at={[0.35, 0.94, 0.05]} size={[0.5, 0.01, 0.03]} rot={[0, 0.12, 0]} c="#dce8ff" shadow={false} />
        <Box at={[0.33, 0.94, 0.17]} size={[0.36, 0.01, 0.03]} rot={[0, 0.12, 0]} c="#dce8ff" shadow={false} />
        <Tube at={[1.2, 0.92, -0.1]} r={0.1} h={0.2} c="#f6f1e4" />
        {[-0.05, 0.02, 0.07].map((x, i) => <Tube key={x} at={[1.2 + x, 1.0, -0.1]} r={0.015} h={0.32} rot={[0, 0, -x * 3]} c={["#ef6f53", "#ffd166", "#3566d6"][i]} />)}
      </Group>

      <Box at={[0.35, 1.55, -2.12]} size={[2.5, 1.1, 0.05]} c="#f0dcb4" />
      <Group at={[-0.55, 1.75, -2.05]}>
        <Box at={[0, 0, 0]} size={[0.08, 0.6, 0.05]} c="#8a5432" />
        <Box at={[0, 0.55, 0]} size={[0.34, 0.15, 0.09]} c="#4d5a61" />
      </Group>
      <Group at={[0.05, 1.75, -2.05]}>
        <Box at={[0, 0.42, 0]} size={[0.1, 0.28, 0.06]} c="#ef6f53" />
        <Box at={[0, 0, 0]} size={[0.04, 0.42, 0.04]} c="#4d5a61" />
      </Group>
      <Group at={[0.6, 1.78, -2.05]}>
        <Box at={[0, 0, 0]} size={[0.09, 0.55, 0.04]} c="#4d5a61" />
        <Tube at={[0, 0.52, 0]} r={0.12} h={0.05} rot={[Math.PI / 2, 0, 0]} c="#4d5a61" />
      </Group>
      <Box at={[1.15, 1.8, -2.05]} size={[0.5, 0.22, 0.03]} rot={[0, 0, 0.5]} c="#a9bcc0" />
      <Box at={[1.4, 2.05, -2.05]} size={[0.2, 0.25, 0.06]} rot={[0, 0, 0.5]} c="#8a5432" />

      <Group at={[0.55, 0, 0.5]}>
        <Legs w={1.05} d={1.05} h={0.62} c="#5b3420" t={0.09} />
        <Box at={[0, 0.62, 0]} size={[1.25, 0.08, 1.25]} c="#8a5432" />
        <Group at={[0, 0.7, 0]}><HouseModel /></Group>
      </Group>
      <Group at={[-1.65, 0, -0.6]}>
        <Box at={[0, 0, 0]} size={[0.75, 0.6, 0.75]} c="#b97a45" />
        <Box at={[0, 0.27, 0]} size={[0.78, 0.07, 0.78]} c="#8a5432" />
        <Box at={[0.02, 0.6, 0]} size={[0.5, 0.42, 0.5]} rot={[0, 0.35, 0]} c="#ffd166" />
      </Group>
      <Group at={[-0.95, 0, 1.2]}>
        <Legs w={0.38} d={0.38} h={0.5} c="#5b3420" t={0.05} />
        <Tube at={[0, 0.5, 0]} r={0.25} h={0.08} c="#ef6f53" />
      </Group>
      <Tube at={[1.95, 0, -0.55]} r={0.17} h={0.3} c="#ef6f53" />
      <Tube at={[2.15, 0, -0.15]} r={0.17} h={0.3} c="#f6f1e4" />
      <Ball at={[2.15, 0.3, -0.15]} r={[0.15, 0.03, 0.15]} c="#c94f7c" />
    </>
  );
}
