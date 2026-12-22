import { split, roundingExtra } from "./split.js";

const field = (id) => document.getElementById(id);
const kroner = (ore) => new Intl.NumberFormat("en-DK", { style: "currency", currency: "DKK" }).format(ore / 100);

function show() {
  const values = ["bill", "tip", "people"].map((id) => field(id).valueAsNumber);
  try {
    const roundUp = field("round").checked;
    const shares = split(...values, roundUp), most = shares[0], least = shares.at(-1);
    field("result").textContent = most === least ? `Each person pays ${kroner(most)}` : `Each person pays ${kroner(least)} or ${kroner(most)}`;
    if (roundUp) {
      const extra = roundingExtra(values[0], values[1], shares);
      field("result").append(document.createElement("br"), `Extra tip from rounding: ${kroner(extra)} total`);
    }
  } catch (error) { field("result").textContent = error.message; }
}
field("form").addEventListener("input", show);
field("form").addEventListener("submit", (event) => event.preventDefault());
show();
