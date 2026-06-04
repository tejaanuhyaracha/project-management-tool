const API = "http://localhost:5000/projects";

let currentProjectId = null;

// Load projects on page start
window.onload = () => {
  loadProjects();
};

// CREATE project
async function addProject() {
  const name = document.getElementById("projectInput").value;

  if (!name) return alert("Enter project name");

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name })
  });

  document.getElementById("projectInput").value = "";

  loadProjects();
}

// GET projects
async function loadProjects() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("projectsList");
  container.innerHTML = "";

  data.forEach(project => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3 onclick="selectProject('${project._id}', '${project.name}')">
        ${project.name}
      </h3>
    `;

    container.appendChild(div);
  });
}

// SELECT project
function selectProject(id, name) {
  currentProjectId = id;
  document.getElementById("currentProject").innerText = name;
}

// ADD TASK (frontend only for now)
function addTask() {
  const task = document.getElementById("taskInput").value;
  const date = document.getElementById("dueDate").value;

  if (!currentProjectId) {
    alert("Select a project first");
    return;
  }

  if (!task) return alert("Enter task");

  const taskCard = document.createElement("div");
  taskCard.innerHTML = `
    <p><b>${task}</b></p>
    <small>${date}</small>
  `;

  document.getElementById("todo").appendChild(taskCard);

  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";
}