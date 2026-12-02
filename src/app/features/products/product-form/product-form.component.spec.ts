import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { todayAsString } from '../validators/product.validators';
import { ProductFormComponent } from './product-form.component';

const existingProduct: Product = {
  id: 'trj-crd', name: 'Tarjetas de Crédito', description: 'Tarjeta de consumo',
  logo: 'logo.png', date_release: '2099-01-01T00:00:00.000+00:00', date_revision: '2100-01-01T00:00:00.000+00:00',
};

describe('ProductFormComponent', () => {
  let fixture: ComponentFixture<ProductFormComponent>;
  let component: ProductFormComponent;
  let router: Router;
  const productServiceMock = { create: jest.fn(), update: jest.fn(), getById: jest.fn(), verifyId: jest.fn() };

  const setup = (id: string | null = null, product$: Observable<Product | undefined> = of(existingProduct)) => {
    jest.resetAllMocks();
    productServiceMock.verifyId.mockReturnValue(of(false));
    productServiceMock.getById.mockReturnValue(product$);
    TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: productServiceMock },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap(id ? { id } : {}) } } },
      ],
    });
    router = TestBed.inject(Router);
    jest.spyOn(router, 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  const fillValidForm = () =>
    component.form.patchValue({
      id: 'nuevo', name: 'Producto nuevo', description: 'Descripción válida',
      logo: 'logo.png', date_release: todayAsString(),
    });

  describe('modo crear (F4)', () => {
    beforeEach(() => setup());

    it('no envía y muestra errores si el formulario es inválido', () => {
      component.onSubmit();
      fixture.detectChanges();

      expect(productServiceMock.create).not.toHaveBeenCalled();
      expect(component.getErrorMessage('name')).toBe('Este campo es requerido!');
      expect(fixture.nativeElement.querySelectorAll('.field__error').length).toBeGreaterThan(0);
    });

    it('calcula la fecha de revisión un año después', () => {
      component.form.controls.date_release.setValue('2030-05-10');
      expect(component.form.controls.date_revision.value).toBe('2031-05-10');
    });

    it('muestra mensajes de longitud y de fecha', () => {
      const { id, description, date_release } = component.form.controls;
      id.setValue('ab');
      description.setValue('x'.repeat(201));
      date_release.setValue('2000-01-01');
      component.form.markAllAsTouched();

      expect(component.getErrorMessage('id')).toBe('Mínimo 3 caracteres');
      expect(component.getErrorMessage('description')).toBe('Máximo 200 caracteres');
      expect(component.getErrorMessage('date_release')).toBe('La fecha debe ser igual o mayor a la actual');
    });

    it('marca el ID como no válido si ya existe', () => {
      productServiceMock.verifyId.mockReturnValue(of(true));
      component.form.controls.id.setValue('trj-crd');
      component.form.controls.id.markAsTouched();

      expect(component.getErrorMessage('id')).toBe('ID no válido! Ya existe');
    });

    it('crea el producto y vuelve al listado', () => {
      productServiceMock.create.mockReturnValue(of(existingProduct));
      fillValidForm();
      component.onSubmit();

      expect(productServiceMock.create).toHaveBeenCalledWith(expect.objectContaining({ id: 'nuevo' }));
      expect(router.navigate).toHaveBeenCalledWith(['/']);
    });

    it('muestra el error si falla la creación', () => {
      productServiceMock.create.mockReturnValue(throwError(() => new Error('Error al crear')));
      fillValidForm();
      component.onSubmit();
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain('Error al crear');
      expect(component.isSubmitting()).toBe(false);
    });

    it('reiniciar limpia el formulario', () => {
      fillValidForm();
      component.onReset();
      expect(component.form.controls.name.value).toBe('');
    });
  });

  describe('modo editar (F5)', () => {
    beforeEach(() => setup('trj-crd'));

    it('carga el producto y deshabilita el ID', () => {
      expect(component.isEditMode).toBe(true);
      expect(component.form.controls.id.disabled).toBe(true);
      expect(component.form.controls.date_release.value).toBe('2099-01-01');
    });

    it('actualiza el producto', () => {
      productServiceMock.update.mockReturnValue(of(existingProduct));
      component.form.controls.name.setValue('Nombre actualizado');
      component.onSubmit();

      expect(productServiceMock.update).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'trj-crd', name: 'Nombre actualizado' })
      );
    });

    it('reiniciar restaura los datos originales', () => {
      component.form.controls.name.setValue('Otro nombre');
      component.onReset();
      expect(component.form.controls.name.value).toBe('Tarjetas de Crédito');
    });
  });

  it('muestra error si el producto no existe', () => {
    setup('no-existe', of(undefined));
    expect(component.errorMessage()).toBe('El producto no existe.');
  });

  it('muestra error si falla la carga del producto', () => {
    setup('trj-crd', throwError(() => new Error('Fallo al cargar')));
    expect(component.errorMessage()).toBe('Fallo al cargar');
  });
});