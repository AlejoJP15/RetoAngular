import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductLogoComponent } from './product-logo.component';

describe('ProductLogoComponent', () => {
  let fixture: ComponentFixture<ProductLogoComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductLogoComponent);
    fixture.componentRef.setInput('name', 'Juan Gomez');
  });

  it('muestra la imagen cuando hay src', () => {
    fixture.componentRef.setInput('src', 'logo.png');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('img')).toBeTruthy();
  });

  it('muestra las iniciales si la imagen falla', () => {
    fixture.componentRef.setInput('src', 'roto.png');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('img').dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="initials"]').textContent).toContain('JG');
  });

  it('muestra las iniciales si no hay src', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
  });
});