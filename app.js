import { split } from "./split.js";

const field = (id) => document.getElementById(id);
const kroner = (ore) => new Intl.NumberFormat("en-DK", { style: "currency", currency: "DKK" }).format(ore / 100);

function markTip() {
  document.querySelectorAll("[data-tip]").forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.tip) === field("tip").valueAsNumber)));
}

function show() {
  markTip();
  const values = ["bill", "tip", "people"].map((id) => field(id).valueAsNumber);
  try {
    if (!field("form").checkValidity()) throw new Error("Check the amounts");
    const shares = split(...values), most = shares[0], least = shares.at(-1);
    field("result").textContent = most === least ? `Each person pays ${kroner(most)}` : `Each person pays ${kroner(least)} or ${kroner(most)}`;
    field("copy").disabled = false;
  } catch (error) { field("result").textContent = error.message; field("copy").disabled = true; }
  resetCopy();
}

let timer, version = 0;
function resetCopy() {
  version++;
  clearTimeout(timer);
  field("copy").textContent = "Copy";
  field("copy-status").textContent = "";
}

async function copy() {
  if (field("copy").disabled) return;
  const mine = ++version;
  try {
    await navigator.clipboard.writeText(field("result").textContent);
  } catch { if (mine === version) field("copy-status").textContent = "Could not copy"; return; }
  if (mine !== version) return; // the amounts changed while copying
  clearTimeout(timer);
  field("copy").textContent = "Copied";
  field("copy-status").textContent = "";
  // Clear first so a repeated copy is announced again.
  setTimeout(() => { if (mine === version) field("copy-status").textContent = "Copied to clipboard"; }, 50);
  timer = setTimeout(resetCopy, 2000);
}
field("copy").addEventListener("click", copy);
field("form").addEventListener("input", show);
document.querySelector(".tips").addEventListener("click", (event) => {
  const button = event.target.closest("[data-tip]");
  if (button) { field("tip").value = button.dataset.tip; show(); }
});
field("form").addEventListener("submit", (event) => event.preventDefault());
show();
