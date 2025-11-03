import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FooterComponent, NavbarComponent } from '@shared';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, NavbarComponent, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'sistema-gestion';
}
