import { useEffect, useState } from "react";
import { scroll } from "./house/bridge";
import { heroPage, roomColors } from "./theme";

const pageColors = [heroPage, ...roomColors.map((r) => r.page)].map((hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)),
);

/** Kaydırmayı 0–6 arası konuma çevirir, sayfa rengini buna göre karıştırır. */
export function useScrollPosition() {
  const [active, setActive] = useState(0);
  // Geçişin ortasında hiçbir yazı görünmez, iki bölüm üst üste binmez.
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let sections: HTMLElement[] = [];
    const update = () => {
      const y = window.scrollY;
      let i = 0;
      while (i < sections.length - 1 && sections[i + 1].offsetTop <= y + 1) i++;
      const next = sections[i + 1];
      let t = 0;
      if (next) {
        // Uzun bölümde yazı okunurken oda sabit kalır; geçiş son ekran boyunda olur.
        const start = Math.max(sections[i].offsetTop, next.offsetTop - window.innerHeight);
        t = Math.min(1, Math.max(0, (y - start) / (next.offsetTop - start)));
      }
      scroll.target = i + t;
      const to = pageColors[Math.min(i + 1, pageColors.length - 1)];
      const mixed = pageColors[i].map((channel, c) => Math.round(channel + (to[c] - channel) * t));
      document.documentElement.style.setProperty("--page", `rgb(${mixed.join(" ")})`);
      const nearest = Math.round(scroll.target);
      setActive(nearest);
      setVisible(Math.abs(scroll.target - nearest) < 0.4 ? nearest : -1);
    };
    const measure = () => {
      sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
      update();
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  return { active, visible };
}
