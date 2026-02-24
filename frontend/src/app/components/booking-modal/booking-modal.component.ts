import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Users, Clock, Calendar, CheckCircle, Video, MapPin, X } from 'lucide-angular';

@Component({
    selector: 'app-booking-modal',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
    <div *ngIf="isOpen" class="fixed inset-0 bg-black/60 z-[80] flex items-center justify-center p-4 modal-backdrop" (click)="closeConfig($event)">
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in relative">
            <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between z-10">
                <div>
                    <h3 class="text-2xl font-bold text-gray-900">📚 Book a Session</h3>
                    <p class="text-sm text-gray-600 mt-1">Reserve your learning session</p>
                </div>
                <button (click)="close()" class="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
            </div>
            
            <div class="p-6 space-y-6">
                <!-- Dynamic Teacher Card -->
                <div class="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-100">
                    <div class="w-20 h-20 gradient-enicar rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg border-4 border-white">
                        <img *ngIf="skill?.profilePicture" [src]="skill.profilePicture" class="w-full h-full rounded-full object-cover">
                        <span *ngIf="!skill?.profilePicture">{{ getInitials(skill?.userName || 'S T') }}</span>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 text-lg">{{ skill?.userName || 'Loading...' }}</h4>
                        <p class="text-sm text-enicar-blue font-black uppercase tracking-tight">{{ skill?.name }}</p>
                        <div class="flex items-center mt-1">
                            <span class="text-yellow-500 text-sm">⭐⭐⭐⭐⭐</span>
                            <span class="text-gray-500 text-xs ml-2 font-semibold font-black">(APPROVED TUTOR)</span>
                        </div>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-bold text-gray-900 mb-3">📅 Select Date</label>
                    <input type="date" class="w-full px-4 py-3 border-2 border-gray-100 bg-gray-50 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-enicar-blue outline-none font-semibold transition-all">
                </div>

                <div>
                    <label class="block text-sm font-bold text-gray-900 mb-3">🕐 Select Time</label>
                    <div class="grid grid-cols-3 gap-3">
                        <button *ngFor="let time of times" (click)="selectTime(time)" 
                            [class.border-enicar-blue]="selectedTime === time" 
                            [class.bg-enicar-blue]="selectedTime === time"
                            [class.text-white]="selectedTime === time"
                            class="time-slot px-4 py-3 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue transition-all font-black text-gray-700 text-sm">
                            {{ time }}
                        </button>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-bold text-gray-900 mb-3">⏱️ Duration</label>
                    <div class="w-full px-4 py-3 bg-blue-50 border-2 border-blue-100 rounded-xl font-black text-enicar-blue flex items-center justify-between">
                        <span>1 hour session</span>
                        <span class="bg-white px-3 py-1 rounded-full text-xs shadow-sm shadow-blue-200">Fixed Cost: 1 Credit</span>
                    </div>
                    <p class="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest italic">* Sessions are currently limited to 1hr for optimal exchange</p>
                </div>

                <div>
                    <label class="block text-sm font-bold text-gray-900 mb-3">📍 Mode</label>
                    <div class="grid grid-cols-2 gap-4">
                        <button (click)="selectMode('online')" 
                            [class.border-enicar-blue]="selectedMode === 'online'" 
                            [class.bg-blue-50]="selectedMode === 'online'"
                            class="mode-btn p-5 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue hover:bg-white transition-all text-center group">
                            <div class="text-4xl mb-2 group-hover:scale-110 transition-transform">💻</div>
                            <div class="font-black text-gray-900">Online</div>
                            <div class="text-[10px] text-gray-500 mt-1 font-bold uppercase tracking-tighter">Google Meet</div>
                        </button>
                        <button (click)="selectMode('in-person')" 
                            [class.border-enicar-blue]="selectedMode === 'in-person'" 
                            [class.bg-blue-50]="selectedMode === 'in-person'"
                            class="mode-btn p-5 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue hover:bg-white transition-all text-center group">
                            <div class="text-4xl mb-2 group-hover:scale-110 transition-transform">🏫</div>
                            <div class="font-black text-gray-900">In Person</div>
                            <div class="text-[10px] text-gray-500 mt-1 font-bold uppercase tracking-tighter">Campus ENICarthage</div>
                        </button>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-bold text-gray-900 mb-3">📝 Additional Notes</label>
                    <textarea rows="3" placeholder="What would you like to focus on during this session?" 
                        class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-enicar-blue outline-none transition-all"></textarea>
                </div>

                <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-100 space-y-4">
                    <h4 class="font-black text-gray-900 text-lg flex items-center">
                        <span class="mr-2">📋</span> Booking Summary
                    </h4>
                    <div class="space-y-3">
                        <div class="flex justify-between items-center bg-white/50 p-3 rounded-xl border border-white">
                            <span class="text-gray-600 font-bold text-sm">Duration</span>
                            <span class="font-black text-gray-900">1 Hour</span>
                        </div>
                        <div class="flex justify-between items-center bg-white/50 p-3 rounded-xl border border-white">
                            <span class="text-gray-600 font-bold text-sm">Total Cost</span>
                            <span class="font-black text-enicar-blue">1 Credit</span>
                        </div>
                    </div>
                </div>

                <div class="flex space-x-3 pt-2">
                    <button (click)="close()" class="flex-1 px-6 py-4 border-2 border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-50 transition-all uppercase tracking-widest text-xs">Cancel</button>
                    <button (click)="confirm()" class="flex-[2] px-6 py-4 gradient-enicar text-white font-black rounded-xl hover:shadow-2xl hover-scale transition-all uppercase tracking-widest text-xs shadow-lg shadow-blue-200">Confirm Booking →</button>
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

    times = ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'];
    selectedTime = '';
    selectedMode = '';

    getInitials(name: string): string {
        if (!name) return '??';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    close() {
        this.closeEvent.emit();
    }

    confirm() {
        this.confirmEvent.emit();
    }

    closeConfig(event: MouseEvent) {
        if (event.target === event.currentTarget) {
            this.close();
        }
    }

    selectTime(time: string) {
        this.selectedTime = time;
    }

    selectMode(mode: string) {
        this.selectedMode = mode;
    }
}
