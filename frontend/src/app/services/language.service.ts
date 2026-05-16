import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    getCurrentLanguage(): string {
        return 'en';
    }
}
