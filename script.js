const addTskBtn = document.getElementById("addTskBtn");
const taskInput = document.getElementById("taskInput");
const taskListDiv = document.getElementById("taskListDiv");
// const detailsPanel = document.getElementById("detailsPanel");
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
    }

    taskListDiv.appendChild(div);
  });
}

// DETAILS PANEL MINI-MODULES ////////////////////

// // Create Description Field
function createDescriptionField(task) {
  const descripPanelDiv = document.createElement("div");

  const descrip = document.createElement("input");
  descrip.type = "text";
  descrip.value = task.description || "";

  descrip.addEventListener("input", (e) => {
    task.description = e.target.value;
  });

  descripPanelDiv.appendChild(document.createTextNode("Description: "));
  descripPanelDiv.appendChild(descrip);

  return descripPanelDiv;
}

// Create Due Date Field
function createDueDateField(task) {
  const dueDatePanelDiv = document.createElement("div");

  const dueDate = document.createElement("input");
  dueDate.type = "date";
  dueDate.value = task.dueDate || "";

  dueDate.addEventListener("change", (e) => {
    task.dueDate = e.target.value;
  });

  dueDatePanelDiv.appendChild(document.createTextNode("Due Date: "));
  dueDatePanelDiv.appendChild(dueDate);
  return dueDatePanelDiv;
}

// Create Radio Proirity Input Fields
function createPriorityField(task) {
  const priorityInputDiv = document.createElement("div");

  // Create radio inputs
  const priorityLow = document.createElement("input");
  const priorityMed = document.createElement("input");
  const priorityHigh = document.createElement("input");

  // Create radio labels
  const labelLow = document.createElement("label");
  const labelMed = document.createElement("label");
  const labelHigh = document.createElement("label");

  // Radio type
  priorityLow.type = "radio";
  priorityMed.type = "radio";
  priorityHigh.type = "radio";

  // Radio Low
  priorityLow.id = `low-${task.id}`;
  labelLow.htmlFor = `low-${task.id}`;
  labelLow.textContent = "Low:";

  // Radio Med
  priorityMed.id = `med-${task.id}`;
  labelMed.htmlFor = `med-${task.id}`;
  labelMed.textContent = "Medium:";

  // Radio High
  priorityHigh.id = `high-${task.id}`;
  labelHigh.htmlFor = `low-${task.id}`;
  labelHigh.textContent = "High:";

  // Radio Name
  priorityLow.name = `priority-${task.id}`;
  priorityMed.name = `priority-${task.id}`;
  priorityHigh.name = `priority-${task.id}`;

  priorityLow.checked = task.priority === "low";
  priorityMed.checked = task.priority === "medium";
  priorityHigh.checked = task.priority === "high";

  //Real-time even listeners to save data back to task state
  priorityLow.addEventListener("change", () => {
    task.priority = "low";
  });
  priorityMed.addEventListener("change", () => {
    task.priority = "medium";
  });
  priorityHigh.addEventListener("change", () => {
    task.priority = "high";
  });

  // Append it all 
  labelLow.appendChild(priorityLow);
  priorityInputDiv.appendChild(labelLow);
  labelMed.appendChild(priorityMed);
  priorityInputDiv.appendChild(labelMed);
  labelHigh.appendChild(priorityHigh);
  priorityInputDiv.appendChild(labelHigh);

  return priorityInputDiv;
}

// // Details Panel
function createDetailsPanel(task) {
  const panelDiv = document.createElement("div");
  panelDiv.classList.add("details-panel");

  panelDiv.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  //   Assemble panel elements
  
  // // Description Field
  panelDiv.appendChild(createDescriptionField(task));
  // panelDiv.appendChild(document.createElement("br"));
  
  // // DueDate
  panelDiv.appendChild(createDueDateField(task));

  // Radio Priority Inputs
  panelDiv.appendChild(createPriorityField(task))


  return panelDiv;
}

renderTaskList();
