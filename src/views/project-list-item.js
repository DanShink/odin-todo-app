export default function ProjectListItem(name, id, onProjectClick) {
  const projectListItem = document.createElement("div");
  projectListItem.classList.add("project-list-item");
  projectListItem.setAttribute("data-project-id", id);
  projectListItem.innerHTML = `
    <h3>${name}</h3>
  `;
  
  // Add click event listener if callback is provided
  if (onProjectClick) {
    projectListItem.addEventListener("click", () => {
      onProjectClick(id);
    });
    projectListItem.style.cursor = "pointer";
  }
  
  return projectListItem;
}