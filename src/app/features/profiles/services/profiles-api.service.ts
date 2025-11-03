import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Profile } from '../models/profile.interface';
import { Observable } from 'rxjs';
import { ApiResponse } from 'src/app/core/models/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class ProfilesApiService {
  private readonly apiUrl = 'http://localhost:8000/api/profiles';
  constructor(private readonly http: HttpClient) {}

  getProfiles(): Observable<ApiResponse<Profile[]>> {
    return this.http.get<ApiResponse<Profile[]>>(`${this.apiUrl}`);
  }
  getProfileById(id: string): Observable<ApiResponse<Profile>> {
    return this.http.get<ApiResponse<Profile>>(`${this.apiUrl}/${id}`);
  }

  putProfile(product: any): Observable<ApiResponse<Profile>> {
    return this.http.put<ApiResponse<Profile>>(
      `${this.apiUrl}/${product.id}`,
      product
    );
  }

  deleteProfileById(id: string): Observable<ApiResponse<Profile>> {
    return this.http.delete<ApiResponse<Profile>>(`${this.apiUrl}/${id}`);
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
