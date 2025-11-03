import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';
import { ApiResponse } from 'src/app/core/models/api-response.interface';
interface JwtPayload {
  sub: number;
  name: string;
  email: string;
  roles?: string[];
  sections?: string[];
  exp?: number;
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'token';
  private readonly baseUrl = 'http://localhost:8000/api/auth';

  constructor(private readonly http: HttpClient) {}

  /**
   * Auth user 
   * @param body 
   * @returns 
   */
  login(body: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/login`, body);
  }

  recover(email: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/recover/${email}`);
  }

  /**
   * Sign up user
   * @param body 
   * @returns 
   */
  register(body: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/register`, body);
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getDecodedToken(): JwtPayload | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<JwtPayload>(token);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  hasAccessToSection(section: string): boolean {
    const decoded = this.getDecodedToken();
    return decoded?.sections?.includes(section) ?? false;
  }

  hasRole(role: string): boolean {
    const decoded = this.getDecodedToken();
    return decoded?.roles?.includes(role) ?? false;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
