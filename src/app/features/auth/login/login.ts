import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StackComponent, RowComponent, HeadingComponent, TextComponent, ButtonComponent } from '../../../design-system';
import { LanguageSelectorComponent, ThemeToggleComponent, CardComponent, InputComponent } from '../../../design-system';
import { I18nService } from '../../../core/services/i18n.service';
import { AuthService } from '../../../core/services/auth.service';
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    StackComponent, RowComponent,
    HeadingComponent, TextComponent, ButtonComponent, CardComponent, InputComponent,
    LanguageSelectorComponent, ThemeToggleComponent
  ],
  templateUrl: './login.html',
  host: {
    style: 'display: flex; flex-direction: column; min-height: 100vh;'
  }
})
export class LoginPage {
  private readonly i18nService = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');

  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });

  async login() {
    const emailVal = this.email();
    const passwordVal = this.password();
    if (!emailVal || !passwordVal) return;
    
    this.loading.set(true);
    this.errorMessage.set('');

    const { error } = await this.authService.signIn(emailVal, passwordVal);
    
    this.loading.set(false);

    if (error) {
      this.errorMessage.set(this.t().error);
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
