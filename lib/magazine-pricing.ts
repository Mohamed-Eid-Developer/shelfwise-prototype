export const MAGAZINE_TAX_RATE = 0.05

export type MagazinePriceBreakdown = {
  basePrice: number
  taxAmount: number
  discountAmount: number
  afterTax: number
  finalValue: number
}

// The provided materials specify 5% tax and a percentage discount, but omit the Java methods.
// This prototype applies the discount to base price and subtracts it after tax is added.
export function calculateMagazinePrice(basePrice: number, discountPercent: number): MagazinePriceBreakdown {
  const safeBase = Math.max(0, Number.isFinite(basePrice) ? basePrice : 0)
  const safeDiscount = Math.min(100, Math.max(0, Number.isFinite(discountPercent) ? discountPercent : 0))
  const taxAmount = roundCurrency(safeBase * MAGAZINE_TAX_RATE)
  const discountAmount = roundCurrency(safeBase * (safeDiscount / 100))
  const afterTax = roundCurrency(safeBase + taxAmount)
  const finalValue = roundCurrency(Math.max(0, afterTax - discountAmount))
  return { basePrice: roundCurrency(safeBase), taxAmount, discountAmount, afterTax, finalValue }
}

function roundCurrency(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}
