import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, HostListener, OnInit, computed, inject, signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { ProductLogoComponent } from '../../../shared/components/product-logo/product-logo.component';
import { PAGE_SIZE_OPTIONS, filterProducts } from '../utils/product-filter';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [DatePipe, RouterLink, ProductLogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);

  readonly pageSizeOptions = PAGE_SIZE_OPTIONS;
  readonly products = signal<Product[]>([]);
  readonly searchTerm = signal('');
  readonly pageSize = signal<number>(PAGE_SIZE_OPTIONS[0]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly openMenuId = signal<string | null>(null);
  readonly productToDelete = signal<Product | null>(null);

  readonly filteredProducts = computed(() => filterProducts(this.products(), this.searchTerm()));
  readonly visibleProducts = computed(() => this.filteredProducts().slice(0, this.pageSize()));

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getAll().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoading.set(false);
      },
      error: (error: Error) => {
        this.errorMessage.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onPageSizeChange(event: Event): void {
    this.pageSize.set(Number((event.target as HTMLSelectElement).value));
  }

  toggleMenu(productId: string, event: Event): void {
    event.stopPropagation();
    this.openMenuId.update((current) => (current === productId ? null : productId));
  }

  @HostListener('document:click')
  closeMenu(): void {
    this.openMenuId.set(null);
  }

  openDeleteModal(product: Product): void {
    this.productToDelete.set(product);
    this.openMenuId.set(null);
  }

  cancelDelete(): void {
    this.productToDelete.set(null);
  }

  confirmDelete(): void {
    const product = this.productToDelete();
    if (!product) return;

    this.productService.delete(product.id).subscribe({
      next: () => {
        this.products.update((list) => list.filter((p) => p.id !== product.id));
        this.productToDelete.set(null);
      },
      error: (error: Error) => {
        this.errorMessage.set(error.message);
        this.productToDelete.set(null);
      },
    });
  }
}