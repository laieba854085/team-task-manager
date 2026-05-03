const API = "http://localhost:5000/api";

const el = (id) => document.getElementById(id);

const apiRequest = async (path, options = {}) => {
  const headers = {
    ...(options.headers || {}),
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = token;
  }

  const response = await fetch(API + path, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || data.message || "Request failed");
  }

  return data;
};

// Signup
async function signup(event) {
  event.preventDefault();

  try {
    await apiRequest("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: el("name").value,
        email: el("email").value,
        password: el("password").value,
        role: el("role").value,
      }),
    });

    alert("Signup successful");
  } catch (err) {
    alert(err.message);
  }
}

// Login
async function login(event) {
  event.preventDefault();

  try {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: el("loginEmail").value,
        password: el("loginPassword").value,
      }),
    });

    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } catch (err) {
    alert(err.message);
  }
}

// Create Project
async function createProject() {
  try {
    await apiRequest("/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: el("projectName").value,
        description: el("projectDescription").value,
      }),
    });

    el("projectName").value = "";
    el("projectDescription").value = "";
    await loadProjects();
  } catch (err) {
    alert(err.message);
  }
}

// Load Projects
async function loadProjects() {
  const projectList = el("projectList");
  const projectSelect = el("projectId");

  if (!projectList && !projectSelect) {
    return;
  }

  try {
    const data = await apiRequest("/projects");

    if (projectList) {
      projectList.innerHTML = "";

      data.forEach((project) => {
        const li = document.createElement("li");
        li.innerText = `${project.name} - ${project.status}`;
        projectList.appendChild(li);
      });
    }

    if (projectSelect) {
      projectSelect.innerHTML = '<option value="">Select project</option>';

      data.forEach((project) => {
        const option = document.createElement("option");
        option.value = project._id;
        option.textContent = project.name;
        projectSelect.appendChild(option);
      });
    }
  } catch (err) {
    if (projectList) {
      projectList.innerHTML = `<li>${err.message}</li>`;
    }
  }
}

// Create Task
async function createTask() {
  try {
    await apiRequest("/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: el("title").value,
        assignedTo: el("assignedTo").value,
        projectId: el("projectId") ? el("projectId").value : "",
      }),
    });

    el("title").value = "";
    el("assignedTo").value = "";
    if (el("projectId")) {
      el("projectId").value = "";
    }

    await loadTasks();
  } catch (err) {
    alert(err.message);
  }
}

// Load Tasks
async function loadTasks() {
  const taskList = el("taskList");

  if (!taskList) {
    return;
  }

  try {
    const data = await apiRequest("/tasks");

    taskList.innerHTML = "";

    data.forEach((task) => {
      const li = document.createElement("li");
      li.innerText = `${task.title} - ${task.status}${task.projectId ? ` - Project: ${task.projectId}` : ""}`;
      taskList.appendChild(li);
    });
  } catch (err) {
    taskList.innerHTML = `<li>${err.message}</li>`;
  }
}

if (el("projectList") || el("projectId")) {
  loadProjects();
}

if (el("taskList")) {
  loadTasks();
}