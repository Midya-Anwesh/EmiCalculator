export function roundToDecimals(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) {
    throw new RangeError("Expected a finite number");
  }

  const precision = Math.max(0, Math.floor(decimals));
  const factor = 10 ** precision;

  return Math.round((value + Number.EPSILON) * factor) / factor;
}
