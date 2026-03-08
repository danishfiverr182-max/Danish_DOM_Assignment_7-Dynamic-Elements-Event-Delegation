const itemInput   = document.getElementById("item-input");
const btnAdd      = document.getElementById("btn-add");
const itemList    = document.getElementById("item-list");
const itemCounter = document.getElementById("item-counter");
const btnClear    = document.getElementById("btn-clear");

function updateCounter() {
  const total = itemList.querySelectorAll("li").length;
  itemCounter.textContent = "Total items: " + total;
}

function addItem() {
  if (itemInput.value.trim() === "") {
    alert("Item cannot be empty");
    return;
  }

  const newItem = document.createElement("li");

  const itemText = document.createElement("span");
  itemText.textContent = itemInput.value.trim();
  itemText.classList.add("item-text");

  const tickBtn = document.createElement("button");
  tickBtn.textContent = "✓";
  tickBtn.classList.add("btn-tick");

  const crossBtn = document.createElement("button");
  crossBtn.textContent = "✕";
  crossBtn.classList.add("btn-cross");

  newItem.appendChild(itemText);
  newItem.appendChild(tickBtn);
  newItem.appendChild(crossBtn);
  itemList.appendChild(newItem);

  itemInput.value = "";
  itemInput.focus();
  updateCounter();
}

btnAdd.addEventListener("click", addItem);

itemInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

itemList.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-cross")) {
    event.target.closest("li").remove();
    updateCounter();
  }

  if (event.target.classList.contains("btn-tick")) {
    event.target.closest("li").classList.toggle("completed");
  }
});

btnClear.addEventListener("click", function () {
  itemList.innerHTML = "";
  updateCounter();
});