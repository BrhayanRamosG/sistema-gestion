import { Component, OnInit, ViewChild } from '@angular/core';
import { UsersApiService } from '../../services/users-api.service';
import { User } from '../../models/user.interface';
import { ModalComponent, TableComponent } from '@shared';
import { Table } from '@core';
import { Action } from '../../../../core/models/action.type';
import { ToastService } from 'src/app/shared/services/toast.service';
import { ApiResponse } from 'src/app/core/models/api-response.interface';

@Component({
  selector: 'app-users-list',
  imports: [TableComponent, ModalComponent],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent implements OnInit {
  @ViewChild('modal') modal!: ModalComponent;
  users!: ApiResponse<User[]>;
  columns: Table[] = [
    { key: 'content', label: 'Codigo de Perfil' },
    { key: 'name', label: 'Nombre de Perfil' },
    { key: 'otro', label: 'Otro perfil' },
  ];

  constructor(
    private readonly usersApiService: UsersApiService,
    private readonly toast: ToastService
  ) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers(): void {
    this.usersApiService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  onTableAction(event: { name: Action; row: any }) {
    const { name, row } = event;
    this.action(name);
    this.modal.title = 'Detalles del Usuario';
    this.modal.open();
  }

  action(name: Action) {
    const actions: Record<Action, () => void> = {
      details: () => this.getDetails(),
      edit: () => console.log('req edit'),
      delete: () => console.log('req delete'),
    };
    actions[name]?.();
  }

  getDetails() {
    console.log('req details');
  }

  exportExcel() {
    this.usersApiService.downloadExcel().subscribe({
      next: (blob) => this.downloadFile(blob, 'perfiles.xlsx'),
      error: () => this.toast.error('Error al descargar Excel.'),
    });
  }

  exportPdf() {
    this.usersApiService.downloadPdf().subscribe({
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
