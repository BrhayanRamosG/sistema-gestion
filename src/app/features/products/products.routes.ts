import { Routes } from '@angular/router';
import { ProductsListComponent } from './components/products-list/products-list.component';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    component: ProductsListComponent,
  },
];
