function totalInOre(bill, tipPercent) {
  return Math.round(bill * 100 * (1 + tipPercent / 100));
}

/** What each person pays in øre, including the selected tip. */
export function split(bill, tipPercent, people, roundUp = false) {
  if (people > 1000) throw new RangeError("Enter no more than 1000 people");
  if (!(bill >= 0) || !(tipPercent >= 0) || !Number.isInteger(people) || people < 1) throw new RangeError("Enter a bill, a tip and at least one person");
  const total = totalInOre(bill, tipPercent);
  if (roundUp) {
    const each = Math.ceil(total / (100 * people)) * 100;
    return Array(people).fill(each);
  }
  const share = Math.floor(total / people), left = total - share * people;
  return Array.from({ length: people }, (_, i) => share + (i < left ? 1 : 0));
}

/** Extra øre collected by rounding, beyond the selected tip. */
export function roundingExtra(bill, tipPercent, shares) {
  return shares.reduce((sum, share) => sum + share, 0) - totalInOre(bill, tipPercent);
}
