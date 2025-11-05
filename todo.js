var TodoList = /** @class */ (function () {
    function TodoList() {
        this.todos = [];
        this.nextId = 1;
    }
    TodoList.prototype.addTodo = function (title) {
        var newTodo = { id: this.nextId++, title: title, completed: false };
        this.todos.push(newTodo);
        return newTodo;
    };
    TodoList.prototype.editTodo = function (id, newTitle) {
        for (var i = 0; i < this.todos.length; i++) {
            if (this.todos[i].id === id) {
                this.todos[i].title = newTitle;
                break;
            }
        }
    };
    TodoList.prototype.removeTodo = function (id) {
        var newTodos = [];
        for (var i = 0; i < this.todos.length; i++) {
            if (this.todos[i].id !== id)
                newTodos.push(this.todos[i]);
        }
        this.todos = newTodos;
    };
    TodoList.prototype.toggleTodo = function (id) {
        for (var i = 0; i < this.todos.length; i++) {
            if (this.todos[i].id === id) {
                this.todos[i].completed = !this.todos[i].completed;
                break;
            }
        }
    };
    TodoList.prototype.getTodos = function () {
        return this.todos;
    };
    return TodoList;
}());
