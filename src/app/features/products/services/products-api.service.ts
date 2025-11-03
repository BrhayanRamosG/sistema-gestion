import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.interface';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from 'src/app/core/models/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductsApiService {
  private readonly apiUrl = 'http://localhost:8000/api/products';
  constructor(private readonly http: HttpClient) {}

  getProducts(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(`${this.apiUrl}`);
  }

  getProductById(id: string): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(`${this.apiUrl}/${id}`);
  }

  putProduct(product: any): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(
      `${this.apiUrl}/${product.id}`,
      product
    );
  }

  deleteProductById(id: string): Observable<ApiResponse<Product>> {
    return this.http.delete<ApiResponse<Product>>(`${this.apiUrl}/${id}`);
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
