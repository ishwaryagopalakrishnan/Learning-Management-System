const courses = [
  {
    title: "UX Research Studio",
    category: "design",
    mentor: "Asha Raman",
    lessons: 18,
    progress: 72,
    accentA: "#1aa59a",
    accentB: "#3973f7"
  },
  {
    title: "Growth Analytics Lab",
    category: "data",
    mentor: "Dev Mehta",
    lessons: 24,
    progress: 58,
    accentA: "#7c5cff",
    accentB: "#1aa59a"
  },
  {
    title: "Product Strategy Sprint",
    category: "business",
    mentor: "Nora Shah",
    lessons: 15,
    progress: 84,
    accentA: "#ff6b5f",
    accentB: "#f8c14a"
  },
  {
    title: "Design Systems Pro",
    category: "design",
    mentor: "Rehan Das",
    lessons: 21,
    progress: 46,
    accentA: "#3973f7",
    accentB: "#f8c14a"
  },
  {
    title: "Data Storytelling",
    category: "data",
    mentor: "Mira Iyer",
    lessons: 16,
    progress: 66,
    accentA: "#1aa59a",
    accentB: "#ff6b5f"
  },
  {
    title: "Founder Finance Basics",
    category: "business",
    mentor: "Kabir Sen",
    lessons: 12,
    progress: 38,
    accentA: "#f8c14a",
    accentB: "#7c5cff"
  }
];

const courseGrid = document.querySelector("#courseGrid");
const searchInput = document.querySelector("#courseSearch");
const filterButtons = document.querySelectorAll("[data-filter]");
const taskList = document.querySelector("#taskList");
const taskProgress = document.querySelector("#taskProgress");
const taskPill = document.querySelector("#taskPill");
const progressRing = document.querySelector(".progress-ring");
const modal = document.querySelector("#lessonModal");
const toast = document.querySelector("#toast");
const sidebar = document.querySelector(".sidebar");

let activeFilter = "all";
let toastTimer;

function renderCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleCourses = courses.filter((course) => {
    const matchesFilter = activeFilter === "all" || course.category === activeFilter;
    const searchable = `${course.title} ${course.mentor} ${course.category}`.toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  courseGrid.innerHTML = visibleCourses.map((course) => `
    <article class="course-card" style="--course-a: ${course.accentA}; --course-b: ${course.accentB}">
      <div class="course-art" aria-hidden="true"></div>
      <div class="course-meta">
        <span>${course.category}</span>
        <span>${course.lessons} lessons</span>
      </div>
      <div>
        <strong>${course.title}</strong>
        <small>Mentor: ${course.mentor}</small>
      </div>
      <div class="course-progress" aria-label="${course.progress}% complete">
        <span style="--value: ${course.progress}%"></span>
      </div>
      <button class="secondary-button open-course" type="button" data-course="${course.title}">Open course</button>
    </article>
  `).join("");

  if (!visibleCourses.length) {
    courseGrid.innerHTML = `<p class="chart-note">No courses match that search yet.</p>`;
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateTasks() {
  const tasks = [...taskList.querySelectorAll("input")];
  const done = tasks.filter((task) => task.checked).length;
  const percent = Math.round((done / tasks.length) * 100);
  taskProgress.textContent = `${percent}%`;
  taskPill.textContent = `${done} of ${tasks.length} done`;
  progressRing.style.setProperty("--progress", percent);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderCourses();
  });
});

searchInput.addEventListener("input", renderCourses);

courseGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".open-course");
  if (!button) return;
  document.querySelector("#modalTitle").textContent = button.dataset.course;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

document.querySelector("#continueButton").addEventListener("click", () => {
  document.querySelector("#modalTitle").textContent = "UX Research Studio";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

document.querySelector("#closeModal").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

document.querySelector("#completeLesson").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  showToast("Lesson completed. Your progress has been updated.");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

taskList.addEventListener("change", updateTasks);

document.querySelector("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark mode enabled." : "Light mode enabled.");
});

document.querySelector("#menuButton").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});

document.querySelectorAll(".timeline-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".timeline-item").forEach((entry) => entry.classList.remove("active"));
    item.classList.add("active");
    showToast(`${item.querySelector("strong").textContent} selected.`);
  });
});

document.querySelectorAll(".bar").forEach((bar) => {
  bar.addEventListener("click", () => {
    document.querySelectorAll(".bar").forEach((item) => item.classList.remove("active"));
    bar.classList.add("active");
    document.querySelector("#chartNote").textContent = `${bar.dataset.skill} is trending up based on weekly quiz, project, and attendance signals.`;
  });
});

document.querySelector("#addPost").addEventListener("click", () => {
  const discussionList = document.querySelector("#discussionList");
  const post = document.createElement("article");
  post.innerHTML = `
    <span>CO</span>
    <div>
      <strong>Course Ops</strong>
      <p>New reflection prompt added: What would you change in your learning workflow this week?</p>
    </div>
  `;
  discussionList.prepend(post);
  showToast("Discussion prompt added.");
});

document.querySelector("#coachButton").addEventListener("click", () => {
  showToast("Focus sprint started: 14 minutes, one task, no context switching.");
});

document.querySelector("#openPlanner").addEventListener("click", () => {
  document.querySelector("#calendar").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderCourses();
updateTasks();
