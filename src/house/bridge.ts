// Kaydırma ile sahne arasındaki köprü. React state değil: her karede okunur, render tetiklemez.
// target: sayfanın ham konumu. position: sahnenin kullandığı yumuşatılmış konum.
// 0 = dış görünüş, 1..6 = odalar.
export const scroll = { target: 0, position: 0, hovered: -1 };
