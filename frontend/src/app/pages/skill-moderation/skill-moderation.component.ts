import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';
import { ToastService } from '../../services/toast/toast.service';
import { LucideAngularModule, Check, X, User, BookOpen } from 'lucide-angular';

@Component({
  selector: 'app-skill-moderation',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="space-y-10 animate-fade-in py-4 pb-20">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 class="text-4xl font-black text-enicar-blue dark:text-blue-400 tracking-tighter mb-2 uppercase flex items-center gap-4">
            <lucide-icon [img]="BookOpen" class="w-10 h-10 text-blue-500"></lucide-icon>
            Skill Moderation
          </h1>
          <p class="text-[var(--text-secondary)] font-black text-[10px] uppercase tracking-[0.3em] opacity-60">Reviewing teaching expertise requests</p>
        </div>
      </div>

      <div *ngIf="pendingRequests.length === 0" class="bg-[var(--bg-secondary)] rounded-[2.5rem] border-2 border-dashed border-[var(--border-color)] p-20 text-center shadow-2xl shadow-black/5">
        <div class="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">
          ✨
        </div>
        <h3 class="text-2xl font-black text-[var(--text-primary)] tracking-tight">Queue is Clear!</h3>
        <p class="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-[11px] mt-4 opacity-50">No pending expertise requests found.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let request of pendingRequests" class="bg-[var(--bg-secondary)] rounded-[2.5rem] p-8 border border-[var(--border-color)] shadow-xl shadow-black/5 hover:shadow-blue-500/10 transition-all duration-500 group relative">
          <div class="flex items-start justify-between mb-8">
            <div class="w-16 h-16 rounded-[1.5rem] bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-enicar-blue text-2xl font-black shadow-inner group-hover:rotate-6 transition-transform">
              {{ request.icon || '🎓' }}
            </div>
            <div class="flex gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
              <button (click)="approve(request.id)" class="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20">
                <lucide-icon [img]="Check" class="w-5 h-5"></lucide-icon>
              </button>
              <button (click)="reject(request.id)" class="p-3 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20">
                <lucide-icon [img]="X" class="w-5 h-5"></lucide-icon>
              </button>
            </div>
          </div>

          <div class="mb-8">
            <h3 class="text-2xl font-black text-[var(--text-primary)] tracking-tight mb-2 group-hover:text-enicar-blue transition-colors">{{ request.skillName }}</h3>
            <p class="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-6 inline-block bg-blue-500/5 px-4 py-1.5 rounded-lg border border-blue-500/10">
              {{ request.category }}
            </p>
            <p class="text-[15px] text-[var(--text-secondary)] font-medium leading-relaxed opacity-80 line-clamp-3 italic">
              "{{ request.description }}"
            </p>
          </div>

          <div class="pt-6 border-t border-[var(--border-color)] flex items-center gap-4 mb-8">
            <div class="w-10 h-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] shadow-inner">
              <lucide-icon [img]="User" class="w-4 h-4"></lucide-icon>
            </div>
            <div>
              <p class="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-[0.25em] opacity-40 leading-none mb-1">Expert Request by</p>
              <p class="text-xs font-black text-[var(--text-primary)] tracking-tight">{{ request.userFullName || 'Anonymous Provider' }}</p>
            </div>
          </div>
          
          <div class="flex gap-4">
              <button (click)="approve(request.id)" class="flex-1 py-4 rounded-[1.25rem] bg-emerald-500 text-white text-[11px] font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-emerald-500/20">Grant Expertise</button>
              <button (click)="reject(request.id)" class="flex-1 py-4 rounded-[1.25rem] bg-[var(--bg-primary)] text-[var(--text-secondary)] text-[11px] font-black uppercase tracking-[0.2em] border border-[var(--border-color)] hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all">Decline</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class SkillModerationComponent implements OnInit {
  readonly Check = Check;
  readonly X = X;
  readonly User = User;
  readonly BookOpen = BookOpen;

  pendingRequests: SkillDTO[] = [];

  constructor(
    private skillService: SkillService,
    private toastService: ToastService
  ) { }

  ngOnInit() {
    this.loadPendingRequests();
  }

  loadPendingRequests() {
    this.skillService.getPendingSkills().subscribe({
      next: (requests) => this.pendingRequests = requests,
      error: () => this.toastService.showToast('error', 'Error', 'Failed to load skill requests')
    });
  }

  approve(id: number) {
    this.skillService.approveSkill(id).subscribe({
      next: () => {
        this.toastService.showToast('success', 'Approved', 'The skill expertise has been activated.');
        this.loadPendingRequests();
      },
      error: () => this.toastService.showToast('error', 'Error', 'Failed to approve skill')
    });
  }

  reject(id: number) {
    if (confirm('Are you sure you want to reject this skill expertise request?')) {
      this.skillService.rejectSkill(id).subscribe({
        next: () => {
          this.toastService.showToast('warning', 'Rejected', 'The request has been removed.');
          this.loadPendingRequests();
        },
        error: () => this.toastService.showToast('error', 'Error', 'Failed to reject skill')
      });
    }
  }
}
