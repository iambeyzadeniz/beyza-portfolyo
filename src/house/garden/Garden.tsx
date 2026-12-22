import { Ball, Group, Tube, type V3 } from "../primitives";
import { Butterflies } from "./Butterflies";
import { Birds } from "./Birds";
import { Cat } from "./Cat";
import { Flowers } from "./Flowers";
import { FrontYard } from "./FrontYard";
import { Pond } from "./Pond";
import { Sakura } from "./Sakura";

const GROUND = -0.25;
const RADIUS = 9.6;
const CENTER_Z = 0.6;

function RoundTree({ at, s = 1, colors = ["#6dbb74", "#86cc86", "#5dab68"] }: { at: V3; s?: number; colors?: string[] }) {
  return (
    <group position={at} scale={s}>
      <Tube at={[0, 0, 0]} r={0.17} h={1.7} c="#8a5f45" />
      <Ball at={[0, 2.3, 0]} r={[1.05, 1.1, 1.05]} c={colors[0]} />
      <Ball at={[0.65, 1.85, 0.4]} r={0.6} c={colors[1]} />
      <Ball at={[-0.65, 1.95, 0.25]} r={0.62} c={colors[2]} />
      <Ball at={[0.1, 3.05, 0.2]} r={0.6} c={colors[1]} />
    </group>
  );
}

function Pine({ at, s = 1 }: { at: V3; s?: number }) {
  return (
    <group position={at} scale={s}>
      <Tube at={[0, 0, 0]} r={0.14} h={0.7} c="#8a5f45" />
      <Tube at={[0, 0.5, 0]} r={0.95} h={1.4} c="#4f9d7c" shape="cone" />
      <Tube at={[0, 1.2, 0]} r={0.76} h={1.25} c="#5dac89" shape="cone" />
      <Tube at={[0, 1.85, 0]} r={0.55} h={1.15} c="#6fbc98" shape="cone" />
    </group>
  );
}

export function Garden() {
  return (
    <>
      <Tube at={[0, GROUND - 0.5, CENTER_Z]} r={RADIUS} h={0.5} c="#a5d69a" shape="disc" />
      <Tube at={[0, GROUND - 0.92, CENTER_Z]} r={RADIUS - 0.3} h={0.43} c="#d9b48f" shape="disc" />

      <Group at={[7, GROUND, 2]}>
        <Pond />
        <Birds />
      </Group>

      <RoundTree at={[-6.9, GROUND, -0.6]} s={1.15} />
      <Pine at={[-5.6, GROUND, -4.4]} s={1.5} />
      <Pine at={[-8.4, GROUND, -2]} s={1.05} />
      <Sakura at={[7.4, GROUND, -1.8]} s={1.05} turn={0.5} />

      <Ball at={[-5.8, GROUND + 0.2, 1.3]} r={[0.55, 0.45, 0.5]} c="#86cc86" />
      <Ball at={[-6.2, GROUND + 0.15, 1.8]} r={[0.4, 0.33, 0.4]} c="#6dbb74" />
      <Ball at={[-6.75, GROUND + 0.12, 1.15]} r={[0.34, 0.3, 0.34]} c="#93d494" />
      <Ball at={[8.6, GROUND + 0.15, -0.3]} r={[0.5, 0.42, 0.5]} c="#86cc86" />
      <Group at={[-7.2, GROUND, 2.6]}>
        <Tube at={[0, 0, 0]} r={0.06} h={2.4} c="#5a6478" />
        <Ball at={[0, 2.55, 0]} r={0.24} c="#ffe9b0" glow={0.8} />
      </Group>

      <Group at={[0, GROUND, 0]}>
        <Flowers />
        <FrontYard />
      </Group>

      <Butterflies />
      <Cat />
    </>
  );
}
