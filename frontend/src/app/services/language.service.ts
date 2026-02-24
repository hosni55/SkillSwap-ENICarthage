import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    private currentLangSubject = new BehaviorSubject<string>('fr');
    public currentLang$: Observable<string> = this.currentLangSubject.asObservable();

    constructor(private translateService: TranslateService) {
        // Initialize with French as default
        const savedLang = localStorage.getItem('selectedLanguage') || 'fr';
        this.setLanguage(savedLang);
    }

    setLanguage(lang: string): void {
        this.translateService.use(lang);
        this.currentLangSubject.next(lang);
        localStorage.setItem('selectedLanguage', lang);
    }

    getCurrentLanguage(): string {
        return this.currentLangSubject.value;
    }

    toggleLanguage(): void {
        const newLang = this.getCurrentLanguage() === 'en' ? 'fr' : 'en';
        this.setLanguage(newLang);
    }

    getTranslation(key: string, params?: any): Observable<string> {
        return this.translateService.get(key, params);
    }

    instant(key: string, params?: any): string {
        return this.translateService.instant(key, params);
    }
}
