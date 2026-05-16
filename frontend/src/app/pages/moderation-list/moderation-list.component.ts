import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ShieldAlert, CheckCircle, XCircle, Clock, Calendar, MessageSquare, User } from 'lucide-angular';
import { SessionService, SessionDTO } from '../../services/session.service';

@Component({
  selector: 'app-moderation-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="space-y-10 animate-fade-in py-4 pb-20">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 class="text-4xl font-black text-enicar-blue dark:text-blue-400 tracking-tighter mb-2 uppercase flex items-center gap-4">
            <lucide-icon [img]="ShieldAlert" class="w-10 h-10 text-rose-500"></lucide-icon>
            Moderation Bureau
          </h1>
          <p class="text-[var(--text-secondary)] font-black text-[10px] uppercase tracking-[0.3em] opacity-60">Quality Control & Safety Verification</p>
        </div>
      </div>

      <div *ngIf="sessions.length === 0" class="bg-[var(--bg-secondary)] rounded-[2.5rem] border-2 border-dashed border-[var(--border-color)] p-20 text-center shadow-2xl shadow-black/5">
        <div class="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <lucide-icon [img]="CheckCircle" class="w-10 h-10 text-emerald-500"></lucide-icon>
        </div>
        <h3 class="text-2xl font-black text-[var(--text-primary)] tracking-tight">Queue is Clear!</h3>
        <p class="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-[11px] mt-4 opacity-50">No sessions currently require moderation.</p>
      </div>

      <div class="grid grid-cols-1 gap-8" *ngIf="sessions.length > 0">
        <div *ngFor="let session of sessions" class="bg-[var(--bg-secondary)] rounded-[2.5rem] border border-[var(--border-color)] shadow-xl shadow-black/5 overflow-hidden hover:shadow-blue-500/10 transition-all duration-500 group">
          <div class="flex flex-col lg:flex-row">
            <!-- Left Info -->
            <div class="p-10 lg:w-2/3">
              <div class="flex flex-wrap items-center gap-4 mb-8">
                <span class="px-4 py-2 rounded-xl bg-blue-500/5 text-enicar-blue dark:text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/10">
                  {{ session.mode }}
                </span>
                <span class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] opacity-60 flex items-center gap-2">
                  <lucide-icon [img]="Clock" class="w-4 h-4"></lucide-icon>
                  {{ session.durationMinutes }} Minutes Duration
                </span>
                <span class="text-[10px] font-black text-rose-500 bg-rose-500/10 px-4 py-2 rounded-xl uppercase tracking-widest border border-rose-500/10">
                  Pending Verification
                </span>
              </div>
              
              <h3 class="text-3xl font-black text-[var(--text-primary)] tracking-tighter mb-4 group-hover:text-enicar-blue transition-colors">
                {{ session.skillTitle }}
              </h3>
              <p class="text-[15px] text-[var(--text-secondary)] font-medium leading-relaxed opacity-80 mb-10 italic">
                "{{ session.note || 'No description provided.' }}"
              </p>
              
              <div class="flex flex-wrap gap-10 pt-8 border-t border-[var(--border-color)]">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-enicar-blue shadow-inner group-hover:rotate-6 transition-transform">
                    <lucide-icon [img]="User" class="w-5 h-5"></lucide-icon>
                  </div>
                  <div>
                    <div class="text-[9px] text-[var(--text-secondary)] font-black uppercase tracking-[0.25em] opacity-50 mb-1">Knowledge Provider</div>
                    <div class="text-[13px] font-black text-[var(--text-primary)]">{{ session.teacherName }}</div>
                  </div>
                </div>

                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-enicar-blue shadow-inner group-hover:rotate-6 transition-transform">
                    <lucide-icon [img]="Calendar" class="w-5 h-5"></lucide-icon>
                  </div>
                  <div>
                    <div class="text-[9px] text-[var(--text-secondary)] font-black uppercase tracking-[0.25em] opacity-50 mb-1">Schedule Request</div>
                    <div class="text-[13px] font-black text-[var(--text-primary)]">{{ session.scheduledTime | date:'MMM d, y, HH:mm' }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Panel -->
            <div class="p-10 lg:w-1/3 bg-[var(--bg-primary)]/30 border-t lg:border-t-0 lg:border-l border-[var(--border-color)] flex flex-col justify-center gap-4">
              <button (click)="approve(session.id!)"
                class="w-full py-5 bg-emerald-500 text-white rounded-2xl text-[11px] font-black hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 uppercase tracking-[0.2em]">
                <lucide-icon [img]="CheckCircle" class="w-5 h-5"></lucide-icon>
                Verify & Publish
              </button>
              <button (click)="reject(session.id!)"
                class="w-full py-5 bg-[var(--bg-secondary)] border border-rose-500/20 text-rose-500 rounded-2xl text-[11px] font-black hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center gap-3 shadow-sm uppercase tracking-[0.2em]">
                <lucide-icon [img]="XCircle" class="w-5 h-5"></lucide-icon>
                Reject Expertise
              </button>
              <button class="mt-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.25em] hover:text-enicar-blue transition-colors text-center">
                 Access Investigation Log ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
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
