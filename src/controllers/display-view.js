import ProjectListItem from "../views/project-list-item.js";

export default class DisplayView {
  constructor() {
    this.projectsContainer = document.querySelector(".project-list");
    this.todosContainer = document.querySelector(".todo-list");
  }

  displayProjects(projects, onProjectClick) {
    this.projectsContainer.innerHTML = "";
    projects.forEach(project => {
      const projectListItem = ProjectListItem(project.getName(), project.getId(), onProjectClick);
      this.projectsContainer.appendChild(projectListItem);
    });
  }

  displayTodos(todos) {
    this.todosContainer.innerHTML = "";
    todos.forEach(todo => {
      const todoElement = document.createElement("div");
      todoElement.classList.add("todo");
      todoElement.innerHTML = `
        <h3>${todo.title}</h3>
      `;
      this.todosContainer.appendChild(todoElement);
    });
  }

}
