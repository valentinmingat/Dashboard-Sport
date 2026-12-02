// Bon / Neutre / Mauvais, shared by the day form (filled chips) and the
// "Résultats des journées" donut (gradient outlines). The gradients are
// bright, so labels on the chips are black (at least 5:1; white would drop
// under 2:1).
export const RESULT_COLORS = {
  Bon: {
    chip: 'bg-gradient-to-r from-emerald-500 to-green-400 text-black',
    ring: 'session-outline [--outline-from:var(--color-emerald-500)] [--outline-to:var(--color-green-400)]',
    from: 'var(--color-emerald-500)',
    to: 'var(--color-green-400)',
  },
  Neutre: {
    chip: 'bg-gradient-to-r from-orange-500 to-amber-400 text-black',
    ring: 'session-outline [--outline-from:var(--color-orange-500)] [--outline-to:var(--color-amber-400)]',
    from: 'var(--color-orange-500)',
    to: 'var(--color-amber-400)',
  },
  Mauvais: {
    chip: 'bg-gradient-to-r from-red-500 to-rose-400 text-black',
    ring: 'session-outline [--outline-from:var(--color-red-500)] [--outline-to:var(--color-rose-400)]',
    from: 'var(--color-red-500)',
    to: 'var(--color-rose-400)',
  },
}
