import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { getInitials } from '../../utils/initials';

@Component({
  selector: 'app-product-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-logo.component.html',
  styleUrl: './product-logo.component.css',
})
export class ProductLogoComponent {
  @Input({ required: true }) name = '';
  @Input() src = '';

  hasError = false;

  get initials(): string {
    return getInitials(this.name);
  }

  onImageError(): void {
    this.hasError = true;
  }
}