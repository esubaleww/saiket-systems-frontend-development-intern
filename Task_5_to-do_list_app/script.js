const taskList = document.querySelector(".task-list");
const addBtn = document.getElementById("add-btn");
const inputTitle = document.getElementById("title-inpt");
const inputDesc = document.getElementById("description-inpt");

let todos = [];
let editIndex = null;

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (!inputTitle.value.trim()) return alert("Enter Title!");
  taskList.classList.remove("hidden");
  if (editIndex !== null) {
    todos[editIndex].title = inputTitle.value;
    todos[editIndex].description = inputDesc.value
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s);

    editIndex = null;
    addBtn.textContent = "Add";
  } else {
    const lines = inputDesc.value
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s);

    const todo = {
      title: inputTitle.value,
      description: lines,
      completed: false,
    };

    todos.push(todo);
  }

  renderTasks();
  inputTitle.value = "";
  inputDesc.value = "";
});

function renderTasks() {
  taskList.innerHTML = "<h1>Task List</h1>";
  todos.forEach((todo, index) => {
    const task = document.createElement("div");
    task.classList.add("task");
    task.innerHTML = `<div class="content ${todo.completed ? "completed" : ""}">
    <div class="ti-btn">
   
    <h3>${todo.title}</h3>
    
    <div class="actions">
         <input type = "checkbox" class="mark"  data-id="${index}" ${
      todo.completed ? "checked" : ""
    }>
         <button class="edit" data-id="${index}">Edit</button>
         <button class="delete" data-id="${index}">Delete</button>
            
    
    </div>
    
    </div>
    
    <div class="description hidden">
    ${
      todo.description && todo.description.length > 0
        ? `<ul>${todo.description.map((d) => `<li>${d}</li>`).join("")}</ul>`
        : `<p>No description provided.</p>`
    }
    </div>

    <button class="details" data-id="${index}">Details</button>
          
    </div>`;
    taskList.append(task);
  });
  attachTaskEvents();
}

function attachTaskEvents() {
  document.querySelectorAll(".delete").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.id);
      if (editIndex !== null)
        return alert("Finish editing before deleting other tasks!");
      todos.splice(index, 1);
      renderTasks();
    });
  });

  document.querySelectorAll(".edit").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.id);

      if (editIndex !== null && editIndex !== index)
        return alert("Finish current edit before editing another task!");
      editIndex = index;
      inputTitle.value = todos[editIndex].title;

      inputDesc.value = todos[editIndex].description.join("\n");

      addBtn.textContent = "Save";
    });
  });

  document.querySelectorAll(".mark").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (editIndex !== null) return;
      const index = Number(checkbox.dataset.id);
      todos[index].completed = checkbox.checked;

      renderTasks();
    });
  });

  document.querySelectorAll(".details").forEach((detail) => {
    detail.addEventListener("click", () => {
      if (editIndex !== null) return;
      const task = detail.closest(".task");
      const description = task.querySelector(".description");

      description.classList.toggle("hidden");
      detail.textContent = description.classList.contains("hidden")
        ? "Details"
        : "Hide";
    });
  });
}
