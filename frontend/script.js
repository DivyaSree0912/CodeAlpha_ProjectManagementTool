const API_URL = "http://localhost:5000";

function showToast(message){

    const toast =
        document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

async function createProject() {

    const title =
        document.getElementById("projectTitle").value;

    const description =
        document.getElementById("projectDescription").value;

    if (!title || !description) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/api/projects/create`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    description
                })
            }
        );

        const data = await response.json();

        showToast(data.message);

        document.getElementById("projectTitle").value = "";
        document.getElementById("projectDescription").value = "";

        loadProjects();

    } catch (error) {
        console.log(error);
    }
}

async function createTask(projectId) {

    const title =
        document.getElementById(
            `taskTitle-${projectId}`
        ).value;

    const description =
        document.getElementById(
            `taskDescription-${projectId}`
        ).value;

    if (!title) {
        alert("Task title required");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/api/tasks/create`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    description,
                    projectId
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        loadProjects();

    } catch (error) {
        console.log(error);
    }
}

async function updateTaskStatus(
    taskId,
    status
) {

    try {

        await fetch(
            `${API_URL}/api/tasks/update/${taskId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status
                })
            }
        );

        loadProjects();

    } catch (error) {
        console.log(error);
    }
}

async function deleteTask(taskId){

    const confirmDelete =
        confirm("Delete this task?");

    if(!confirmDelete){
        return;
    }

    try{

        const response = await fetch(
            `${API_URL}/api/tasks/delete/${taskId}`,
            {
                method:"DELETE"
            }
        );

        const data = await response.json();

        alert(data.message);

        loadProjects();

    }catch(error){
        console.log(error);
    }
}

async function deleteProject(projectId){

    const confirmDelete =
        confirm("Delete this project?");

    if(!confirmDelete){
        return;
    }

    try{

        const response = await fetch(
            `${API_URL}/api/projects/delete/${projectId}`,
            {
                method:"DELETE"
            }
        );

        const data = await response.json();

        alert(data.message);

        loadProjects();

    }catch(error){
        console.log(error);
    }
}


function getStatusBadge(status){

    if(status === "Completed"){
        return "status-completed";
    }

    if(status === "In Progress"){
        return "status-progress";
    }

    return "status-todo";
}

function toggleBoardView(){

    boardView = !boardView;

    loadProjects();
}
async function loadProjects() {

    try {

        const response = await fetch(
            `${API_URL}/api/projects`
        );

        const allProjects = await response.json();

        const searchValue =
            document
            .getElementById("searchProject")
            ?.value
            .toLowerCase() || "";

        const statusFilter =
            document
            .getElementById("statusFilter")
            ?.value || "All";

        console.log("Selected Filter:", statusFilter);

        const projects = allProjects.filter(project =>
            project.title
            .toLowerCase()
            .includes(searchValue)
        );

        document.getElementById(
            "projectCount"
        ).innerText = projects.length;

        const container =
            document.getElementById("projectsContainer");

        container.innerHTML = "";
        if(projects.length === 0){

            container.innerHTML = `
                <div class="empty-state">
                    <h2>📁 No Projects Yet</h2>
                    <p>Create your first project to get started.</p>
                </div>
            `;

            return;
        }

        // 🔥 FIX: correct global counters
        let totalTasks = 0;
        let completedTasks = 0;
        let progressTasks = 0;
        let todoTasks = 0;

        for (const project of projects) {

            const taskResponse = await fetch(
                `${API_URL}/api/tasks/project/${project._id}`
            );

            const tasks = await taskResponse.json();

            totalTasks += tasks.length;

            const totalProjectTasks = tasks.length;

            const completedProjectTasks =
                tasks.filter(t => t.status === "Completed").length;

            const remainingProjectTasks =
                totalProjectTasks - completedProjectTasks;

            const progressPercentage =
                tasks.length > 0
                    ? Math.round((completedProjectTasks / tasks.length) * 100)
                    : 0;

            let tasksHTML = "";


            tasks
            .filter(task =>
                statusFilter === "All" ||
                task.status === statusFilter
            )
            .forEach(task => {

                // 🔥 FIX: correct counters per task
                if (task.status === "Completed") {
                    completedTasks++;
                } else if (task.status === "In Progress") {
                    progressTasks++;
                } else {
                    todoTasks++;
                }

                tasksHTML += `
                <div class="task">

                    <div class="task-info">

                        <h4>${task.title}</h4>
                        <p>${task.description || "No description"}</p>

                    </div>

                    <div class="task-right">

                        <span class="${getStatusBadge(task.status)}">
                            ${task.status}
                        </span>

                        <select
                            onchange="updateTaskStatus('${task._id}', this.value)"
                        >
                            <option ${task.status === "To Do" ? "selected" : ""}>To Do</option>
                            <option ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
                            <option ${task.status === "Completed" ? "selected" : ""}>Completed</option>
                        </select>

                        <!-- EDIT BUTTON -->
                        <button
                            class="edit-btn"
                            onclick="editTask(
                                '${task._id}',
                                \`${task.title}\`,
                                \`${task.description || ""}\`
                            )"
                        >
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteTask('${task._id}')"
                        >
                            Delete
                        </button>

                    </div>

                </div>
                `;
            });

            container.innerHTML += `
            
            <div class="project-card">

                <div class="project-header">

                    <h2>${project.title}</h2>

                    <button
                        class="delete-project-btn"
                        onclick="deleteProject('${project._id}')"
                    >
                        Delete Project
                    </button>

                </div>

                <p>${project.description}</p>

                <div class="project-stats">

                    <span>Total: ${totalProjectTasks}</span>
                    <span>Completed: ${completedProjectTasks}</span>
                    <span>Remaining: ${remainingProjectTasks}</span>

                </div>

                <div class="progress-section">

                    <p>Progress: ${progressPercentage}%</p>

                    <div class="progress-bar">
                        <div
                            class="progress-fill"
                            style="width:${progressPercentage}%"
                        ></div>
                    </div>

                </div>

                <h3>Tasks</h3>

                <input
                    type="text"
                    id="taskTitle-${project._id}"
                    placeholder="Task Title"
                />

                <input
                    type="text"
                    id="taskDescription-${project._id}"
                    placeholder="Task Description"
                />

                <button onclick="createTask('${project._id}')">
                    Add Task
                </button>

                ${tasksHTML}

            </div>
            
            `;
        }

        document.getElementById("completedCount").innerText = completedTasks;
        document.getElementById("progressCount").innerText = progressTasks;
        document.getElementById("todoCount").innerText = todoTasks;

    } catch (error) {
        console.log(error);
    }
}


// ✅ FIXED EDIT TASK (safe version)
async function editTask(taskId, currentTitle, currentDescription) {

    const title = prompt("Edit Task Title", currentTitle);
    if (!title) return;

    const description = prompt("Edit Task Description", currentDescription);

    try {

        const response = await fetch(
            `${API_URL}/api/tasks/edit/${taskId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    description
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        loadProjects();

    } catch (error) {
        console.log(error);
    }
}

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    const btn =
        document.getElementById("themeToggle");

    const isDark =
        document.body.classList.contains("dark-mode");

    if(isDark){
        btn.innerText = "☀️ Light Mode";
        localStorage.setItem("theme","dark");
    }
    else{
        btn.innerText = "🌙 Dark Mode";
        localStorage.setItem("theme","light");
    }
}

const savedTheme =
    localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

    const btn =
        document.getElementById("themeToggle");

    if(btn){
        btn.innerText = "☀️ Light Mode";
    }
}

loadProjects();