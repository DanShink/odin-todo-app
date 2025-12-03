import ProjectList from "../models/project-list.js";
import DisplayView from "./display-view.js";
import Project from "../models/project.js";
import Todo from "../models/todo.js";

const defaultProject = new Project("Default Project");;
console.log('defaultProject', defaultProject);
defaultProject.addTodo(new Todo("Default Todo", "Default Description", "2025-01-01", "Low"));


export default class TodoAppController {
  constructor() {
    const savedProjects = localStorage.getItem("projects") ? JSON.parse(localStorage.getItem("projects")) : [defaultProject];
    this.projectList = new ProjectList(savedProjects);
    console.log(this.projectList);
    this.displayView = new DisplayView();
    this.refreshProjects();
  }

  refreshProjects() {
    this.displayView.displayProjects(
      this.projectList.getProjects(), 
      (id) => {
        console.log(`Project ${this.projectList.getProject(id).getName()} clicked`);
        this.changeProjectView(id);
      }
    );
  }

  addProject(project) {
    this.projectList.addProject(project);
    this.refreshProjects();
  }

  removeProject(id) {
    this.projectList.removeProject(id);
    this.refreshProjects();
  }

  displayProject(id) {
    const project = this.projectList.getProject(id);
    this.displayView.displayTodos(project.getTodos());
  }

  getProjects() {
    return this.projectList.getProjects();
  }

  getProject(id) {
    return this.projectList.getProject(id);
  }

  changeProjectView(id) {
    this.displayView.displayTodos(this.projectList.getProject(id).getTodos());
  }

  saveProjects() {

  }
}