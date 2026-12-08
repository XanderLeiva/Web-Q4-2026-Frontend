// @ts-ignore

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { DatePipe } from '@angular/common';
import { TaskItem } from '../../models/task.model';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatButtonModule, MatCardModule, MatSelectModule, DatePipe],
  template: `./task.html`,
  styleUrls: ['./task.css'],
})
export class TaskComponent implements OnInit {
  task: TaskItem[] = [];
  title: string = '';
  description: string = '';
  priority: string = '';

  isCompleted: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private taskService: TaskService,
  ) {}

  ngOnInit() {
    this.loadTask();
  }

  loadTask() {
    this.taskService.getMyTask().subscribe({
      next: (data) => {
        this.task = data;
      },
      error: (err) => {
        this.errorMessage = 'No se pudieron cargar las tareas';
      },
    });
  }
  onCreate(): void {
    if (this.title.trim()) {
      this.errorMessage = 'El titulo no puede estar vacio';
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';

    this.taskService
      .create({
        title: this.title,
        description: this.description,
        priority: this.priority,
      })
      .subscribe({
        next: (newTask) => {
          this.task = [...this.task, newTask];
          ((this.title = ''), (this.description = ''), (this.priority = ''));
        },
        error: (err) => {
          this.errorMessage = 'No se pudo crear la tarea';
          this.isLoading = false;
        },
      });
  }
  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

