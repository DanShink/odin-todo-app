import "./styles.css";
import Content from "./views/content.js";
import TodoAppController from "./controllers/todo-app-controller.js";

function InitializeApp() {
  console.log("Initializing app...");
  const content = Content();
  document.querySelector("header").after(content);
  const todoAppController = new TodoAppController();
}

InitializeApp();