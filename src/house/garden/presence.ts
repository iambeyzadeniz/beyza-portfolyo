import { scroll } from "../bridge";
import { ease } from "../scroll";

/** Bahçedeki canlılar yalnız evin önündeyken görünür: 1 dışarıda, 0 bir odanın içinde. */
export const outside = () => Math.max(0.0001, 1 - ease(Math.min(1, scroll.position * 1.6)));
