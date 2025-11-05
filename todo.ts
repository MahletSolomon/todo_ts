interface TodoItem {
  id: number
  title: string
  completed: boolean
}

class TodoList {
  private todos: TodoItem[] = []
  private nextId: number = 1

  addTodo(title: string): TodoItem {
    const newTodo: TodoItem = { id: this.nextId++, title, completed: false }
    this.todos.push(newTodo)
    return newTodo
  }

  editTodo(id: number, newTitle: string): void {
    for (let i = 0; i < this.todos.length; i++) {
      if (this.todos[i].id === id) {
        this.todos[i].title = newTitle
        break
      }
    }
  }

  removeTodo(id: number): void {
    const newTodos: TodoItem[] = []
    for (let i = 0; i < this.todos.length; i++) {
      if (this.todos[i].id !== id) newTodos.push(this.todos[i])
    }
    this.todos = newTodos
  }

  toggleTodo(id: number): void {
    for (let i = 0; i < this.todos.length; i++) {
      if (this.todos[i].id === id) {
        this.todos[i].completed = !this.todos[i].completed
        break
      }
    }
  }

  getTodos(): TodoItem[] {
    return this.todos
  }
}
