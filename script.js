

const addTskBtn = document.getElementById("addTskBtn");
const taskInput = document.getElementById("taskInput");
const taskListDiv = document.getElementById("taskListDiv");
const detailsPanel = document.getElementById("detailsPanel");
let selectTaskId = null;

// STATE VARIABLES //////////
let taskList = [];

// USER UPDATE /////////
addTskBtn.addEventListener("click", () => {
  const newTask = taskInput.value.trim();

  if (!newTask) return;

  const task = {
    id: Date.now(),
    title: newTask,
    description: "",
    dueDate: "",
    priority: "medium",
    completed: false,
  };

  taskList.push(task);

  renderTaskList();
  taskInput.value = "";
});

// RENDER ////////
function renderTaskList() {
  taskListDiv.innerHTML = "";

  taskList.forEach((task) => {
    // Task Panel
    const div = document.createElement("div");
    div.classList.add("add-task");

    const para = document.createElement("p");
    const delBtn = document.createElement("button");
    const checkBox = document.createElement("input");

    para.textContent = task.title;
    para.id = task.id;
    checkBox.type = "checkbox";
    checkBox.checked = task.completed;

    // DIV AS BUTTON
    div.addEventListener("click", (e) => {
      // prevents clicking the checkbox or delete button from triggering selection
      if (e.target === checkBox || e.target === delBtn) return;

      // if clicked again, close it. otherwise, select it.
      selectTaskId = selectTaskId === task.id ? null : task.id;

      renderTaskList();
    });

    // DELETE BUTTON
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      if (!confirm("Delete this task?")) return;

      taskList = taskList.filter((item) => item.id !== task.id);
      if (selectTaskId === task.id) selectTaskId = null; //reset selection if deleted
      renderTaskList();
    });

    // CHECKBOX INPUT
    checkBox.addEventListener("change", () => {
      task.completed = checkBox.checked;
      renderTaskList();
    });

    // ADDS COMPLETED CLASS FOR GRAY AND STRIKETHROUGH
    if (task.completed) {
      para.classList.add("completed");
    }

    if (task.id === selectTaskId) {
      div.classList.add("selected");
    }

    // assemble the main row
    const row = document.createElement("div");
    row.classList.add("task-row");
    row.appendChild(checkBox);
    row.appendChild(para);
    row.appendChild(delBtn);
    div.appendChild(row);

    // if this task is selected, generate details underneath
    if (task.id === selectTaskId) {
      const panel = createDetailsPanel(task);
      const description = createDescriptionField(task);
      div.appendChild(panel);
      div.appendChild(description);
    }

    taskListDiv.appendChild(div);
  });
}

// // Create Description Field for Details panel
function createDescriptionField(task) {
  const panelDiv = document.createElement("div");

  const descrip = document.createElement("input");
  descrip.type = "text";
  descrip.value = task.description || "";

  descrip.addEventListener("input", (e) => {
    task.description = e.target.value;
  });

  panelDiv.appendChild(document.createTextNode("Description: "));
  panelDiv.appendChild(descrip);

  return panelDiv;
}

// // Details Panel
function createDetailsPanel(task) {
  const panelDiv = document.createElement("div");
  panelDiv.classList.add("details-panel");

  panelDiv.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  const dueDate = document.createElement("input");

  // Create radio inputs
  const priorityLow = document.createElement("input");
  const priorityMed = document.createElement("input");
  const priorityHigh = document.createElement("input");

  // Create radio labels
  const labelLow = document.createElement("label");
  const labelMed = document.createElement("label");
  const labelHigh = document.createElement("label");

  dueDate.type = "date";

  priorityLow.type = "radio";
  priorityMed.type = "radio";
  priorityHigh.type = "radio";

  priorityLow.id = `low-${task.id}`;
  labelLow.htmlFor = `low-${task.id}`;
  labelLow.textContent = "Low:";

  priorityMed.id = `med-${task.id}`;
  labelMed.htmlFor = `med-${task.id}`;
  labelMed.textContent = "Medium:";

  priorityHigh.id = `high-${task.id}`;
  labelHigh.htmlFor = `low-${task.id}`;
  labelHigh.textContent = "High:";

  dueDate.value = task.dueDate || "";

  priorityLow.name = `priority-${task.id}`;
  priorityMed.name = `priority-${task.id}`;
  priorityHigh.name = `priority-${task.id}`;

  priorityLow.checked = task.priority === "low";
  priorityMed.checked = task.priority === "medium";
  priorityHigh.checked = task.priority === "high";

  //real-time even listeners to save data back to task state

  dueDate.addEventListener("change", (e) => {
    task.dueDate = e.target.value;
  });

  priorityLow.addEventListener("change", () => {
    task.priority = "low";
  });
  priorityMed.addEventListener("change", () => {
    task.priority = "medium";
  });
  priorityHigh.addEventListener("change", () => {
    task.priority = "high";
  });

  //   Assemble panel elements

  panelDiv.appendChild(createDescriptionField(task));
  panelDiv.appendChild(document.createElement("br"));
  panelDiv.appendChild(document.createTextNode("Due Date: "));
  panelDiv.appendChild(dueDate);

  labelLow.appendChild(priorityLow);
  panelDiv.appendChild(labelLow);
  labelMed.appendChild(priorityMed);
  panelDiv.appendChild(labelMed);
  labelHigh.appendChild(priorityHigh);
  panelDiv.appendChild(labelHigh);

  return panelDiv;
}

renderTaskList();
