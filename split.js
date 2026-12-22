/** What each person pays, in øre, so that the shares always add up to the whole bill. */
export function split(bill, tipPercent, people) {
  if (!(bill >= 0) || !(tipPercent >= 0) || !Number.isInteger(people) || people < 1) throw new RangeError("Enter a bill, a tip and at least one person");
  const total = Math.round(bill * 100 * (1 + tipPercent / 100));
  const share = Math.floor(total / people), left = total - share * people;
  return Array.from({ length: people }, (_, i) => share + (i < left ? 1 : 0));
}
