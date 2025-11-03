import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.interface';
import { ApiResponse } from 'src/app/core/models/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class UsersApiService {
  private readonly apiUrl = 'http://localhost:8000/api/users';
  constructor(private readonly http: HttpClient) {}

  getUsers(): Observable<ApiResponse<User[]>> {
    return this.http.get<ApiResponse<User[]>>(`${this.apiUrl}`);
  }

  register(body: FormData): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}`, body);
  }

  downloadExcel() {
    return this.http.get(`${this.apiUrl}/export/excel`, {
      responseType: 'blob',
    });
  }

  downloadPdf(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/pdf`, {
      responseType: 'blob',
    });
  }
}
