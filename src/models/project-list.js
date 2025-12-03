import Project from "./project.js";

export default class ProjectList {
  constructor(projects = [new Project("Default Project")]) {
    this.projects = projects;
  }

  addProject(project) {
    this.projects.push(project);
  }

  removeProject(id) {
    this.projects = this.projects.filter(project => project.id !== id);
  }

  getProjects() {
    return this.projects;
  }

  getProject(id) {
    return this.projects.find(project => project.id === id);
  }

  setProjects(projects) {
    this.projects = projects;
  }

  stringifyProjectList() {
    return JSON.stringify({
      projects: this.projects.map(project => project.stringifyProject()),
    });
  }
}