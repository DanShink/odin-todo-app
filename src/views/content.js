import ProjectList from "./project-list.js";
import ProjectContent from "./project-content.js";

export default function Content() {
  const content = document.createElement("div");
  content.classList.add("content");
  content.innerHTML = `
    <div class="projects-container">
      ${ProjectList()}
    </div>
    <div class="todos-container">
      ${ProjectContent()}
    </div>
    <dialog class="create-project-dialog">
      ${CreateProject()}
    </dialog>
  `;
  return content;
}