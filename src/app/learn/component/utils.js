export const focusClass =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 " +
    "focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50";

export const btn =
    "inline-flex h-10 items-center justify-center rounded-md border border-stone-400 bg-white px-4 " +
    "text-sm font-medium text-stone-900 transition-colors hover:bg-stone-100 " +
    "disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none " +
    focusClass;

export const btnPrimary =
    "inline-flex h-10 items-center justify-center rounded-md bg-orange-700 px-4 text-sm font-medium " +
    "text-white transition-colors hover:bg-orange-800 active:bg-orange-900 " +
    "disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600 motion-reduce:transition-none " +
    focusClass;

export const textLink =
    "rounded-sm font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 " +
    "transition-colors hover:decoration-orange-700 motion-reduce:transition-none " +
    focusClass;

export const intFormat = new Intl.NumberFormat("en-US");

export const fmt = (v, digits = 3) => {
    if (!Number.isFinite(v)) return "-";
    const n = Number(v.toPrecision(digits));
    return Object.is(n, -0) ? "0" : n.toString();
};
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const snap = (v, step) => Number((Math.round(v / step) * step).toFixed(6));
export const avg = (list) => list.reduce((a, b) => a + b, 0) / list.length;
