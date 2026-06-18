import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = 'http://localhost:8000/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(statusFilter?: string, priorityFilter?: string): Observable<Task[]> {
    let url = `${this.baseUrl}/`;
    const params: string[] = [];
    if (statusFilter && statusFilter !== 'All') {
      params.push(`status=${statusFilter.toLowerCase()}`);
    }
    if (priorityFilter && priorityFilter !== 'All') {
      params.push(`priority=${priorityFilter}`);
    }
    if (params.length) {
      url += `?${params.join('&')}`;
    }
    return this.http.get<Task[]>(url);
  }

  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/create/`, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${id}/update/`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/delete/`);
  }
}