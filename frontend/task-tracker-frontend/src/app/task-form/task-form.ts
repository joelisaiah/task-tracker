import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  @Output() taskAdded = new EventEmitter<void>();

  title = '';
  description = '';
  due_date = '';
  priority: 'Low' | 'Medium' | 'High' | '' = '';

  errors: { title?: string; due_date?: string; priority?: string } = {};

  constructor(private taskService: TaskService) {}

  private validate(): boolean {
    this.errors = {};
    if (!this.title.trim()) {
      this.errors.title = 'Title is required';
    }
    if (!this.due_date) {
      this.errors.due_date = 'Due date is required';
    }
    if (!this.priority) {
      this.errors.priority = 'Priority is required';
    }
    return Object.keys(this.errors).length === 0;
  }

  submit() {
    if (!this.validate()) {
      return;
    }
    const newTask: Task = {
      title: this.title.trim(),
      description: this.description || undefined,
      due_date: this.due_date,
      priority: this.priority as 'Low' | 'Medium' | 'High',
      is_done: false
    };
    this.taskService.createTask(newTask).subscribe(() => {
      this.title = '';
      this.description = '';
      this.due_date = '';
      this.priority = '';
      this.errors = {};
      this.taskAdded.emit();
    });
  }
}