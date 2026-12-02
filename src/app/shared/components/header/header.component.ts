import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <img class="header__logo" src="assets/logo-banco-pichincha.png" alt="Banco Pichincha" />
    </header>
  `,
  styles: `
    .header { display: flex; justify-content: center; padding: 16px; background: #fff; }
    .header__logo { height: 40px; width: auto; }
  `,
})
export class HeaderComponent {}