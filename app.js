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
    const shares = split(...values), most = shares[0], least = shares.at(-1);
    field("result").textContent = most === least ? `Each person pays ${kroner(most)}` : `Each person pays ${kroner(least)} or ${kroner(most)}`;
  } catch (error) { field("result").textContent = error.message; }
}
field("form").addEventListener("input", show);
document.querySelector(".tips").addEventListener("click", (event) => {
  const button = event.target.closest("[data-tip]");
  if (button) { field("tip").value = button.dataset.tip; show(); }
});
field("form").addEventListener("submit", (event) => event.preventDefault());
show();
