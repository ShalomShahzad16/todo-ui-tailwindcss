const toggleDarkMode = () => {
  document.documentElement.classList.toggle("dark");
};

const form = document.getElementById("todo-input");
const container = document.getElementById("todo-container");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  container.innerHTML += `<div
          class="todo bg-slate-300 dark:bg-slate-600 rounded-lg p-4 flex justify-between gap-5 items-center shadow-sm"
        >
          <div class="texts">
            <h1
              id="todo-heading"
              class="text-blue-600 font-bold text-3xl dark:text-slate-200 todo-heading"
            >
              ${title}
            </h1>
            <p id="todo-desc" class="text-blue-500 text-lg dark:text-slate-200">
              ${desc}
            </p>
          </div>
          <div class="buttons flex flex-col gap-4">
            <button
              id="completed"
              class="bg-green-400 hover:bg-green-500 text-white h-10 w-28 rounded-md completed-btn"
            >
              Completed
            </button>
            <button
              id="delete"
              class="bg-red-400 hover:bg-red-500 text-white h-10 w-28 rounded-md del-btn"
            >
              Delete
            </button>
          </div>
        </div>`;

  form.reset();
});

container.addEventListener("click", (e) => {
  if (e.target.classList.contains("del-btn")) {
    e.target.closest(".todo").remove();
  }
  if (e.target.classList.contains("completed-btn")) {
    const todo = e.target.closest(".todo");
    const heading = todo.querySelector("h1");
    const desc = todo.querySelector("p");

    heading.classList.toggle("line-through");
    desc.classList.toggle("line-through");
    todo.classList.toggle("opacity-60");
  }
});
