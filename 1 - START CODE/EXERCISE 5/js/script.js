// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  // TODO
  const newTask = {};

  //  2- Set the description from the text field
  // TODO
  const descriptionInput = document.getElementById("description");
  newTask.description = descriptionInput.value;
  // 3- Set the priority from select field
  // TODO
  const prioritySelect = document.getElementById("priority");
  newTask.priority = prioritySelect.value === "Low" ? 0 : 1;

  // 4- Add the new object to the array
  // TODO
  tasks.push(newTask);

  descriptionInput.value = "";
  prioritySelect.value = "High";

  displayTasks(tasks);
  console.log(tasks);


  function displayTasks(tasks) {

  let taskContainer = document.getElementById("taskContainer");
  if (!taskContainer) {
    taskContainer = document.createElement("div");
    taskContainer.id = "taskContainer";
    // Insert below the form
    const form = document.querySelector("form");
    form.parentNode.insertBefore(taskContainer, form.nextSibling);
  }

  taskContainer.innerHTML = ""; // Clear previous tasks

  // Create boxes for each task
  tasks.forEach(task => {
    const taskBox = document.createElement("div");
    taskBox.textContent = task.description;

    // Styling for the box
    taskBox.style.padding = "10px";
    taskBox.style.margin = "5px 0";
    taskBox.style.borderRadius = "5px";
    taskBox.style.fontWeight = "bold";
    taskBox.style.color = "white";
    taskBox.style.backgroundColor = task.priority === 0 ? "gray" : "red";
    taskBox.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";

    taskContainer.appendChild(taskBox);
  });

}
function createFilterButtons() {
    let buttonContainer = document.getElementById("filterButtons");
    if (!buttonContainer) {
      buttonContainer = document.createElement("div");
      buttonContainer.id = "filterButtons";
      buttonContainer.style.margin = "10px 0";
      buttonContainer.style.display = "flex";
      buttonContainer.style.gap = "5px";

      const form = document.querySelector("form");
      form.parentNode.insertBefore(buttonContainer, form.nextSibling);
    }

    buttonContainer.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.textContent = "All Tasks";
    allBtn.addEventListener("click", () => displayTasks(tasks));
    buttonContainer.appendChild(allBtn);

    const importantBtn = document.createElement("button");
    importantBtn.textContent = "Important Tasks";
    importantBtn.addEventListener("click", () => {
      const importantTasks = tasks.filter(task => task.priority === 1);
      displayTasks(importantTasks);
    });
    buttonContainer.appendChild(importantBtn);

    const notImportantBtn = document.createElement("button");
    notImportantBtn.textContent = "Not Important Tasks";
    notImportantBtn.addEventListener("click", () => {
      const lowTasks = tasks.filter(task => task.priority === 0);
      displayTasks(lowTasks);
    });
    buttonContainer.appendChild(notImportantBtn);
  }
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
document.getElementById("addButton").addEventListener("click", addItem);

// Create filter buttons immediately
createFilterButtons();


displayTasks(tasks);
