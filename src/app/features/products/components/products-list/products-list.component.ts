import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Table } from '@core';
import { ModalComponent, TableComponent } from '@shared';
import { ApiResponse } from 'src/app/core/models/api-response.interface';
import { Action } from '../../../../core/models/action.type';
import { FormBuilderService } from '../../../../core/services/form-builder.service';
import { Product } from '../../models/product.interface';
import { ProductsApiService } from '../../services/products-api.service';
import { ToastService } from 'src/app/shared/services/toast.service';
import { RegisterComponent } from 'src/app/features/auth/components/register/register.component';
import { ProductDetailComponent } from '../product-detail/product-detail.component';

@Component({
  selector: 'app-products-list',
  imports: [TableComponent, ModalComponent],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css',
})
export class ProductsListComponent implements OnInit {
  @ViewChild('modal') modal!: ModalComponent;
  products: ApiResponse<Product[]> = {
    success: false,
    message: '',
    data: [],
    errors: {},
  };

  columns: Table[] = [
    { key: 'name', label: 'nombre de producto' },
    { key: 'code', label: 'código de producto' },
    { key: 'price', label: 'precio' },
    { key: 'date', label: 'fecha de creación' },
  ];

  constructor(
    private readonly productsApiService: ProductsApiService,
    private readonly toast: ToastService,
    private readonly formBuilderService: FormBuilderService
  ) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productsApiService.getProducts().subscribe({
      next: (product) => {
        this.products = product;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  productDetail(row: Product): void {
    this.modal.title = 'Detalles de producto';
    this.modal.loadComponent(ProductDetailComponent, row);
    this.modal.open();
  }

  modalEditProduct(row: Product): void {
    this.modal.title = `Editar producto ${row.name}`;
    this.modal.loadComponent(RegisterComponent, row);
    this.modal.confirmAction = () => this.editProduct(row);
    this.modal.open();
  }

  modalDeleteProduct(row: Product): void {
    this.modal.title = `Eliminar producto ${row.name}`;
    this.modal.isDelete = true;
    this.modal.confirmAction = () => this.deleteProduct(row);
    this.modal.open();
  }

  editProduct(row: Product) {
    const request = {
      id: row.id,
      name: 'cambio name',
      code: 'ASSDII909',
      date: new Date(),
      price: 934,
    };

    this.productsApiService.putProduct(request).subscribe({
      next: (data) => {
        this.getAllProducts();
        this.toast.success(data.message);
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.toast.error(err.error.message);
      },
    });
  }

  deleteProduct(row: Product) {
    this.productsApiService.deleteProductById(row.id).subscribe({
      next: (data) => {
        this.getAllProducts();
        this.toast.success('Producto eliminado con exito');
      },
      error: (err) => {
        this.toast.error(err.error.message);
      },
    });
  }

  onTableAction(event: { name: Action; row: Product }) {
    const { name, row } = event;
    this.action(name, row);
  }

  action(name: Action, row: Product) {
    const actions: Record<Action, () => void> = {
      details: () => this.productDetail(row),
      edit: () => this.modalEditProduct(row),
      delete: () => this.modalDeleteProduct(row),
    };
    actions[name]?.();
  }

  onConfirm(productData: any): void {
    console.log(productData);
  }

  exportExcel() {
    this.productsApiService.downloadExcel().subscribe({
      next: (blob) => this.downloadFile(blob, 'productos.xlsx'),
      error: () => this.toast.error('Error al descargar Excel.'),
    });
  }

  exportPdf() {
    this.productsApiService.downloadPdf().subscribe({
      next: (blob) => this.downloadFile(blob, 'productos.pdf'),
      error: () => this.toast.error('Error al descargar pdf.'),
    });
  }

  private downloadFile(blob: Blob, fileName: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
