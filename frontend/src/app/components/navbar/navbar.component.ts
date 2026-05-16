import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { AuthenticationResponse } from '../../models/auth.models';
import { Observable } from 'rxjs';
import { LucideAngularModule, Sparkles, Bell, Menu, X, ChevronDown, Moon, Sun, Check, Home, Calendar, Rocket, Users, GraduationCap, Trophy, Wallet, Mail, CheckCircle, XCircle, MessageCircle, Shield, LogOut, User } from 'lucide-angular';
import { ThemeService } from '../../services/theme.service';
import { NotificationService, Notification } from '../../services/notification.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterLinkActive,
        LucideAngularModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
    // Premium Navbar Icons
    readonly Menu = Menu;
    readonly X = X;
    readonly Sparkles = Sparkles;
    readonly Bell = Bell;
    readonly Check = Check;
    readonly ChevronDown = ChevronDown;
    readonly Moon = Moon;
    readonly Sun = Sun;
    readonly Home = Home;
    readonly Calendar = Calendar;
    readonly Rocket = Rocket;
    readonly Users = Users;
    readonly GraduationCap = GraduationCap;
    readonly Trophy = Trophy;
    readonly Wallet = Wallet;
    readonly Shield = Shield;
    readonly LogOut = LogOut;
    readonly User = User;

    isAuthenticated$: Observable<boolean>;
    currentUser: AuthenticationResponse | null = null;
    mobileMenuOpen = false;
    showNotifications = false;
    notifications: Notification[] = [];
    loadingNotifications = false;

    constructor(
        private authService: AuthService,
        public themeService: ThemeService,
        public notificationService: NotificationService,
        private router: Router
    ) {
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

    toggleNotifications(event: MouseEvent) {
        event.stopPropagation();
        this.showNotifications = !this.showNotifications;
        if (this.showNotifications) {
            this.loadNotifications();
        }
    }

    loadNotifications() {
        this.loadingNotifications = true;
        this.notificationService.getNotifications().subscribe({
            next: (notifs) => {
                this.notifications = notifs.slice(0, 10);
                this.loadingNotifications = false;
            },
            error: () => { this.loadingNotifications = false; }
        });
    }

    handleNotificationClick(notif: Notification) {
        // Mark as read
        if (!notif.isRead) {
            this.notificationService.markAsRead(notif.id).subscribe(() => {
                notif.isRead = true;
            });
        }
        this.showNotifications = false;
        // Navigate based on notification type
        const sessionTypes = ['SESSION_REQUEST', 'SESSION_ACCEPTED', 'SESSION_REJECTED', 'SESSION_COMPLETED'];
        if (notif.type && sessionTypes.includes(notif.type)) {
            this.router.navigate(['/sessions']);
        }
    }

    markAllRead() {
        this.notificationService.markAllAsRead().subscribe(() => {
            this.notifications.forEach(n => n.isRead = true);
        });
    }

    readonly Mail = Mail;
    readonly CheckCircle = CheckCircle;
    readonly XCircle = XCircle;
    readonly MessageCircle = MessageCircle;

    getNotificationIcon(type: string): any {
        const icons: Record<string, any> = {
            'SESSION_REQUEST': Mail,
            'SESSION_ACCEPTED': CheckCircle,
            'SESSION_REJECTED': XCircle,
            'SESSION_COMPLETED': Sparkles,
            'NEW_MESSAGE': MessageCircle,
        };
        return icons[type] || Bell;
    }

    @HostListener('document:click')
    closeNotifications() {
        this.showNotifications = false;
    }
}
