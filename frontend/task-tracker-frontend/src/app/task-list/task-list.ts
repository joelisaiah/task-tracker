import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../task';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  allTasks: Task[] = [];
  pagedTasks: Task[] = [];

  searchTerm = '';
  statusFilter = 'All';
  priorityFilter = 'All';

  pendingCount = 0;
  doneCount = 0;

  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  deleteTarget: Task | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(tasks => {
      this.allTasks = tasks;
      this.pendingCount = this.allTasks.filter(t => !t.is_done).length;
      this.doneCount = this.allTasks.filter(t => t.is_done).length;
      this.applyFilters();
    });
  }

  applyFilters() {
    const filtered = this.allTasks.filter(t => {
      const statusOk = this.statusFilter === 'All'
        || (this.statusFilter === 'Pending' && !t.is_done)
        || (this.statusFilter === 'Done' && t.is_done);
      const priorityOk = this.priorityFilter === 'All' || t.priority === this.priorityFilter;
      const searchOk = !this.searchTerm.trim()
        || t.title.toLowerCase().includes(this.searchTerm.trim().toLowerCase());
      return statusOk && priorityOk && searchOk;
    });

    this.totalPages = Math.max(1, Math.ceil(filtered.length / this.pageSize));
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }

    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedTasks = filtered.slice(start, start + this.pageSize);
  }

  onFilterChange() {
    this.currentPage = 1;
    this.applyFilters();
  }

  onSearchChange() {
    this.currentPage = 1;
    this.applyFilters();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.applyFilters();
  }

  toggleDone(task: Task) {
  const updated: Task = { ...task, is_done: !task.is_done };
  this.taskService.updateTask(task.id!, updated).subscribe(() => this.loadTasks());
}

  confirmDelete(task: Task) {
    this.deleteTarget = task;
  }

  cancelDelete() {
    this.deleteTarget = null;
  }

  deleteConfirmed() {
    if (!this.deleteTarget) {
      return;
    }
    this.taskService.deleteTask(this.deleteTarget.id!).subscribe(() => {
      this.deleteTarget = null;
      this.loadTasks();
    });
  }
}