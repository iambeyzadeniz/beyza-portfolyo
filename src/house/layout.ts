export const ROOM = { w: 5, h: 3.1, d: 4.4, level: 3.3, slide: 5.2 };
export const roomColumn = (i: number) => (i % 2 ? 1 : -1);
export const roomLevel = (i: number) => Math.floor(i / 2) * ROOM.level;
