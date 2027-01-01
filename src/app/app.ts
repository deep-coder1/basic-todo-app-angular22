import { Component, computed, effect, signal } from '@angular/core';
interface Todo {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  // templateUrl: './app.html',
  template: `
    <h1>To-do ({{ left() }} left)</h1>
    <input #box placeholder="New task" (keyup.enter)="add(box)" />
    <button (click)="add(box)">Add task</button>
  `,
})
export class App {
  protected readonly title = signal('todo-app');

  todos = signal<Todo[]>(JSON.parse(localStorage.getItem('todos') ?? '[]'));
  left = computed(() => this.todos().filter((t) => !t.done).length);

  constructor() {
    effect(() => localStorage.setItem('todos', JSON.stringify(this.todos())));
  }

  add(box: HTMLInputElement) {
    const title = box.value.trim();
    if (!title) return;
    this.todos.update((list) => [...list, { id: Date.now(), title, done: false }]);
    box.value = '';
  }

  toggle(id: number) {
    this.todos.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
}

