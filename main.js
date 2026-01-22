const inp = document.getElementById("inp");
const content = document.getElementById("content");

inp.focus();
inp.addEventListener("keyup", (event) => {
  renderTags(event.target.value);
  if (event.key === "Enter") {
    setTimeout(() => {
      inp.value = "";
    }, 10);
    spinAndPick();
  }
});

function renderTags(text) {
  const items = text
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "");
  content.innerHTML = "";
  items.forEach((item) => {
    const tagEl = document.createElement("span");
    tagEl.classList.add("tag");
    tagEl.innerText = item;
    content.appendChild(tagEl);
  });
}

function spinAndPick() {
  const rounds = 30;
  const spinner = setInterval(() => {
    const chosen = getRandomItem();
    if (chosen) {
      activateTag(chosen);
      setTimeout(() => {
        deactivateTag(chosen);
      }, 100);
    }
  }, 100);
  setTimeout(() => {
    clearInterval(spinner);
    setTimeout(() => {
      const finalPick = getRandomItem();
      if (finalPick) activateTag(finalPick);
    }, 100);
  }, rounds * 100);
}


function getRandomItem() {
  const allTags = document.querySelectorAll(".tag");
  return allTags[Math.floor(Math.random() * allTags.length)];
}
function activateTag(element) {
  element.classList.add("active");
}
function deactivateTag(element) {
  element.classList.remove("active");
}