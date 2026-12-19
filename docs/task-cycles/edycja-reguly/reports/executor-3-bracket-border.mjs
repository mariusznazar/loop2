// Finds the lightest step of #6e604f's hue and saturation (HSL) that keeps 3:1 against each background.
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const l = c.map((q) => (q <= 0.04045 ? q / 12.92 : ((q + 0.055) / 1.055) ** 2.4));
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const toHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const hslToRgb = (h, s, l) => {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [f(0), f(8), f(4)];
};
const r = 0x6e / 255, g = 0x60 / 255, b = 0x4f / 255;
const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
const L0 = (mx + mn) / 2;
const S = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * L0 - 1));
let H;
if (mx === r) H = 60 * (((g - b) / (mx - mn)) % 6);
else if (mx === g) H = 60 * ((b - r) / (mx - mn) + 2);
else H = 60 * ((r - g) / (mx - mn) + 4);
if (H < 0) H += 360;
const bgs = { bracket: "#332a22", highlight: "#29221c", panel: "#1c1814" };
const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +v.toFixed(3)]));
for (let L = L0; L <= 1; L += 0.0005) {
  const hex = toHex(...hslToRgb(H, S, L));
  const rs = Object.fromEntries(Object.entries(bgs).map(([k, v]) => [k, ratio(hex, v)]));
  if (rs.bracket >= 3 && rs.highlight >= 3 && rs.panel >= 3) {
    console.log("first step ok:", hex, "L=", L.toFixed(4), JSON.stringify(round(rs)));
    break;
  }
}
console.log("H", H.toFixed(2), "S", S.toFixed(4), "L0", L0.toFixed(4));
for (const hex of ["#82725e", "#7d6c59", "#857560"]) {
  console.log(hex, JSON.stringify(round(Object.fromEntries(Object.entries(bgs).map(([k, v]) => [k, ratio(hex, v)])))));
}
