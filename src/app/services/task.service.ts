import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      title: 'Finish Project',
      description: 'Angular midterm',
      dueDate: new Date(),
      status: 'Pending',
      priority: 'High'
    },
    {
      id: 2,
      title: 'Study Routing',
      description: 'Learn child routes',
      dueDate: new Date(),
      status: 'In Progress',
      priority: 'Medium'
    },
    {
      id: 3,
      title: 'Relax',
      description: 'Watch anime',
      dueDate: new Date(),
      status: 'Completed',
      priority: 'Low'
    }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  addTask(task: Task) {
    task.id = this.tasks.length + 1;
    this.tasks.push(task);
  }

  updateTask(task: Task) {
    const index = this.tasks.findIndex(t => t.id === task.id);
    if (index !== -1) this.tasks[index] = task;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  toggleStatus(id: number) {
    const task = this.getTaskById(id);
    if (task) {
      task.status =
        task.status === 'Pending' ? 'Completed' :
        task.status === 'Completed' ? 'In Progress' :
        'Pending';
    }
  }
}