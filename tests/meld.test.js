// Meld checker tests for 55 Alive. Run with: node tests/meld.test.js
// Loads the solver from js/game.js (the part between "const RN=" and "function options(") without a browser.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'game.js'), 'utf8');
const { solve, meldOrder, val, isW, cardName } = new Function(src.slice(src.indexOf('const RN='), src.indexOf('function options(')) + '\nreturn {solve,meldOrder,val,isW,cardName};')();

let pass = 0, fail = 0, id = 0;
const C = (r, s) => ({ id: id++, r, s });          // r: 0 joker, 1 ace .. 13 king; s: 0 spades, 1 hearts, 2 diamonds, 3 clubs
const J = () => C(0, -1);
const show = h => h.map(cardName).join(' ');
function check(name, ok, detail) { if (ok) pass++; else { fail++; if (fail <= 25) console.log('FAIL', name, detail || ''); } }
function section(t) { console.log('\n' + t); }
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Every multiset of suits of size k, at most `per` copies of each suit (two decks = 2, three decks = 3)
function suitCombos(k, per) {
  const out = [];
  (function go(su, left, acc) {
    if (su === 4) { if (left === 0) out.push(acc); return; }
    for (let n = 0; n <= Math.min(per, left); n++) go(su + 1, left - n, [...acc, ...Array(n).fill(su)]);
  })(0, k, []);
  return out;
}
const wildFor = r => (r === 13 ? 12 : 13);          // a wild rank that is not the rank under test
const ranks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

// 1. Natural sets of 3 to 6 cards, every suit mix, every rank
section('1. Natural sets, every suit mix (3 to 6 cards, up to 3 copies of a suit)');
let n1 = 0;
for (const r of ranks) for (let k = 3; k <= 6; k++) for (const suits of suitCombos(k, 3)) {
  const h = suits.map(s => C(r, s)), x = solve(h, wildFor(r)); n1++;
  check(`set ${show(h)}`, x.cost === 0 && x.melds.every(m => m.type === 'set' && m.cards.every(c => c.r === r)), `cost ${x.cost}, melds ${x.melds.map(m => show(meldOrder(m))).join(' | ')}`);  // 6 cards may split into two sets of 3
}
console.log(`  ${n1} hands`);

// 2. Sets completed with wilds: jokers and the round's wild card in every suit
section('2. Sets with jokers and wild cards in every suit');
let n2 = 0;
const wildKinds = wr => [J(), C(wr, 0), C(wr, 1), C(wr, 2), C(wr, 3)];
for (const r of ranks) {
  const wr = wildFor(r);
  for (const suits of suitCombos(2, 2)) for (const w of wildKinds(wr)) {       // 2 naturals + 1 wild
    const h = [...suits.map(s => C(r, s)), w], x = solve(h, wr); n2++;
    check(`set+wild ${show(h)}`, x.cost === 0, `cost ${x.cost}`);
  }
  for (const s of [0, 1, 2, 3]) for (const a of wildKinds(wr)) for (const b of wildKinds(wr)) {   // 1 natural + 2 wilds
    const h = [C(r, s), a, b], x = solve(h, wr); n2++;
    check(`1+2 wilds ${show(h)}`, x.cost === 0, `cost ${x.cost}`);
  }
}
for (const a of wildKinds(7)) for (const b of wildKinds(7)) for (const c of wildKinds(7)) {        // 3 wilds alone
  const h = [a, b, c], x = solve(h, 7); n2++;
  check(`3 wilds ${show(h)}`, x.cost === 0, `cost ${x.cost}`);
}
console.log(`  ${n2} hands`);

// 3. Too few cards: 2 naturals with no wild never meld, whatever the suits
section('3. Two of a kind without a wild stays unmelded');
let n3 = 0;
for (const r of ranks) for (const suits of suitCombos(2, 2)) {
  const h = suits.map(s => C(r, s)), x = solve(h, wildFor(r)); n3++;
  check(`pair ${show(h)}`, x.cost === 2 * val(r), `cost ${x.cost}`);
}
console.log(`  ${n3} hands`);

// 4. A set sharing its rank with a run: the run keeps its suit, the set takes the rest in any suits
section('4. Set and run sharing a rank (the 4♣ bug), every suit mix');
let n4 = 0;
for (const r of [2, 4, 7, 11]) for (const rs of [0, 1, 2, 3]) for (const suits of suitCombos(3, 2)) {
  if (suits.filter(s => s === rs).length > 1) continue;                     // only two decks of the run's suit
  const run = [C(r, rs), C(r + 1, rs), C(r + 2, rs)], h = [...run, ...suits.map(s => C(r, s))];
  const x = solve(shuffle(h), 1); n4++;                                    // aces wild so nothing else is wild
  check(`set+run ${show(h)}`, x.cost === 0, `cost ${x.cost}`);
}
console.log(`  ${n4} hands`);

