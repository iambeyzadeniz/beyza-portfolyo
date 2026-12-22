const query = window.matchMedia("(prefers-reduced-motion: reduce)");
export const reducedMotion = () => query.matches;
