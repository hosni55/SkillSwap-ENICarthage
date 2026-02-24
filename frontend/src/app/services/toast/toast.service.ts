import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
    type: 'success' | 'error' | 'info' | 'warning';
    title: string;
    message: string;
}

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    private toastSubject = new BehaviorSubject<Toast | null>(null);
    toast$ = this.toastSubject.asObservable();

    showToast(type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) {
        this.toastSubject.next({ type, title, message });
        setTimeout(() => {
            this.hideToast();
        }, 4000);
    }

    hideToast() {
        this.toastSubject.next(null);
    }
}
