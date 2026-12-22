import { split } from "./split.js";

const field = (id) => document.getElementById(id);
const kroner = (ore) => new Intl.NumberFormat("en-DK", { style: "currency", currency: "DKK" }).format(ore / 100);

function show() {
  const values = ["bill", "tip", "people"].map((id) => field(id).valueAsNumber);
  try {
    const shares = split(...values), most = shares[0], least = shares.at(-1);
    field("result").textContent = most === least ? `Each person pays ${kroner(most)}` : `Each person pays ${kroner(least)} or ${kroner(most)}`;
  } catch (error) { field("result").textContent = error.message; }
}
field("form").addEventListener("input", show);
field("form").addEventListener("submit", (event) => event.preventDefault());
show();
