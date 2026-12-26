export const START = 1000, SIGNS = ['Jhandi', 'Munda', 'Heart', 'Spade', 'Diamond', 'Club'], BACK = [0, 0, 3, 5, 10, 25, 100];
export const roll = (rand = Math.random) => Array.from({ length: 6 }, () => Math.floor(rand() * 6));
export const count = (dice) => SIGNS.map((_, i) => dice.filter((d) => d === i).length);
export const settle = (dice, bets) => { const n = count(dice); return bets.reduce((t, b, i) => t + b * BACK[n[i]], 0); };
