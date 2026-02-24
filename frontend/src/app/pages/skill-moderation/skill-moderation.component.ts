import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';
import { ToastService } from '../../services/toast/toast.service';
import { LucideAngularModule, Check, X, User, BookOpen } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-skill-moderation',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  template: `
    <div class="p-8">
      <div class="mb-8">
        <h1 class="text-3xl font-black text-enicar-blue mb-2 tracking-tight">Skill Moderation</h1>
        <p class="text-gray-500">Review and approve new teaching expertise requests from students.</p>
      </div>

      <div *ngIf="pendingRequests.length === 0" class="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
        <div class="text-5xl mb-4">✨</div>
        <h3 class="text-xl font-bold text-gray-900 mb-2">No pending requests</h3>
        <p class="text-gray-500">The moderation queue is clear. Good job!</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let request of pendingRequests" class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group">
          <div class="flex items-start justify-between mb-6">
            <div class="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-2xl font-black">
              {{ request.icon || '🎓' }}
            </div>
            <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button (click)="approve(request.id)" class="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-colors">
                <lucide-icon [name]="Check" class="w-5 h-5"></lucide-icon>
              </button>
              <button (click)="reject(request.id)" class="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors">
                <lucide-icon [name]="X" class="w-5 h-5"></lucide-icon>
              </button>
            </div>
          </div>

          <div class="mb-4">
            <h3 class="text-lg font-black text-gray-900 mb-1">{{ request.skillName }}</h3>
            <p class="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">{{ request.category }}</p>
            <p class="text-sm text-gray-600 line-clamp-3 mb-4 italic">"{{ request.description }}"</p>
          </div>

          <div class="pt-4 border-t border-gray-50 flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
              <lucide-icon [name]="User" class="w-4 h-4"></lucide-icon>
            </div>
            <div>
              <p class="text-[10px] font-black text-gray-400 border-b border-transparent uppercase tracking-wider leading-none">Requested by</p>
              <p class="text-xs font-bold text-gray-900">{{ request.userFullName || 'Anonymous' }}</p>
            </div>
          </div>
          
          <div class="mt-6 flex gap-3">
              <button (click)="approve(request.id)" class="flex-1 py-3 rounded-xl bg-green-600 text-white text-xs font-black uppercase tracking-widest hover:bg-green-700 transition shadow-lg shadow-green-200">Approve</button>
              <button (click)="reject(request.id)" class="flex-1 py-3 rounded-xl bg-white text-gray-400 text-xs font-black uppercase tracking-widest border border-gray-100 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition">Reject</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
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
