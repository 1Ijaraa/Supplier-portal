// Two-route decision tree. The answer stays in this tab and is never stored or sent.
const choices = document.querySelectorAll("[data-answer]");
const paths = { a: document.getElementById("path-a"), b: document.getElementById("path-b") };
const reset = document.getElementById("reset");
const status = document.getElementById("status");

function show(answer) {
  for (const [key, card] of Object.entries(paths)) {
    card.classList.toggle("selected", key === answer);
    card.classList.toggle("dimmed", answer !== null && key !== answer);
    card.querySelector(".your-route").hidden = key !== answer;
  }
  for (const button of choices) {
    button.setAttribute("aria-pressed", String(button.dataset.answer === answer));
  }
  reset.hidden = answer === null;
  status.textContent = answer ? `Your route is Path ${answer.toUpperCase()}.` : "";
}

for (const button of choices) {
  button.addEventListener("click", () => show(button.dataset.answer));
}
reset.addEventListener("click", () => {
  show(null);
  choices[0].focus();
});
document.getElementById("question").hidden = false;
show(null);
