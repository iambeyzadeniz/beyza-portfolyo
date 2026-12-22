import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { CanvasTexture, MeshStandardMaterial, SphereGeometry, SRGBColorSpace, type Group as ThreeGroup, type Mesh, type Sprite } from "three";
import { reducedMotion } from "../motion";
import type { V3 } from "./primitives";

function drawn(paint: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  paint(canvas.getContext("2d")!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

// Açık renk zeminde de görünsün diye hale toplamalı değil, sıcak sarı ve saydam.
const halo = drawn((g) => {
  const light = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  light.addColorStop(0, "rgba(255,196,64,0.9)");
  light.addColorStop(0.3, "rgba(255,200,84,0.42)");
  light.addColorStop(1, "rgba(255,206,110,0)");
  g.fillStyle = light;
  g.fillRect(0, 0, 128, 128);
});

const star = drawn((g) => {
  const gold = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  gold.addColorStop(0, "#ffffff");
  gold.addColorStop(0.18, "#ffe9a8");
  gold.addColorStop(1, "#ffb52e");
  g.fillStyle = gold;
  g.beginPath();
  g.moveTo(64, 2);
  for (const [x, y] of [[126, 64], [64, 126], [2, 64], [64, 2]]) g.quadraticCurveTo(64, 64, x, y);
  g.fill();
});

const glass = new SphereGeometry(0.075, 18, 14);

/** Her ampul kendi temposunda yanıp söner, en parlak anında yıldız gibi çakar. */
export function StringLights({ points }: { points: V3[] }) {
  const root = useRef<ThreeGroup>(null);
  const materials = useRef(points.map(() => new MeshStandardMaterial({ color: "#ffe2a0", emissive: "#ffb52e", roughness: 0.4 }))).current;

  useFrame(({ clock }) => {
    const still = reducedMotion();
    root.current?.children.forEach((bulb, i) => {
      const t = clock.elapsedTime * (1.3 + (i % 4) * 0.23) + i * 2.1;
      const shine = still ? 0.7 : 0.5 + 0.5 * Math.sin(t);
      const flash = still ? 0 : Math.max(0, Math.sin(t)) ** 10;
      const [, glow, glint] = bulb.children as [Mesh, Sprite, Sprite];
      materials[i].emissiveIntensity = 0.35 + shine * 0.5;
      glow.material.opacity = 0.35 + shine * 0.65;
      glow.scale.setScalar(0.42 + shine * 0.3);
      glint.material.opacity = flash;
      glint.material.rotation = t * 0.12;
      glint.scale.setScalar(0.05 + flash * 0.42);
    });
  });

  return (
    <group ref={root}>
      {points.map((at, i) => (
        <group key={i} position={at}>
          <mesh geometry={glass} material={materials[i]} />
          <sprite position-z={0.09}><spriteMaterial map={halo} toneMapped={false} transparent depthWrite={false} /></sprite>
          <sprite position-z={0.12}><spriteMaterial map={star} toneMapped={false} transparent depthWrite={false} /></sprite>
        </group>
      ))}
    </group>
  );
}
