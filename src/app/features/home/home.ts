import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HeaderComponent, StackComponent, RowComponent, HeadingComponent, TextComponent, ButtonComponent } from '../../design-system';
import { LanguageSelectorComponent, ThemeToggleComponent } from '../../design-system';
import { I18nService } from '../../core/services/i18n.service';
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeaderComponent, StackComponent, RowComponent,
    HeadingComponent, TextComponent, ButtonComponent,
    LanguageSelectorComponent, ThemeToggleComponent
  ],
  templateUrl: './home.html',
  host: {
    style: 'display: flex; flex-direction: column; min-height: 100vh;'
  }
})
export class HomePage {
  private readonly i18nService = inject(I18nService);
  private readonly router = inject(Router);

  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
