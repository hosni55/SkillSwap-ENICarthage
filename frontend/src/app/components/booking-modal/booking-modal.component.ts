import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Clock, Calendar, Check } from 'lucide-angular';
import { SessionService, SessionRequest } from '../../services/session.service';
import { ToastService } from '../../services/toast/toast.service';

@Component({
    selector: 'app-booking-modal',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
    <!-- Booking Modal (Premium Design) -->
    <div *ngIf="isOpen" class="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" (click)="closeConfig($event)"></div>
        
        <div class="relative bg-white rounded-[2.5rem] w-full max-w-xl p-10 shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
            <!-- Decorative Accent -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-enicar-blue/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

            <div class="relative z-10">
                <div class="flex items-center justify-between mb-8">
                    <div>
                        <h3 class="text-3xl font-black text-slate-900 tracking-tight">Book Session</h3>
                        <p class="text-slate-500 font-medium text-sm mt-1">Mentor: {{ skill?.userName || 'Loading...' }}</p>
                    </div>
                    <div class="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl animate-pulse">🗓️</div>
                </div>

                <div class="space-y-6">
                    <!-- Skill Info -->
                    <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                        <div>
                            <div class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Focusing on</div>
                            <div class="text-lg font-black text-slate-900">{{ skill?.name }}</div>
                        </div>
                        <div class="text-right">
                            <div class="text-lg font-black text-enicar-blue">{{ skill?.hourlyRateCredits || 1 }} CR</div>
                            <div class="text-[10px] font-black text-slate-400 uppercase tracking-widest">per hour</div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Date/Time Picker -->
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Planned Date & Time</label>
                            <div class="relative group">
                                <lucide-icon [img]="Calendar" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-enicar-blue transition-colors"></lucide-icon>
                                <input type="datetime-local" [(ngModel)]="scheduledTime"
                                    class="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-slate-700">
                            </div>
                        </div>

                        <!-- Duration Selector -->
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Duration</label>
                            <div class="relative group">
                                <lucide-icon [img]="Clock" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors"></lucide-icon>
                                <select [(ngModel)]="durationMinutes"
                                    class="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-slate-700 bg-none appearance-none">
                                    <option [value]="30">30 Minutes</option>
                                    <option [value]="60">1 Hour</option>
                                    <option [value]="90">1.5 Hours</option>
                                    <option [value]="120">2 Hours</option>
                                    <option [value]="180">3 Hours</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Note -->
                    <div class="space-y-1.5">
                         <label class="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Special Instruction / Note</label>
                         <textarea [(ngModel)]="note" rows="3"
                            placeholder="Tell {{ skill?.userName || 'Mentor' }} what you'd like to focus on..."
                            class="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-medium text-slate-700 resize-none"></textarea>
                    </div>

                    <!-- Summary & Cost -->
                    <div class="pt-6 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <div class="text-[11px] font-black text-slate-400 uppercase tracking-widest">Total cost estimate</div>
                            <div class="text-2xl font-black text-emerald-600 flex items-center gap-2">
                                💰 {{ getCalculatedCost() }} <span class="text-xs text-slate-400 font-bold uppercase">credits</span>
                            </div>
                        </div>
                        <div class="flex gap-3">
                            <button (click)="close()" 
                                class="px-6 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">
                                Cancel
                            </button>
                            <button (click)="confirm()" [disabled]="isSubmitting"
                                class="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-enicar-blue transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2 disabled:opacity-50 disabled:translate-y-0 active:translate-y-0.5">
                                <lucide-icon *ngIf="!isSubmitting" [img]="Check" class="w-4 h-4"></lucide-icon>
                                <span *ngIf="isSubmitting" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                Confirm Request
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `
})
export class BookingModalComponent {
    @Input() isOpen = false;
    @Input() skill: any = null;
    @Output() closeEvent = new EventEmitter<void>();
    @Output() confirmEvent = new EventEmitter<void>();

    scheduledTime: string = this.getTomorrowDefault();
    durationMinutes: number = 60;
    note: string = '';
    isSubmitting = false;

    Clock = Clock;
    Calendar = Calendar;
    Check = Check;

    constructor(
        private sessionService: SessionService,
        private toastService: ToastService
    ) {}

    getTomorrowDefault(): string {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        d.setHours(9, 0, 0, 0);
        return d.toISOString().slice(0, 16);
    }

    getCalculatedCost(): number {
        const rate = this.skill?.hourlyRateCredits || 1;
        return (this.durationMinutes / 60) * rate;
    }

    close() {
        if (this.isSubmitting) return;
        this.closeEvent.emit();
    }

    closeConfig(event: MouseEvent) {
        if (event.target === event.currentTarget) {
            this.close();
        }
    }

    confirm() {
        if (!this.skill) return;

        let finalTime = this.scheduledTime;
        if (finalTime.length === 16) {
           finalTime += ':00';
        }

        const request: SessionRequest = {
            teacherId: this.skill.userId || this.skill.id,
            skillId: this.skill.skillId || this.skill.id,
            scheduledTime: finalTime,
            durationMinutes: Number(this.durationMinutes),
            mode: 'ONLINE',
            note: this.note
        };

        this.isSubmitting = true;
        this.sessionService.createSession(request).subscribe({
            next: () => {
                this.isSubmitting = false;
                this.toastService.showToast('success', 'Request Sent!', 'Your session request has been sent for approval.');
                this.confirmEvent.emit();
                this.close();
                this.note = '';
                this.durationMinutes = 60;
            },
            error: (err) => {
                this.isSubmitting = false;
                console.error('Booking failed', err);
                let errorMessage = 'An unknown error occurred';
                if (typeof err.error === 'string') {
                    errorMessage = err.error;
                } else if (err.error?.message) {
                    errorMessage = err.error.message;
                } else if (err.message) {
                    errorMessage = err.message;
                } else if (err.statusText && err.status !== 0) {
                    errorMessage = `Server error: ${err.status} ${err.statusText}`;
                }
                this.toastService.showToast('error', 'Booking Failed', errorMessage);
            }
        });
    }
}