// 5. Suit relabelling and card order never change the score
section('5. Swapping suits around or reordering the hand never changes the score');
const perms = (function p(a) { return a.length < 2 ? [a] : a.flatMap((v, i) => p([...a.slice(0, i), ...a.slice(i + 1)]).map(q => [v, ...q])); })([0, 1, 2, 3]);
let n5 = 0;
function deal(n, lo, hi, jokers) {
  const h = []; for (let i = 0; i < n; i++) h.push(Math.random() < jokers ? J() : C(lo + (Math.random() * (hi - lo + 1) | 0), Math.random() * 4 | 0)); return h;
}
for (let t = 0; t < 400; t++) {
  const wr = 3 + (Math.random() * 11 | 0), h = deal(5 + (Math.random() * 9 | 0), 1, 13, 0.08), base = solve(h, wr).cost;
  for (const p of perms) { const h2 = h.map(c => c.r === 0 ? J() : C(c.r, p[c.s])); n5++; check(`perm ${p} of ${show(h)}`, solve(h2, wr).cost === base, `${solve(h2, wr).cost} vs ${base}`); }
  for (let k = 0; k < 3; k++) { n5++; check(`order ${show(h)}`, solve(shuffle(h), wr).cost === base); }
}
console.log(`  ${n5} comparisons`);

// 6. Brute force: try every way of splitting a hand into groups and compare with the game's answer
section('6. Game answer matches a brute-force search of every grouping');
function validGroup(g, wr) {
  if (g.length < 3) return false;
  const nat = g.filter(c => !isW(c, wr));
  if (nat.length === 0) return true;
  if (nat.every(c => c.r === nat[0].r)) return true;                      // set: any suits
  if (!nat.every(c => c.s === nat[0].s) || g.length > 14) return false;   // run: one suit, at most A..A span
  for (const aceHigh of [false, true]) {
    const rs = nat.map(c => c.r === 1 && aceHigh ? 14 : c.r);
    if (new Set(rs).size !== rs.length) continue;
    const lo = Math.min(...rs), hi = Math.max(...rs);
    // the run fills ranks start..start+L-1 inside 1..14 (no wrapping) and covers every natural
    if (Math.max(1, hi - g.length + 1) <= Math.min(lo, 15 - g.length)) return true;
  }
  return false;
}
function brute(h, wr) {
  let best = Infinity;
  const groups = [];
  (function go(i, dead) {
    if (dead >= best) return;
    if (i === h.length) { if (groups.every(g => validGroup(g, wr))) best = dead; return; }
    const c = h[i];
    go(i + 1, dead + (isW(c, wr) ? val(wr) : val(c.r)));                  // leave it unmelded
    for (const g of groups) { g.push(c); go(i + 1, dead); g.pop(); }       // add to an existing group
    groups.push([c]); go(i + 1, dead); groups.pop();                       // start a new group
  })(0, 0);
  return best;
}
let n6 = 0;
const t0 = Date.now();
for (let t = 0; t < 2500; t++) {
  const lo = 1 + (Math.random() * 10 | 0), wr = 3 + (Math.random() * 11 | 0);
  const h = deal(3 + (Math.random() * 6 | 0), lo, Math.min(13, lo + 3), 0.1);  // narrow rank range so sets and runs compete
  if (Math.random() < 0.3) h.push(C(1, Math.random() * 4 | 0));             // extra aces for low and high runs
  const a = solve(h, wr).cost, b = brute(h, wr); n6++;
  check(`brute ${show(h)} wild ${wr}`, a === b, `game ${a}, brute force ${b}`);
}
console.log(`  ${n6} hands in ${((Date.now() - t0) / 1000).toFixed(1)} s`);

// 7. Displayed melds use every card exactly once and score what the game says
section('7. Shown melds and unmelded cards account for every card');
let n7 = 0;
for (let t = 0; t < 1000; t++) {
  const wr = 3 + (Math.random() * 11 | 0), h = deal(3 + (Math.random() * 11 | 0), 1, 13, 0.08), x = solve(h, wr);
  const shown = [...x.melds.flatMap(m => meldOrder(m)), ...x.dead];
  const deadPts = x.dead.reduce((s, c) => s + (isW(c, wr) ? val(wr) : val(c.r)), 0);
  n7++;
  check(`cards ${show(h)}`, shown.length === h.length && new Set(shown.map(c => c.id)).size === h.length && deadPts === x.cost && x.melds.every(m => validGroup(meldOrder(m), wr)), `shown ${show(shown)}`);
}
console.log(`  ${n7} hands`);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
