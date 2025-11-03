import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<ToastMessage[]>([]);

  show(type: ToastMessage['type'], message: string) {
    const newToast: ToastMessage = { type, message };
    this.toasts.update((list) => [...list, newToast]);

    setTimeout(() => this.remove(newToast), 5000);
  }

  private remove(toast: ToastMessage) {
    this.toasts.update((list) => list.filter((t) => t !== toast));
  }

  success(msg: string) {
    this.show('success', msg);
  }

  error(msg: string) {
    this.show('error', msg);
  }

  info(msg: string) {
    this.show('info', msg);
  }

  warning(msg: string) {
    this.show('warning', msg);
  }
}
