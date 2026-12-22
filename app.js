import { split } from "./split.js";

const field = (id) => document.getElementById(id);
const kroner = (ore) => new Intl.NumberFormat("en-DK", { style: "currency", currency: "DKK" }).format(ore / 100);

function show() {
  const values = ["bill", "tip", "people"].map((id) => field(id).valueAsNumber);
  try {
    const shares = split(...values), most = shares[0], least = shares.at(-1);
    field("result").textContent = most === least ? `Each person pays ${kroner(most)}` : `Each person pays ${kroner(least)} or ${kroner(most)}`;
    field("copy").disabled = false;
  } catch (error) { field("result").textContent = error.message; field("copy").disabled = true; }
  resetCopy();
}

let timer;
function resetCopy() {
  clearTimeout(timer);
  field("copy").textContent = "Copy";
  field("copy-status").textContent = "";
}

async function copy() {
  if (field("copy").disabled) return;
  try {
    await navigator.clipboard.writeText(field("result").textContent);
  } catch { field("copy-status").textContent = "Could not copy"; return; }
  clearTimeout(timer);
  field("copy").textContent = "Copied";
  field("copy-status").textContent = "Copied to clipboard";
  timer = setTimeout(resetCopy, 2000);
}
field("copy").addEventListener("click", copy);
field("form").addEventListener("input", show);
field("form").addEventListener("submit", (event) => event.preventDefault());
show();
