export default function CreateProject() {
  return `
    <div class="create-project">
      <h2>Create Project</h2>
      <label for="project-name">Project Name</label>
      <input type="text" id="project-name" placeholder="Project Name" />
      <button onclick="todoAppController.addProject(document.getElementById('project-name').value)">Create</button>
    </div>
  `;
}