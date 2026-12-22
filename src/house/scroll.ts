import { MathUtils } from "three";
import { scroll } from "./bridge";

// Kamera da odalar da yalnız scroll.position okur, böylece hep birlikte hareket eder.
let follow = 0;

/** Karede bir kez çağrılır. İki kademeli yumuşatma tekerleğin basamaklarını siler. */
export function stepScroll(dt: number, still: boolean) {
  if (still) {
    follow = scroll.position = scroll.target;
    return;
  }
  const step = Math.min(dt, 1 / 20);
  follow = MathUtils.damp(follow, scroll.target, 9, step);
  scroll.position = MathUtils.damp(scroll.position, follow, 9, step);
  if (Math.abs(scroll.position - scroll.target) < 0.0002) follow = scroll.position = scroll.target;
}

/** Geçişin başında ve sonunda sahne durur: küçük kaydırmalar odayı oynatmaz. */
export function ease(t: number) {
  return MathUtils.smootherstep(t, 0.15, 0.85);
}

/** Oda ne kadar açık: 0 kapalı, 1 tamamen öne çıkmış. */
export function openness(index: number) {
  return 1 - ease(Math.min(1, Math.abs(scroll.position - (index + 1))));
}
