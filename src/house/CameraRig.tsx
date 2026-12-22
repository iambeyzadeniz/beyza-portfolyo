import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, Vector3, type PerspectiveCamera } from "three";
import { reducedMotion } from "../motion";
import { ROOM, roomColumn, roomLevel } from "./layout";
import { scroll } from "./bridge";
import { ease, stepScroll } from "./scroll";

type Shot = { target: Vector3; direction: Vector3; w: number; h: number; side: number };

const shots: Shot[] = [
  { target: new Vector3(0, 4.5, 0), direction: new Vector3(0.24, 0.2, 1), w: 19.6, h: 15.8, side: 1 },
  ...Array.from({ length: 6 }, (_, i): Shot => {
    const column = roomColumn(i);
    return {
      target: new Vector3((column * ROOM.w) / 2, roomLevel(i) + 1.2, ROOM.slide),
      // Oda dışa bakan köşesiyle kapalı; kamera açık taraftan bakar.
      direction: new Vector3(-column * 0.52, 0.42, 1),
      w: 8.6,
      h: 6.2,
      // Sahnenin ekrandaki tarafı: ev hep yazının karşısında kalır.
      side: -column,
    };
  }),
].map((s) => ({ ...s, direction: s.direction.normalize() }));

export const WIDE = 1000;

export function CameraRig() {
  const target = useRef(new Vector3());
  const direction = useRef(new Vector3());
  const sway = useRef({ x: 0, y: 0 });

  useFrame(({ camera: raw, size, pointer }, dt) => {
    const camera = raw as PerspectiveCamera;
    const still = reducedMotion();
    stepScroll(dt, still);

    const from = Math.min(Math.floor(scroll.position), shots.length - 1);
    const a = shots[from];
    const b = shots[Math.min(from + 1, shots.length - 1)];
    const t = ease(scroll.position - from);

    // Yazı masaüstünde yanda, mobilde altta: sahne ekranın kalan parçasına sığar.
    const wide = size.width >= WIDE;
    const areaW = wide ? 0.58 : 1;
    const areaH = wide ? 0.88 : 0.48;
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const fit = (s: Shot) => Math.max(s.h / (2 * tan * areaH), s.w / (2 * tan * (size.width / size.height) * areaW));

    target.current.lerpVectors(a.target, b.target, t);
    direction.current.lerpVectors(a.direction, b.direction, t).normalize();
    const distance = MathUtils.lerp(fit(a), fit(b), t);
    const side = MathUtils.lerp(a.side, b.side, t);

    camera.position.copy(target.current).addScaledVector(direction.current, distance);

    // Fareyle hafif bakınma yalnız evin önünde; odalarda kamera sabit durur.
    const reach = still ? 0 : distance * 0.03 * Math.max(0, 1 - scroll.position * 2);
    sway.current.x = MathUtils.damp(sway.current.x, pointer.x, 2.5, Math.min(dt, 0.05));
    sway.current.y = MathUtils.damp(sway.current.y, pointer.y, 2.5, Math.min(dt, 0.05));
    camera.position.x += sway.current.x * reach;
    camera.position.y += sway.current.y * reach * 0.5;

    camera.lookAt(target.current);
    camera.setViewOffset(
      size.width,
      size.height,
      wide ? -size.width * 0.2 * side : 0,
      size.height * (wide ? 0.03 : 0.22),
      size.width,
      size.height,
    );
  });

  return null;
}
