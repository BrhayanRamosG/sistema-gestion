import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly router = inject(Router);
  routes = [
    {
      path: '/users',
      name: 'Usuarios',
    },
    {
      path: '/products',
      name: 'Productos',
    },
    {
      path: '/profiles',
      name: 'Perfiles',
    },
    {
      path: '/login',
      name: 'Iniciar sesión',
    },
    {
      path: '/login/register',
      name: 'Registrarse',
    },
  ];

  constructor(
    private readonly authService: AuthService,
    private readonly toast: ToastService
  ) {}

  logout() {
    this.toast.info("Sesión finalizada.")
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
