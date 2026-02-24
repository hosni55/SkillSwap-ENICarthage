import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { AuthenticationResponse } from '../../models/auth.models';
import { Observable } from 'rxjs';
import { LucideAngularModule, Sparkles, Bell, Menu, X, ChevronDown } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterLinkActive,
        LucideAngularModule,
        TranslateModule,
        LanguageSwitcherComponent
    ],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
    readonly Menu = Menu;
    readonly X = X;
    readonly Sparkles = Sparkles;
    readonly Bell = Bell;
    readonly ChevronDown = ChevronDown;

    isAuthenticated$: Observable<boolean>;
    currentUser: AuthenticationResponse | null = null;
    mobileMenuOpen = false;
    showNotifications = false;

    constructor(private authService: AuthService) {
        this.isAuthenticated$ = this.authService.isAuthenticated();
        this.authService.currentUserSubject.subscribe(user => {
            this.currentUser = user;
        });
    }

    get userInitials(): string {
        if (!this.currentUser?.fullName) return '??';
        return this.currentUser.fullName.substring(0, 2).toUpperCase();
    }

    logout() {
        this.authService.logout();
        this.mobileMenuOpen = false;
    }

    toggleMobileMenu() {
        this.mobileMenuOpen = !this.mobileMenuOpen;
    }
}
