import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import { MathUtils, type Group as ThreeGroup, type PointLight } from "three";
import { roomColors } from "../theme";
import { Garden } from "./garden/Garden";
import { ROOM, roomColumn, roomLevel } from "./layout";
import { Box } from "./primitives";
import { Kitchen } from "./rooms/Kitchen";
import { Library } from "./rooms/Library";
import { Living } from "./rooms/Living";
import { Study } from "./rooms/Study";
import { Terrace } from "./rooms/Terrace";
import { Workshop } from "./rooms/Workshop";
import { reducedMotion } from "../motion";
import { scroll } from "./bridge";
import { openness } from "./scroll";

const interiors: ReactNode[] = [<Living />, <Kitchen />, <Study />, <Library />, <Workshop />, <Terrace />];

// Açılışta katlar yukarıdan sırayla yerine oturur.
const dropEase = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

function Room({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  const ref = useRef<ThreeGroup>(null);
  const light = useRef<PointLight>(null);
  const start = useRef<number | null>(null);
  const colors = roomColors[index];
  const column = roomColumn(index);
  const isTerrace = index === 5;
  const wallHeight = isTerrace ? 0.85 : ROOM.h;

  useFrame(({ clock }, dt) => {
    const room = ref.current;
    if (!room) return;
    start.current ??= clock.elapsedTime;
    const still = reducedMotion();
    const t = still ? 1 : MathUtils.clamp((clock.elapsedTime - start.current - 0.2 - index * 0.16) / 0.75, 0, 1);
    room.visible = t > 0;
    room.position.y = roomLevel(index) + (1 - dropEase(t)) * 5;

    const open = openness(index);
    room.position.z = open * ROOM.slide;
    // Üzerine gelinen odanın lambası yanar, oda yerinden oynamaz.
    const glow = 5 + open * 5 + (scroll.hovered === index ? 12 * (1 - open) : 0);
    if (light.current) light.current.intensity = MathUtils.damp(light.current.intensity, glow, 8, dt);
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    scroll.hovered = index;
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    if (scroll.hovered === index) scroll.hovered = -1;
    document.body.style.cursor = "";
  };

  return (
    // Sağ sütundaki odalar x'te aynalanır: köşeleri evin dış tarafında kalır, iç mekân açık olur.
    <group
      ref={ref}
      position={[(column * ROOM.w) / 2, roomLevel(index), 0]}
      scale={[-column, 1, 1]}
      onPointerOver={over}
      onPointerOut={out}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      <Box at={[0, -0.2, 0]} size={[ROOM.w, 0.2, ROOM.d]} c={colors.floor} />
      <Box at={[0.01, -0.1, -ROOM.d / 2 + 0.04]} size={[ROOM.w - 0.02, wallHeight + 0.09, 0.06]} c={colors.wall} />
      <Box at={[-ROOM.w / 2 + 0.04, -0.1, 0]} size={[0.06, wallHeight + 0.09, ROOM.d - 0.02]} c={colors.side} />
      {!isTerrace && (
        <>
          <Box at={[0, 0, -ROOM.d / 2 + 0.08]} size={[ROOM.w, 0.13, 0.05]} c="#f6f1e4" shadow={false} />
          <Box at={[-ROOM.w / 2 + 0.08, 0, 0]} size={[0.05, 0.13, ROOM.d]} c="#f6f1e4" shadow={false} />
        </>
      )}
      <pointLight ref={light} position={[0.6, 2.5, 0.9]} color="#ffe2b0" distance={8} decay={1.7} />
      {interiors[index]}
      {index === 4 && <Roof />}
    </group>
  );
}

function Roof() {
  return (
    <>
      <Box at={[-0.1, 3.42, 0]} size={[5.75, 0.18, 4.9]} rot={[0, 0, 0.14]} c="#fff6e6" />
      <Box at={[-1.2, 3.3, -1]} size={[0.65, 1.1, 0.65]} c="#e27a5a" />
      <Box at={[-1.2, 4.4, -1]} size={[0.8, 0.12, 0.8]} c="#f6f1e4" />
    </>
  );
}

export function House({ onSelect }: { onSelect: (i: number) => void }) {
  return (
    <>
      <Garden />
      {interiors.map((_, i) => <Room key={i} index={i} onSelect={onSelect} />)}
    </>
  );
}
