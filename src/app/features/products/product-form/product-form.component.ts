import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { addOneYear, minTodayValidator, uniqueIdValidator } from '../validators/product.validators';

type ProductField = keyof Product;

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private readonly productId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = this.productId !== null;
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  private initialValue: Product | null = null;

  readonly fields: { key: ProductField; label: string; type: string }[] = [
    { key: 'id', label: 'ID', type: 'text' },
    { key: 'name', label: 'Nombre', type: 'text' },
    { key: 'description', label: 'Descripción', type: 'text' },
    { key: 'logo', label: 'Logo', type: 'text' },
    { key: 'date_release', label: 'Fecha Liberación', type: 'date' },
    { key: 'date_revision', label: 'Fecha Revisión', type: 'date' },
  ];

  readonly form = this.fb.nonNullable.group({
    id: [
      '',
      [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
      this.isEditMode ? [] : [uniqueIdValidator(this.productService)],
    ],
    name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
    logo: ['', Validators.required],
    date_release: ['', [Validators.required, minTodayValidator]],
    date_revision: [{ value: '', disabled: true }],
  });

  ngOnInit(): void {
    this.form.controls.date_release.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((date) => this.form.controls.date_revision.setValue(date ? addOneYear(date) : ''));

    if (this.productId) {
      this.form.controls.id.disable();
      this.loadProduct(this.productId);
    }
  }

  getErrorMessage(field: ProductField): string | null {
    const control = this.form.controls[field];
    if (!control.touched || !control.errors) return null;

    const errors = control.errors;
    if (errors['required']) return 'Este campo es requerido!';
    if (errors['minlength']) return `Mínimo ${errors['minlength'].requiredLength} caracteres`;
    if (errors['maxlength']) return `Máximo ${errors['maxlength'].requiredLength} caracteres`;
    if (errors['idExists']) return 'ID no válido! Ya existe';
    if (errors['minToday']) return 'La fecha debe ser igual o mayor a la actual';
    return 'Campo no válido';
  }

  onReset(): void {
    this.form.reset();
    if (this.initialValue) this.form.patchValue(this.initialValue);
  }

  onSubmit(): void {
    if (this.form.invalid || this.form.pending) {
      this.form.markAllAsTouched();
      return;
    }

    const product: Product = this.form.getRawValue();
    const request$ = this.isEditMode
      ? this.productService.update(product)
      : this.productService.create(product);

    this.isSubmitting.set(true);
    request$.subscribe({
      next: () => this.router.navigate(['/']),
      error: (error: Error) => {
        this.errorMessage.set(error.message);
        this.isSubmitting.set(false);
      },
    });
  }

  private loadProduct(id: string): void {
    this.productService.getById(id).subscribe({
      next: (product) => {
        if (!product) {
          this.errorMessage.set('El producto no existe.');
          return;
        }
        this.initialValue = {
          ...product,
          date_release: product.date_release.slice(0, 10),
          date_revision: product.date_revision.slice(0, 10),
        };
        this.form.patchValue(this.initialValue);
      },
      error: (error: Error) => this.errorMessage.set(error.message),
    });
  }
}