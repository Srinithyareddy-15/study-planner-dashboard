// -------- THEME TOGGLE (Light / Dark) ----------
const themeToggleBtn = document.getElementById("theme-toggle");

function setTheme(isDark) {
    if (isDark) {
        document.body.classList.add("dark");
        themeToggleBtn.textContent = "☀️ Light";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        themeToggleBtn.textContent = "🌙 Dark";
        localStorage.setItem("theme", "light");
    }
}

// Load theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    setTheme(true);
} else {
    setTheme(false);
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
});

// -------- TASKS (with localStorage) ----------
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

function getTasks() {
    const tasksJson = localStorage.getItem("tasks");
    return tasksJson ? JSON.parse(tasksJson) : [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const tasks = getTasks();
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks yet. Add one above ✨</p>";
        return;
    }

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";

        const mainDiv = document.createElement("div");
        mainDiv.className = "task-main";

        const title = document.createElement("div");
        title.className = "task-title";
        title.textContent = task.title;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priorityBadge = document.createElement("span");
        priorityBadge.className = badge $ { task.priority.toLowerCase() };
        priorityBadge.textContent = task.priority;

        const dateSpan = document.createElement("span");
        dateSpan.textContent = task.date ? ` • Due: ${task.date}` : "";

        meta.appendChild(priorityBadge);
        meta.appendChild(dateSpan);

        mainDiv.appendChild(title);
        mainDiv.appendChild(meta);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "btn small";
        completeBtn.textContent = "Done";
        completeBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks(tasks);
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn small";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks(tasks);
            renderTasks();
        });

        actionsDiv.appendChild(completeBtn);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(mainDiv);
        li.appendChild(actionsDiv);

        taskList.appendChild(li);
    });
}

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const titleInput = document.getElementById("task-title");
    const dateInput = document.getElementById("task-date");
    const prioritySelect = document.getElementById("task-priority");

    const title = titleInput.value.trim();
    const date = dateInput.value;
    const priority = prioritySelect.value;

    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    const tasks = getTasks();
    tasks.push({ title, date, priority });
    saveTasks(tasks);
    renderTasks();

    taskForm.reset();
});

// Initial render
renderTasks();

// -------- NOTES ----------
const noteText = document.getElementById("note-text");
const addNoteBtn = document.getElementById("add-note");
const notesContainer = document.getElementById("notes-container");

function getNotes() {
    const notesJson = localStorage.getItem("notes");
    return notesJson ? JSON.parse(notesJson) : [];
}

function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    const notes = getNotes();
    notesContainer.innerHTML = "";

    if (notes.length === 0) {
        notesContainer.innerHTML = "<p>No notes yet. Add something above 📝</p>";
        return;
    }

    notes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note-card";

        const text = document.createElement("p");
        text.textContent = note;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn small";
        deleteBtn.textContent = "X";
        deleteBtn.addEventListener("click", () => {
            const notes = getNotes();
            notes.splice(index, 1);
            saveNotes(notes);
            renderNotes();
        });

        card.appendChild(text);
        card.appendChild(deleteBtn);

        notesContainer.appendChild(card);
    });
}

addNoteBtn.addEventListener("click", () => {
    const text = noteText.value.trim();
    if (!text) {
        alert("Note cannot be empty.");
        return;
    }
    const notes = getNotes();
    notes.push(text);
    saveNotes(notes);
    renderNotes();
    noteText.value = "";
});

// Initial render
renderNotes();

// -------- CONTACT FORM (simple validation) ----------
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
        contactStatus.textContent = "Please fill all the fields.";
        contactStatus.style.color = "red";
        return;
    }

    // Very simple email check
    if (!email.includes("@") || !email.includes(".")) {
        contactStatus.textContent = "Please enter a valid email.";
        contactStatus.style.color = "red";
        return;
    }

    contactStatus.textContent = "Message sent! (Demo only, no backend)";
    contactStatus.style.color = "green";

    contactForm.reset();
});