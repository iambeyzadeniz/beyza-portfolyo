import { BoxGeometry, ConeGeometry, CylinderGeometry, IcosahedronGeometry, MeshStandardMaterial } from "three";
import type { ReactNode } from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type V3 = [number, number, number];

// Yüzlerce parça aynı geometriyi ve renk başına tek materyali paylaşır.
const box = new BoxGeometry(1, 1, 1);
const cylinder = new CylinderGeometry(1, 1, 1, 24);
const disc = new CylinderGeometry(1, 1, 1, 96);
const cone = new ConeGeometry(1, 1, 24);
const ball = new IcosahedronGeometry(1, 3);

// Yumuşak kenar ölçeklenince bozulduğu için her ölçünün kendi geometrisi var, aynı ölçüler paylaşır.
const rounded = new Map<string, RoundedBoxGeometry>();
function softBox([w, h, d]: V3) {
  const thin = Math.min(w, h, d);
  if (thin < 0.05) return null;
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`;
  let geometry = rounded.get(key);
  if (!geometry) {
    geometry = new RoundedBoxGeometry(w, h, d, 2, Math.min(0.09, thin * 0.28));
    rounded.set(key, geometry);
  }
  return geometry;
}

const materials = new Map<string, MeshStandardMaterial>();
export function paint(color: string, glow = 0) {
  const key = `${color}|${glow}`;
  let material = materials.get(key);
  if (!material) {
    material = new MeshStandardMaterial({ color, roughness: 0.85, emissive: glow ? color : "#000000", emissiveIntensity: glow });
    materials.set(key, material);
  }
  return material;
}

type Common = { c: string; rot?: V3; glow?: number; shadow?: boolean };

/** Kutu. `at` alt yüzün ortasıdır: y verince eşya oraya oturur. */
export function Box({ at, size, c, rot, glow, shadow = true }: Common & { at: V3; size: V3 }) {
  const soft = softBox(size);
  return (
    <mesh
      geometry={soft ?? box}
      material={paint(c, glow)}
      position={[at[0], at[1] + size[1] / 2, at[2]]}
      scale={soft ? 1 : size}
      rotation={rot}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** Silindir. `r` yarıçap, `h` yükseklik, `at` tabanın ortası. */
export function Tube({ at, r, h, c, rot, glow, shape = "tube" }: Common & { at: V3; r: number; h: number; shape?: "tube" | "cone" | "disc" }) {
  return (
    <mesh
      geometry={shape === "cone" ? cone : shape === "disc" ? disc : cylinder}
      material={paint(c, glow)}
      position={[at[0], at[1] + h / 2, at[2]]}
      scale={[r, h, r]}
      rotation={rot}
      castShadow
      receiveShadow
    />
  );
}

export function Ball({ at, r, c, glow }: Common & { at: V3; r: number | V3 }) {
  return <mesh geometry={ball} material={paint(c, glow)} position={at} scale={r} castShadow receiveShadow />;
}

export function Group({ at = [0, 0, 0], turn = 0, children }: { at?: V3; turn?: number; children: ReactNode }) {
  return (
    <group position={at} rotation-y={turn}>
      {children}
    </group>
  );
}

/** Dört ayak: masa, sehpa, sandalye için. */
export function Legs({ w, d, h, c, t = 0.07 }: { w: number; d: number; h: number; c: string; t?: number }) {
  return (
    <>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => <Box key={`${x}${z}`} at={[(x * (w - t)) / 2, 0, (z * (d - t)) / 2]} size={[t, h, t]} c={c} />),
      )}
    </>
  );
}

export function Plant({ at, s = 1, pot = "#f3ead7" }: { at: V3; s?: number; pot?: string }) {
  return (
    <group position={at} scale={s}>
      <Tube at={[0, 0, 0]} r={0.2} h={0.34} c={pot} />
      <Tube at={[0, 0.34, 0]} r={0.03} h={0.4} c="#6b4226" />
      <Ball at={[0, 0.88, 0]} r={[0.28, 0.32, 0.28]} c="#6dbb74" />
      <Ball at={[0.18, 0.7, 0.08]} r={0.17} c="#86cc86" />
      <Ball at={[-0.17, 0.75, -0.04]} r={0.18} c="#5dab68" />
    </group>
  );
}

/** Arka duvara asılan çerçeve. */
export function Frame({ at, w, h, c, border = "#f6f1e4" }: { at: V3; w: number; h: number; c: string; border?: string }) {
  return (
    <>
      <Box at={at} size={[w, h, 0.05]} c={border} shadow={false} />
      <Box at={[at[0], at[1] + 0.05, at[2] + 0.02]} size={[w - 0.1, h - 0.1, 0.05]} c={c} shadow={false} />
    </>
  );
}

/** Yan duvardaki pencere (duvar x = -2.5). */
export function SideWindow({ z, y = 1.15, w = 1.3, h = 1.2 }: { z: number; y?: number; w?: number; h?: number }) {
  const x = -2.4;
  return (
    <>
      <Box at={[x, y, z]} size={[0.06, h, w]} c="#f6f1e4" shadow={false} />
      <Box at={[x + 0.02, y + 0.07, z]} size={[0.06, h - 0.14, w - 0.14]} c="#ffe3a0" glow={0.45} shadow={false} />
      <Box at={[x + 0.04, y, z]} size={[0.06, h, 0.05]} c="#f6f1e4" shadow={false} />
      <Box at={[x + 0.04, y + h / 2, z]} size={[0.06, 0.05, w]} c="#f6f1e4" shadow={false} />
      <Box at={[x + 0.08, y - 0.07, z]} size={[0.2, 0.07, w + 0.2]} c="#f6f1e4" />
    </>
  );
}

const bookColors = ["#ffd166", "#ef6f53", "#f6f1e4", "#3aa6a0", "#3566d6", "#c94f7c", "#8bbf4d"];

/** Yan yana kitaplar. Aynı `seed` hep aynı sırayı verir. */
export function Books({ at, width, seed, max = 0.42 }: { at: V3; width: number; seed: number; max?: number }) {
  const books: ReactNode[] = [];
  let x = 0;
  for (let i = 0; ; i++) {
    const n = Math.abs(Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453) % 1;
    const w = 0.055 + n * 0.055;
    if (x + w > width) break;
    if (n > 0.12) {
      const h = max * (0.68 + ((n * 7) % 1) * 0.32);
      books.push(<Box key={i} at={[at[0] + x + w / 2, at[1], at[2]]} size={[w - 0.008, h, 0.24]} c={bookColors[Math.floor(n * 97) % bookColors.length]} />);
    }
    x += w;
  }
  return <>{books}</>;
}
