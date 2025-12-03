export default class Project {
  constructor(name) {
    this.id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    this.name = name;
    this.todos = [];
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  removeTodo(todo) {
    this.todos = this.todos.filter(t => t !== todo);
  }

  getTodos() {
    return this.todos;
  }

  getName() {
    return this.name;
  }

  getId() {
    return this.id;
  }

  setName(name) {
    this.name = name;
  }

  clearAllTodos() {
    this.todos = [];
  }

  stringifyProject() {
    return JSON.stringify({
      id: this.id,
      name: this.name,
      todos: this.todos.map(todo => todo.stringifyTodo()),
    });
  }
}
