import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { SkillService, UserSkillRequest } from '../../services/skill/skill.service';
import { AuthService } from '../../services/auth/auth.service';

@Component({
    selector: 'app-teach',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="min-h-screen bg-gray-50 pt-20"> <!-- Added padding for fixed navbar -->
        <div class="max-w-4xl mx-auto px-6 py-12">
            <div class="text-center mb-12">
                <div class="inline-flex items-center justify-center w-20 h-20 gradient-enicar rounded-full mb-4 shadow-xl">
                    <span class="text-4xl">📚</span>
                </div>
                <h1 class="text-4xl font-black text-gray-900 mb-4">Share Your Knowledge</h1>
                <p class="text-xl text-gray-600">Teach a skill and earn credits while helping others grow</p>
            </div>

            <div class="bg-white rounded-2xl p-8 shadow-xl">
                <form class="space-y-6" (ngSubmit)="addSkill()">
                    <div>
                        <label class="block text-sm font-bold text-gray-900 mb-3">🎯 Skill Name</label>
                        <input type="text" [(ngModel)]="skillName" name="skillName" placeholder="e.g., Python Programming, French Conversation" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold">
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-900 mb-3">📂 Category</label>
                        <select [(ngModel)]="category" name="category" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold bg-white">
                            <option value="Programming">💻 Programming</option>
                            <option value="Design">🎨 Design</option>
                            <option value="Business">📊 Business</option>
                            <option value="Languages">🗣️ Languages</option>
                            <option value="Soft Skills">🤝 Soft Skills</option>
                            <option value="Engineering">⚙️ Engineering</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-900 mb-3">📊 Your Proficiency Level</label>
                        <div class="grid grid-cols-4 gap-3">
                            <button type="button" *ngFor="let level of levels" (click)="selectProficiency(level.name)" 
                                [class.border-enicar-blue]="proficiency === level.name"
                                [class.bg-blue-50]="proficiency === level.name"
                                class="proficiency-btn p-4 border-2 border-gray-200 rounded-xl hover:border-enicar-blue transition text-center">
                                <div class="text-2xl mb-1">{{level.icon}}</div>
                                <div class="text-sm font-bold">{{level.name}}</div>
                            </button>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-900 mb-3">📝 Description</label>
                        <textarea [(ngModel)]="description" name="description" rows="4" placeholder="Describe what you can teach and your approach..." class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"></textarea>
                    </div>

                    <div class="grid grid-cols-2 gap-6">
                        <div class="col-span-2">
                            <label class="block text-sm font-bold text-gray-900 mb-3">👥 Max Students</label>
                            <input type="number" [(ngModel)]="maxStudents" name="maxStudents" value="1" min="1" max="10" class="w-full px-4 py-3 border-2 border-gray-100 bg-gray-50 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-enicar-blue outline-none font-bold text-2xl text-center transition-all">
                        </div>
                    </div>

                    <div class="bg-blue-50 border-2 border-blue-100 rounded-xl p-4 flex items-center justify-between">
                        <span class="font-bold text-gray-700">Credits Earned Per Session</span>
                        <span class="bg-white px-4 py-1.5 rounded-full font-black text-enicar-blue shadow-sm">1 Credit</span>
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-900 mb-3">📍 Preferred Mode</label>
                        <div class="grid grid-cols-3 gap-3">
                            <button type="button" (click)="selectTeachMode('Online')" 
                                [class.border-enicar-blue]="mode === 'Online'"
                                [class.bg-blue-50]="mode === 'Online'"
                                class="teach-mode-btn p-4 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue transition-all text-center">
                                <div class="text-3xl mb-2">💻</div>
                                <div class="font-bold text-sm">Online</div>
                            </button>
                            <button type="button" (click)="selectTeachMode('In Person')" 
                                [class.border-enicar-blue]="mode === 'In Person'"
                                [class.bg-blue-50]="mode === 'In Person'"
                                class="teach-mode-btn p-4 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue transition-all text-center">
                                <div class="text-3xl mb-2">🏫</div>
                                <div class="font-bold text-sm">In Person</div>
                            </button>
                            <button type="button" (click)="selectTeachMode('Both')" 
                                [class.border-enicar-blue]="mode === 'Both'"
                                [class.bg-blue-50]="mode === 'Both'"
                                class="teach-mode-btn p-4 border-2 border-gray-100 bg-gray-50 rounded-xl hover:border-enicar-blue transition-all text-center">
                                <div class="text-3xl mb-2">🔄</div>
                                <div class="font-bold text-sm">Both</div>
                            </button>
                        </div>
                    </div>

                    <div class="pt-6 border-t-2">
                        <button type="submit" [disabled]="loading" class="w-full py-4 gradient-enicar text-white font-black text-lg rounded-xl hover:shadow-2xl transition-all disabled:opacity-70 shadow-lg shadow-blue-200">
                            {{ loading ? 'Adding Skill...' : '✨ Add Skill & Start Teaching' }}
                        </button>
                    </div>
                </form>
            </div>

            <div class="mt-8 bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
                <h3 class="font-bold text-gray-900 mb-3">💡 Teaching Tips</h3>
                <ul class="space-y-2 text-sm text-gray-700">
                    <li class="flex items-start"><span class="mr-2">✓</span> Be clear about what students will learn</li>
                    <li class="flex items-start"><span class="mr-2">✓</span> Set realistic expectations about skill level</li>
                    <li class="flex items-start"><span class="mr-2">✓</span> Prepare materials in advance</li>
                    <li class="flex items-start"><span class="mr-2">✓</span> Be punctual and professional</li>
                </ul>
            </div>
        </div>
    </div>
  `
})
export class TeachComponent {
    skillName = '';
    category = 'Programming';
    proficiency = '';
    description = '';
    credits = 1;
    maxStudents = 1;
    mode = 'Both';
    loading = false;

    levels = [
        { name: 'Beginner', icon: '🌱' },
        { name: 'Intermediate', icon: '📈' },
        { name: 'Advanced', icon: '🚀' },
        { name: 'Expert', icon: '👑' }
    ];

    constructor(
        private toastService: ToastService,
        private router: Router,
        private skillService: SkillService,
        private authService: AuthService
    ) { }

    selectProficiency(level: string) {
        this.proficiency = level;
    }

    selectTeachMode(mode: string) {
        this.mode = mode;
    }

    addSkill() {
        if (!this.skillName || !this.proficiency || !this.mode) {
            this.toastService.showToast('warning', 'Missing Fields', 'Please fill in all required fields.');
            return;
        }

        const currentUser = this.authService.currentUserValue;
        if (!currentUser) {
            this.toastService.showToast('error', 'Authentication Error', 'You must be logged in to add a skill.');
            return;
        }

        this.loading = true;

        const request: UserSkillRequest = {
            userId: currentUser.userId,
            skillName: this.skillName,
            category: this.category,
            proficiencyLevel: this.proficiency.toUpperCase(),
            description: this.description,
            hourlyRateCredits: this.credits
        };

        this.skillService.addTeachSkill(request).subscribe({
            next: () => {
                this.loading = false;
                this.toastService.showToast('success', 'Skill Submitted', 'Your request has been sent for moderation.');
                setTimeout(() => {
                    this.router.navigate(['/profile']);
                }, 1500);
            },
            error: (err) => {
                this.loading = false;
                this.toastService.showToast('error', 'Error', 'Failed to submit skill request.');
                console.error('Skill submission error', err);
            }
        });
    }
}
