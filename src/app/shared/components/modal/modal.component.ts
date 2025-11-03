import {
  Component,
  ComponentRef,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  Type,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
})
export class ModalComponent {
  @Input() title = '';
  @Input() isDelete = false;
  @Input() confirmAction?: () => void;
  @ViewChild('dialog') dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('container', { read: ViewContainerRef })
  container!: ViewContainerRef;
  private componentRef?: ComponentRef<any>;

  @Output() confirmEvent = new EventEmitter<any>();
  productForm!: FormGroup;

  open(): void {
    this.dialogRef.nativeElement.showModal();
  }

  confirm() {
    if (this.confirmAction) {
      this.confirmAction();
    }
    this.close();
  }

  loadComponent<T>(component: Type<T>, data?: any): void {
    this.container.clear();
    this.componentRef = this.container.createComponent(component);

    if (data) {
      Object.assign(this.componentRef.instance, { data });
    }

    this.componentRef.changeDetectorRef.detectChanges();
  }

  close(): void {
    this.dialogRef.nativeElement.close();
    this.container.clear();
    this.isDelete = false;
  }
}
