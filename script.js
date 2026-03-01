const dialogAdd = document.querySelector(".dialog-add");
const dialogInput = document.querySelector("#input-dialog");
const columnsContainer = document.getElementById("dynamicColumns");
const dialog = document.querySelector(".dialog");

// ADD MEMBERS

dialogAdd.addEventListener("submit", function (e) {
  e.preventDefault();

  const names = dialogInput.value
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  console.log(names);
  if (names.length === 0) {
    alert("please enter member name");
    return;
  }
  names.forEach((name) => {
    const card = document.createElement("div");
    card.className = "container-card";

    card.innerHTML = `
      <div class="header">
        <h4>${name}</h4>
        <h4 class="counter">0</h4>
      </div>
      <hr>
      
        <p id="tasks-container" class="empty-msg">No tasks yet. Add tasks here!</p>

    `;
    const tasksContainer = document.querySelector("#tasks-container");
    card.addEventListener("dragover", function (e) {
      e.preventDefault();
    });
    card.addEventListener("dragenter", function (e) {
      e.preventDefault();
      card.classList.add("drag-active");
    });
    card.addEventListener("dragleave", function (e) {
      if (!card.contains(e.relatedTarget)) {
        card.classList.remove("drag-active");
      }
    });

    card.addEventListener("drop", function (e) {
      e.preventDefault();
      card.classList.remove("drag-active");

      const dragging = document.querySelector(".task-draggable");
      if (!dragging) return;

      const taskText = dragging.querySelector("h4").innerText;

      dragging.classList.add("task");

      dragging.innerHTML = `
        <div class="div-card-drag">
          <div class="div-select">
            <div class="text-before-select">
              <h4>${taskText}</h4>
              <h4 class='cancle'>❌</h4>
            </div>
            <select>
              <option>No start</option>
              <option>Ongoing</option>
              <option>Finshied</option>
            </select>
          </div>
        </div>
      `;

      const select = dragging.querySelector("select");
      const cardSelect = dragging.querySelector(".div-select");
      const cancle = dragging.querySelector(".cancle");
      select.addEventListener("change", function () {
        if (select.value === "No start") {
          cardSelect.style.backgroundColor = "#ffd6cc";
        } else if (select.value === "Ongoing") {
          cardSelect.style.backgroundColor = "#9be7a1";
        } else if (select.value === "Finshied") {
          cardSelect.style.backgroundColor = "#8ecae6";
        }
      });
      cancle.addEventListener("click", function () {
        dragging.remove();
        updateCounters();
      });

      card.appendChild(dragging);
      updateCounters();
    });

    columnsContainer.appendChild(card);
    updateCounters();
  });

  dialog.style.display = "none";
});

//  ADD TASK

const form = document.querySelector(".form-add");
const input = document.querySelector("#input-add-task");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const value = input.value.trim();
  console.log(value);
  if (!value) return;

  const task = document.createElement("div");
  task.classList.add("task");
  task.setAttribute("draggable", "true");

  task.innerHTML = `
    <div class="text-card">
      <h4>${value}</h4>
      <h class='cancle'>❌</h4>
    </div>
  `;
  const cancle = task.querySelector(".cancle");
  task.addEventListener("dragstart", function () {
    task.classList.add("task-draggable");
  });

  task.addEventListener("dragend", function () {
    task.classList.remove("task-draggable");
    task.style.border = "none";
    task.style.backgroundColor = "none";
  });
  cancle.addEventListener("click", function () {
    task.remove();
    updateCounters();
  });
  form.parentElement.appendChild(task);
  updateCounters();
  input.value = "";
});

//   COUNTER

function updateCounters() {
  document.querySelectorAll(".container-card").forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const counter = col.querySelector(".counter");
    const emptyMsg = col.querySelector(".empty-msg");

    counter.innerText = tasks.length;

    if (!emptyMsg) return;

    if (tasks.length === 0) {
      emptyMsg.style.display = "block";
    } else {
      emptyMsg.style.display = "none";
    }
  });
}
