import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, timer, EMPTY } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthService } from './auth/auth.service';

export interface Notification {
    id: number;
    title: string;
    message: string;
    type: string;
    isRead: boolean;
    relatedEntityId?: string;
    createdAt: string;
}

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private apiUrl = `${environment.apiUrl}/notifications`;
    private unreadCountSubject = new BehaviorSubject<number>(0);
    public unreadCount$ = this.unreadCountSubject.asObservable();

    constructor(private http: HttpClient, private authService: AuthService) {
        // Only start polling when the user IS authenticated
        this.authService.isAuthenticated().pipe(
            switchMap(isAuth => {
                if (!isAuth) {
                    this.unreadCountSubject.next(0);
                    return EMPTY;
                }
                // Poll every 30s while authenticated
                return timer(0, 30000).pipe(
                    switchMap(() =>
                        this.getUnreadNotifications().pipe(
                            catchError(() => {
                                // Silently ignore individual poll errors (e.g. network blip)
                                return EMPTY;
                            })
                        )
                    )
                );
            })
        ).subscribe(notifications => {
            if (Array.isArray(notifications)) {
                this.unreadCountSubject.next(notifications.length);
            }
        });
    }

    getNotifications(): Observable<Notification[]> {
        return this.http.get<Notification[]>(this.apiUrl);
    }

    getUnreadNotifications(): Observable<Notification[]> {
        return this.http.get<Notification[]>(`${this.apiUrl}/unread`);
    }

    markAsRead(id: number): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/${id}/read`, {}).pipe(
            tap(() => {
                const count = this.unreadCountSubject.value;
                if (count > 0) this.unreadCountSubject.next(count - 1);
            })
        );
    }

    markAllAsRead(): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/read-all`, {}).pipe(
            tap(() => this.unreadCountSubject.next(0))
        );
    }

    /** Called after an action that may have generated new notifications */
    refresh(): void {
        this.getUnreadNotifications().pipe(
            catchError(() => EMPTY)
        ).subscribe(notifications => {
            this.unreadCountSubject.next(notifications.length);
        });
    }
}
