import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../services/toast/toast.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-toast',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div *ngIf="toast$ | async as toast" 
         class="fixed top-24 right-4 z-[90] bg-white rounded-xl shadow-2xl p-4 max-w-sm border-l-4 toast-enter"
         [ngClass]="{
           'border-green-500': toast.type === 'success',
           'border-red-500': toast.type === 'error',
           'border-blue-500': toast.type === 'info',
           'border-yellow-500': toast.type === 'warning'
         }">
      <div class="flex items-start">
        <div class="mr-3 text-2xl flex-shrink-0">
          <span *ngIf="toast.type === 'success'">✅</span>
          <span *ngIf="toast.type === 'error'">❌</span>
          <span *ngIf="toast.type === 'info'">ℹ️</span>
          <span *ngIf="toast.type === 'warning'">⚠️</span>
        </div>
        <div class="flex-1">
          <p class="font-bold text-gray-900">{{ toast.title }}</p>
          <p class="text-sm text-gray-600 mt-1">{{ toast.message }}</p>
        </div>
        <button (click)="hide()" class="ml-2 text-gray-400 hover:text-gray-600 text-xl">✕</button>
      </div>
    </div>
  `,
    styles: []
})
export class ToastComponent {
    toast$: Observable<Toast | null>;

    constructor(private toastService: ToastService) {
        this.toast$ = this.toastService.toast$;
    }

    hide() {
        this.toastService.hideToast();
    }
}
