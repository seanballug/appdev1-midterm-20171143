import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-edit.component.html'
})
export class TaskEditComponent {

  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private router: Router
  ) {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);
  }

  updateTask() {
    if (this.task) {
      this.taskService.updateTask(this.task);
      alert('Updated!');
      this.router.navigate(['/tasks', this.task.id, 'info']);
    }
  }
}