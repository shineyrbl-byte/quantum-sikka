// Quantum Sikka: a coin that is not heads and not tails until you look. State: a list of amplitudes [real, imaginary]; bit 0 is the first coin.
const Q = Math.SQRT1_2; export const GATES = { X: { name: 'Flip', say: 'Turns heads into tails, and tails into heads' }, H: { name: 'Spin', say: 'Makes a coin half heads, half tails. A second time undoes it!' }, Z: { name: 'Twist', say: 'Changes nothing you can see. Between two spins, it changes everything' }, C: { name: 'Link', say: 'Flips the second coin, but only if the first one is tails', two: true } };
export const start = (n) => { const s = Array.from({ length: 1 << n }, () => [0, 0]); s[0] = [1, 0]; return s; };
export function apply(s, g, q, t) { const o = s.map((a) => [...a]), b = 1 << q; for (let i = 0; i < s.length; i++) { if (g === 'C') { if (i & b) o[i] = [...s[i ^ (1 << t)]]; continue; } const j = i ^ b, one = !!(i & b); if (g === 'X') o[i] = [...s[j]]; if (g === 'Z') o[i] = one ? [-s[i][0], -s[i][1]] : [...s[i]]; if (g === 'H') o[i] = [Q * (s[j][0] + (one ? -1 : 1) * s[i][0]), Q * (s[j][1] + (one ? -1 : 1) * s[i][1])]; } return o; }
export const run = (n, l) => l.reduce((s, m) => apply(s, ...m), start(n));
export const odds = (s) => s.map(([a, b]) => a * a + b * b);
export const look = (s, r = Math.random) => { let u = r(); const p = odds(s); for (let i = 0; i < p.length; i++) if ((u -= p[i]) < 0) return i; return p.length - 1; };
export const face = (i, n) => Array.from({ length: n }, (_, q) => (i & (1 << q) ? 'T' : 'H')).join('');
// want: chances for every result. use: the gates you may use.
export const LEVELS = [
  { n: 1, name: 'Tails, please', say: 'The coin shows heads. Make it tails, for sure.', want: { T: 1 }, use: 'X' },
  { n: 1, name: 'A fair coin', say: 'Half heads, half tails, and nobody knows before looking.', want: { H: 0.5, T: 0.5 }, use: 'XH' },
  { n: 1, name: 'The invisible twist', say: 'Get tails for sure, but the Flip is at the repair shop.', want: { T: 1 }, use: 'HZ' },
  { n: 2, name: 'Two coins', say: 'All four results, with the same chance.', want: { HH: 0.25, TH: 0.25, HT: 0.25, TT: 0.25 }, use: 'XH' },
  { n: 2, name: 'The magic pair', say: 'Both heads or both tails, never different. Even if one coin is on the moon.', want: { HH: 0.5, TT: 0.5 }, use: 'XHC' },
  { n: 2, name: 'The quarrel', say: 'One heads and one tails, always, but nobody knows which.', want: { TH: 0.5, HT: 0.5 }, use: 'XHC' },
  { n: 2, name: 'Backwards', say: 'First heads, second tails, for sure. No Flip today.', want: { HT: 1 }, use: 'HZC' },
  { n: 2, name: 'Who controls whom?', say: 'First tails, second heads, for sure. No Flip, and the Twist only works on the second coin. So the second coin must change the first one, although the Link goes the other way!', want: { TH: 1 }, use: 'HZC', only: { Z: 1 } , lock: 'C01' },
  { n: 3, name: 'Three friends', say: 'All three the same: three heads or three tails.', want: { HHH: 0.5, TTT: 0.5 }, use: 'XHC' },
  { n: 3, name: 'The odd one', say: 'An even number of tails, always, and all four ways with the same chance.', want: { HHH: 0.25, TTH: 0.25, THT: 0.25, HTT: 0.25 }, use: 'XHC' },
];
export const right = (v, s) => { const p = odds(s); return p.every((a, i) => Math.abs(a - (v.want[face(i, v.n)] ?? 0)) < 1e-6); };
export function moves(v) { const o = []; for (const g of v.use) for (let q = 0; q < v.n; q++) if (g === 'C') { for (let t = 0; t < v.n; t++) if (t !== q && (!v.lock || v.lock === `C${q}${t}`)) o.push([g, q, t]); } else if (v.only?.[g] === undefined || v.only[g] === q) o.push([g, q]); return o; }
export function solve(v) { let l = [[start(v.n), []]]; const key = (s) => s.map(([a, b]) => `${Math.round(a * 1e4)},${Math.round(b * 1e4)}`).join('|'), seen = new Set([key(l[0][0])]); for (let d = 0; d < 9; d++) { for (const [s, w] of l) if (right(v, s)) return w; const n = []; for (const [s, w] of l) for (const m of moves(v)) { const t = [...w, m], o = apply(s, ...m), k = key(o); if (!seen.has(k)) { seen.add(k); n.push([o, t]); } } l = n; } return null; }
export const PAR = LEVELS.map((v) => solve(v).length); 
