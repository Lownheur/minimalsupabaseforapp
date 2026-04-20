import { Component, computed, inject } from '@angular/core';

// Atoms
import { ContainerComponent, StackComponent, RowComponent, GridComponent, HeadingComponent, TextComponent, ButtonComponent } from '../../design-system';

// Molecules
import { CardComponent, InputComponent, LanguageSelectorComponent, ThemeToggleComponent } from '../../design-system';

// Organisms
import { HeaderComponent } from '../../design-system';

// System Services
import { I18nService } from '../../core/services/i18n.service';

// Local Translations
import { fr } from './i18n/fr';
import { en } from './i18n/en';

@Component({
  selector: 'app-design-system-page',
  standalone: true,
  imports: [
    ContainerComponent, HeaderComponent, StackComponent, RowComponent, GridComponent,
    HeadingComponent, TextComponent, ButtonComponent, CardComponent, InputComponent,
    ThemeToggleComponent, LanguageSelectorComponent
  ],
  templateUrl: './design-system-page.component.html',
})
export class DesignSystemPage {
  private readonly i18nService = inject(I18nService);

  // Computes the correct feature translation dictionary reactively based on global lang
  protected readonly t = computed(() => {
    return this.i18nService.lang() === 'fr' ? fr : en;
  });
}
