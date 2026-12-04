/**
 * Prices may vary, so every amount is shown as a starting price: "$47" -> "$47+",
 * "$8 / $10" -> "$8+ / $10+", "+$5" -> "$5+". Amounts that already end in "+" are left alone.
 */
export function plus(text: string) {
  return text.replace(/\+?\$(\d+(?:\.\d+)?)(?!\d|\.\d|\+)/g, '$$$1+')
}
