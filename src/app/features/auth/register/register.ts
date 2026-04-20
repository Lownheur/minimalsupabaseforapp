import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StackComponent, RowComponent, HeadingComponent, TextComponent, ButtonComponent } from '../../../design-system';
import { LanguageSelectorComponent, ThemeToggleComponent, CardComponent, InputComponent } from '../../../design-system';
import { I18nService } from '../../../core/services/i18n.service';
import { AuthService } from '../../../core/services/auth.service';
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [
    StackComponent, RowComponent,
    HeadingComponent, TextComponent, ButtonComponent, CardComponent, InputComponent,
    LanguageSelectorComponent, ThemeToggleComponent
  ],
  templateUrl: './register.html',
  host: {
    style: 'display: flex; flex-direction: column; min-height: 100vh;'
  }
})
export class RegisterPage {
  private readonly i18nService = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');

  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });

  async register() {
    const emailVal = this.email();
    const passwordVal = this.password();
    if (!emailVal || !passwordVal) return;
    
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const { error } = await this.authService.signUp(emailVal, passwordVal);
    
    this.loading.set(false);

    if (error) {
      this.errorMessage.set(this.t().error);
    } else {
      this.successMessage.set(this.t().success);
      setTimeout(() => this.goToLogin(), 2000);
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
