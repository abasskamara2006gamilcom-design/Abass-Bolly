let name = "John Doe";
console.log(name);
("john doe");
const add = 44 * 5;
console.log(add);
let agg = 17;
if (agg > 17) {
  console.log("You are an adult.");
}

const wordEl = document.querySelector(".word");
const words = ["Frontend Developer", "Graphic Design", "UI/UX Designer"];
let wordIndex = 0;

setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  if (wordEl) {
    wordEl.textContent = words[wordIndex];
  }
}, 2500);

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".bar .progress").forEach((item) => {
    const width = item.getAttribute("data-width");
    if (width) {
      item.style.width = width;
    }
  });
});
