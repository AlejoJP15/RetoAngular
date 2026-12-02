import { Component } from '@angular/core';
import { HeaderComponent } from './shared/components/header/header.component';
import { ProductListComponent } from './features/products/product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ProductListComponent],
  template: `
    <app-header />
    <main><app-product-list /></main>
  `,
})
export class AppComponent {}