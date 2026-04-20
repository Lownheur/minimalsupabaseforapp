import { Component, computed, inject, signal, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import {
  ContainerComponent, StackComponent, HeadingComponent, TextComponent,
  ButtonComponent, CardComponent, LanguageSelectorComponent, ThemeToggleComponent,
  SidebarComponent, SidebarLinkComponent, AvatarComponent, TopbarComponent, DashboardLayoutComponent
} from '../../design-system';
import { I18nService } from '../../core/services/i18n.service';
import { AuthService } from '../../core/services/auth.service';
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    ContainerComponent, StackComponent, HeadingComponent, TextComponent,
    ButtonComponent, CardComponent, LanguageSelectorComponent, ThemeToggleComponent,
    SidebarComponent, SidebarLinkComponent, AvatarComponent, TopbarComponent, DashboardLayoutComponent
  ],
  templateUrl: './dashboard.html'
})
export class DashboardPage {
  private readonly i18nService = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });

  isDropdownOpen = signal(false);
  isSidebarOpen = signal(true);

  toggleDropdown(event?: Event) {
    event?.stopPropagation();
    this.isDropdownOpen.update(v => !v);
  }

  toggleSidebar() {
    this.isSidebarOpen.update(v => !v);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(_event: Event) {
    if (this.isDropdownOpen()) {
      this.isDropdownOpen.set(false);
    }
  }

  async logout() {
    await this.authService.signOut();
    this.router.navigate(['/']);
  }
}
