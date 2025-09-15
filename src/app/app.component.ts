import { NgFor, NgClass} from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

export interface TodoItem {
  id: number,
  task: string,
  completed: boolean
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgFor, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  todoList: TodoItem [] = [];
  newTask: string='';

  addTask():void {
    if(this.newTask.trim() !== '') {
      const newTodoItem: TodoItem = {
        id: Date.now(),
        task: this.newTask,
        completed: false
      }

      this.todoList.push(newTodoItem)
      this.newTask = ''
    }
  }

  taskCompleted(index: number): void {
    this.todoList[index].completed = !this.todoList[index].completed;
  }
  deleteTask(id: number): void {
    this.todoList = this.todoList.filter(item => item.id !== id)
  }
}
