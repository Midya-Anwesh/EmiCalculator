export interface FormatCurrencyOptions extends Intl.NumberFormatOptions {
  decimals?: number;
  showSymbol?: boolean;
  locale?: Intl.LocalesArgument;
}

export function formatCurrency(
  amount: number,
  { decimals = 2, showSymbol = true, ...props }: FormatCurrencyOptions = {},
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError("Expected a finite number");
  }

  const safeDecimals = Math.max(0, Math.min(20, Math.floor(decimals)));

  return new Intl.NumberFormat(props.locale ?? "en-IN", {
    style: showSymbol ? "currency" : "decimal",
    currency: props.currency ?? "INR",
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  }).format(amount);
}
