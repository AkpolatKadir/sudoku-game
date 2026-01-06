function range(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

function shuffle<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

/**
 * Returns true when `value` is between `a` and `b`.
 * By default the comparison is inclusive; pass `inclusive = false` to use exclusive comparison.
 * The bounds `a` and `b` can be in any order.
 */
function isBetween(value: number, a: number, b: number, inclusive = true): boolean {
  if (!Number.isFinite(value) || !Number.isFinite(a) || !Number.isFinite(b)) return false;

  const low = Math.min(a, b);
  const high = Math.max(a, b);

  return inclusive ? value >= low && value <= high : value > low && value < high;
}

export { range, shuffle, isBetween };
