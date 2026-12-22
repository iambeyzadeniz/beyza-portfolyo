import { useEffect } from "react";
import { reducedMotion } from "./motion";

/** Geniş ekranda kaydırma iki oda arasında kalmaz: el durunca gidilen yöndeki odaya oturur. */
export function useSettle(goTo: (section: number) => void) {
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1000px)");
    let timer = 0;
    let last = window.scrollY;
    let down = true;
    const settle = () => {
      if (!wide.matches) return;
      const position = window.scrollY / window.innerHeight;
      const rest = position - Math.floor(position);
      if (rest < 0.01 || rest > 0.99) return;
      // Bilinçli bir kaydırma sonraki odaya geçirir, ufak dokunuş geri döner.
      goTo(Math.floor(position) + (rest > (down ? 0.08 : 0.92) ? 1 : 0));
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== last) down = y > last;
      last = y;
      clearTimeout(timer);
      timer = window.setTimeout(settle, reducedMotion() ? 400 : 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [goTo]);
}
