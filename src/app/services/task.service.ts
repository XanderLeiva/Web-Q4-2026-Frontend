import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskDto, TaskItem } from '../models/task.model';
import { AuthService} from './auth.service';
import { LoginResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = 'http://localhost:5163/api/Task';

  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  create(dto: TaskDto): Observable<TaskItem> {
    return this.http.post<TaskItem>(this.apiUrl, dto, {
      headers: this.getHeaders()
    });
  }

  getMyTask(): Observable<TaskItem[]> {
    return this.http.post<TaskItem[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }
}
