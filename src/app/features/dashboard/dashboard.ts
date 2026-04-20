import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ContainerComponent, HeaderComponent, StackComponent, RowComponent, HeadingComponent, TextComponent, ButtonComponent } from '../../design-system';
import { LanguageSelectorComponent, ThemeToggleComponent, CardComponent } from '../../design-system';
import { I18nService } from '../../core/services/i18n.service';
import { AuthService } from '../../core/services/auth.service';
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    ContainerComponent, HeaderComponent, StackComponent, RowComponent,
    HeadingComponent, TextComponent, ButtonComponent, CardComponent,
    LanguageSelectorComponent, ThemeToggleComponent
  ],
  templateUrl: './dashboard.html',
  host: {
    style: 'display: flex; flex-direction: column; min-height: 100vh;'
  }
})
export class DashboardPage {
  private readonly i18nService = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });

  async logout() {
    await this.authService.signOut();
    this.router.navigate(['/']);
  }
}
