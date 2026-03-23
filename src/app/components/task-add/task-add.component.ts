import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-add.component.html'
})
export class TaskAddComponent {

  task: Task = {
    id: 0,
    title: '',
    description: '',
    dueDate: new Date(),
    status: 'Pending',
    priority: 'Low'
  };

  constructor(private taskService: TaskService, private router: Router) {}

  addTask() {
    if (!this.task.title) {
      alert('Title required!');
      return;
    }

    this.taskService.addTask(this.task);
    alert('Task added!');
    this.router.navigate(['/tasks']);
  }
}