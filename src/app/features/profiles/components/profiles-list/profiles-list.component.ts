import { Component, OnInit, ViewChild } from '@angular/core';
import { Profile } from '../../models/profile.interface';
import { ApiResponse } from 'src/app/core/models/api-response.interface';
import { ModalComponent, TableComponent } from '@shared';
import { Table } from '@core';
import { FormBuilderService } from 'src/app/core/services/form-builder.service';
import { ProfilesApiService } from '../../services/profiles-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Action } from 'src/app/core/models/action.type';
import { ToastService } from 'src/app/shared/services/toast.service';

@Component({
  selector: 'app-profiles-list',
  imports: [TableComponent, ModalComponent],
  templateUrl: './profiles-list.component.html',
  styleUrl: './profiles-list.component.css',
})
export class ProfilesListComponent implements OnInit {
  @ViewChild('modal') modal!: ModalComponent;
  products: ApiResponse<Profile[]> = {
    success: false,
    message: '',
    data: [],
    errors: {},
  };

  columns: Table[] = [
    { key: 'name', label: 'nombre de perfil' },
    { key: 'code', label: 'código de perfil' },
    { key: 'created_at', label: 'fecha de creación' },
  ];

  constructor(
    private readonly profilesApiService: ProfilesApiService,
    private readonly toast: ToastService,
    private readonly formBuilderService: FormBuilderService
  ) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.profilesApiService.getProfiles().subscribe({
      next: (product) => {
        this.products = product;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  productDetail(row: Profile): void {
    this.modal.title = 'Detalles de producto';
    this.modal.open();
  }

  modalEditProduct(row: Profile): void {
    this.modal.title = `Editar producto ${row.name}`;
    this.modal.confirmAction = () => this.editProduct(row);
    this.modal.open();
  }

  modalDeleteProduct(row: Profile): void {
    this.modal.title = `Eliminar producto ${row.name}`;
    this.modal.confirmAction = () => this.deleteProduct(row);
    this.modal.open();
  }

  editProduct(row: Profile) {
    const request = {
      id: row.id,
      name: 'cambio name',
      code: 'ASSDII909',
      date: new Date(),
      price: 934,
    };

    this.profilesApiService.putProfile(request).subscribe({
      next: (data) => {
        this.getAllProducts();
        this.toast.success('Producto eliminado con exito');
      },
      error: (err: HttpErrorResponse) => {
        this.toast.error(err.error.message);
      },
    });
  }

  deleteProduct(row: Profile) {
    this.profilesApiService.deleteProfileById(row.id).subscribe({
      next: (data) => {
        this.getAllProducts();
        this.toast.success('Producto eliminado con exito');
      },
      error: (err) => {
        this.toast.error(err.error.message);
      },
    });
  }

  onTableAction(event: { name: Action; row: Profile }) {
    const { name, row } = event;
    this.action(name, row);
  }

  action(name: Action, row: Profile) {
    const actions: Record<Action, () => void> = {
      details: () => this.productDetail(row),
      edit: () => this.modalEditProduct(row),
      delete: () => this.modalDeleteProduct(row),
    };
    actions[name]?.();
  }

  onConfirm(productData: any): void {
    console.log('Datos recibidos del modal:', productData);

    // 🔥 Aquí haces la petición al backend
  }

  exportExcel() {
    this.profilesApiService.downloadExcel().subscribe({
      next: (blob) => this.downloadFile(blob, 'perfiles.xlsx'),
      error: () => this.toast.error('Error al descargar Excel.'),
    });
  }

  exportPdf() {
    this.profilesApiService.downloadPdf().subscribe({
      next: (blob) => this.downloadFile(blob, 'perfiles.pdf'),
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
