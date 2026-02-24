import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ShieldAlert, CheckCircle, XCircle, Clock, Calendar, MessageSquare, User } from 'lucide-angular';
import { SessionService, SessionDTO } from '../../services/session.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-moderation-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  template: `
    <div class="p-8 animate-fade-in">
      <div class="mb-8">
        <h1 class="text-2xl font-black text-enicar-blue flex items-center gap-3 tracking-tight">
          <lucide-icon [name]="ShieldAlert" class="text-enicar-red"></lucide-icon>
          {{ 'sidebar.moderation' | translate }}
        </h1>
        <p class="text-gray-500 text-sm mt-1">Review flagged sessions or sessions pending quality verification</p>
      </div>

      <div *ngIf="sessions.length === 0" class="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
        <div class="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500">
          <lucide-icon [name]="CheckCircle" class="w-8 h-8"></lucide-icon>
        </div>
        <h3 class="text-lg font-bold text-gray-900">Queue is Clear!</h3>
        <p class="text-gray-500 mt-2">No sessions currently require moderation.</p>
      </div>

      <div class="grid grid-cols-1 gap-6" *ngIf="sessions.length > 0">
        <div *ngFor="let session of sessions" class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
          <div class="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <!-- Left Info -->
            <div class="p-6 md:w-2/3">
              <div class="flex items-center gap-3 mb-4">
                <span class="px-2.5 py-1 rounded-md bg-[#003A75]/10 text-[#003A75] text-[10px] font-bold uppercase tracking-wider">
                  {{ session.mode }}
                </span>
                <span class="text-xs text-gray-400 flex items-center gap-1.5">
                  <lucide-icon [name]="Clock" class="w-3.5 h-3.5"></lucide-icon>
                  {{ session.durationMinutes }} min
                </span>
              </div>
              
              <h3 class="text-lg font-extrabold text-[#0D1B2A] mb-2">{{ session.skillTitle }}</h3>
              <p class="text-sm text-gray-600 line-clamp-2 mb-6">{{ session.note || 'No description provided.' }}</p>
              
              <div class="flex flex-wrap gap-6">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <lucide-icon [name]="User" class="w-4 h-4 text-gray-500"></lucide-icon>
                  </div>
                  <div>
                    <div class="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Teacher</div>
                    <div class="text-xs font-bold text-gray-900">{{ session.teacherName }}</div>
                  </div>
                </div>

                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <lucide-icon [name]="Calendar" class="w-4 h-4 text-gray-500"></lucide-icon>
                  </div>
                  <div>
                    <div class="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Requested On</div>
                    <div class="text-xs font-bold text-gray-900">{{ session.scheduledTime | date:'mediumDate' }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Panel -->
            <div class="p-6 md:w-1/3 bg-gray-50/50 flex flex-col justify-center gap-3">
              <button (click)="approve(session.id!)"
                class="w-full py-2.5 bg-green-500 text-white rounded-xl text-xs font-bold hover:bg-green-600 transition-all flex items-center justify-center gap-2 shadow-sm">
                <lucide-icon [name]="CheckCircle" class="w-4 h-4"></lucide-icon>
                Approve Session
              </button>
              <button (click)="reject(session.id!)"
                class="w-full py-2.5 bg-white border border-red-200 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50 transition-all flex items-center justify-center gap-2">
                <lucide-icon [name]="XCircle" class="w-4 h-4"></lucide-icon>
                Reject & Flag
              </button>
              <div class="mt-2 text-center">
                 <button class="text-[11px] text-gray-400 font-bold hover:text-gray-600">View Detailed Log</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn 0.4s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class ModerationListComponent implements OnInit {
  readonly ShieldAlert = ShieldAlert;
  readonly CheckCircle = CheckCircle;
  readonly XCircle = XCircle;
  readonly Clock = Clock;
  readonly Calendar = Calendar;
  readonly User = User;

  sessions: SessionDTO[] = [];

  constructor(private sessionService: SessionService) { }

  ngOnInit(): void {
    this.loadQueue();
  }

  loadQueue(): void {
    this.sessionService.getModerationQueue().subscribe({
      next: (data) => this.sessions = data,
      error: (err) => console.error('Moderation load error', err)
    });
  }

  approve(id: number): void {
    if (confirm('Approve this session for the platform?')) {
      this.sessionService.approveSession(id).subscribe({
        next: () => this.loadQueue(),
        error: (err) => console.error('Approve error', err)
      });
    }
  }

  reject(id: number): void {
    const reason = prompt('Please specify a reason for rejection:');
    if (reason) {
      this.sessionService.rejectSession(id, reason).subscribe({
        next: () => this.loadQueue(),
        error: (err) => console.error('Reject error', err)
      });
    }
  }
}
