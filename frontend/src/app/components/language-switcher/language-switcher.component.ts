import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
      <button
        (click)="setLanguage('en')"
        [class]="'px-3 py-1.5 rounded-md text-sm font-bold transition flex items-center space-x-1 ' + 
          (currentLang === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900')"
      >
        <span>🇬🇧</span>
        <span>EN</span>
      </button>
      <button
        (click)="setLanguage('fr')"
        [class]="'px-3 py-1.5 rounded-md text-sm font-bold transition flex items-center space-x-1 ' + 
          (currentLang === 'fr' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900')"
      >
        <span>🇫🇷</span>
        <span>FR</span>
      </button>
    </div>
  `,
  styleUrl: './language-switcher.component.scss'
})
export class LanguageSwitcherComponent {
  currentLang: string = 'fr';

  constructor(private languageService: LanguageService) {
    this.languageService.currentLang$.subscribe(lang => {
      this.currentLang = lang;
    });
  }

  setLanguage(lang: string): void {
    this.languageService.setLanguage(lang);
  }
}
