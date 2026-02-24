import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { UserService, UserDTO } from '../../services/user.service';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';
import { AuthService } from '../../services/auth/auth.service';


@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="min-h-screen bg-gray-50 pt-20">
        <div class="max-w-5xl mx-auto px-6 py-12">
            <div class="gradient-enicar rounded-3xl p-8 mb-8 shadow-xl text-white relative overflow-hidden">
                <div class="absolute top-0 right-0 opacity-10 text-9xl">👤</div>
                <div class="relative flex items-center space-x-6">
                    <div (click)="isOwnProfile && fileInput.click()" [class.cursor-pointer]="isOwnProfile" class="group relative w-32 h-32 bg-white rounded-full flex items-center justify-center text-enicar-blue font-black text-4xl shadow-2xl overflow-hidden transition-transform hover:scale-105">
                        <ng-container *ngIf="user?.profilePicture; else noPic">
                            <img [src]="user.profilePicture" class="w-full h-full object-cover group-hover:opacity-50 transition-opacity" alt="Profile">
                        </ng-container>
                        <ng-template #noPic>
                            <span class="group-hover:opacity-20 transition-opacity">{{ getInitials() }}</span>
                        </ng-template>
                        <div *ngIf="isOwnProfile" class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 text-white text-xs font-black uppercase text-center px-4">
                            Change Photo
                        </div>
                        <input #fileInput type="file" class="hidden" (change)="onFileSelected($event)" accept="image/*">
                    </div>
                    <div>
                        <h1 class="text-4xl font-black mb-2">{{ user?.fullName || 'User Profile' }}</h1>
                        <p class="text-blue-100 text-lg mb-4">{{ user?.department || 'Department' }} • {{ user?.year || 'Year' }} • {{ user?.email }}</p>
                        <div class="flex items-center space-x-6">
                            <div class="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                <span class="font-bold">⭐ {{ user?.averageRating || 0 | number:'1.1-1' }} Rating</span>
                            </div>
                            <div class="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                <span class="font-bold">💰 {{ user?.credits || 0 }} Credits</span>
                            </div>
                            <div class="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                <span class="font-bold">📚 {{ user?.totalSessions || 0 }} Sessions</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-8">
                    <!-- Bio Section (Public/Private) -->
                    <div class="bg-white rounded-2xl p-8 shadow-md" *ngIf="!isOwnProfile">
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">📝 Bio</h2>
                        <p class="text-gray-600 leading-relaxed italic whitespace-pre-wrap">
                            {{ user?.bio || "This user hasn't provided a bio yet." }}
                        </p>
                    </div>

                    <div class="bg-white rounded-2xl p-6 shadow-md" *ngIf="isOwnProfile">
                        <h2 class="text-2xl font-bold text-gray-900 mb-6">✏️ Edit Profile</h2>
                        <form class="space-y-6" (ngSubmit)="saveProfile()">
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-sm font-bold text-gray-900 mb-2">First Name</label>
                                    <input type="text" [(ngModel)]="formUser.firstName" name="firstName" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-gray-900 mb-2">Last Name</label>
                                    <input type="text" [(ngModel)]="formUser.lastName" name="lastName" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold">
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-gray-900 mb-2">Bio</label>
                                <textarea rows="4" [(ngModel)]="formUser.bio" name="bio" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" placeholder="Tell us about your skills and experience..."></textarea>
                            </div>
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-sm font-bold text-gray-900 mb-2">Department</label>
                                    <select [(ngModel)]="formUser.department" name="department" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold bg-white">
                                        <option>Computer Engineering</option>
                                        <option>Mechatronics</option>
                                        <option>GSIL</option>
                                        <option>Infotronics</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-gray-900 mb-2">Year</label>
                                    <select [(ngModel)]="formUser.year" name="year" class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold bg-white">
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" class="w-full py-4 gradient-enicar text-white font-bold rounded-xl hover:shadow-lg transition">💾 Save Changes</button>
                        </form>
                    </div>

                    <div class="bg-white rounded-2xl p-6 shadow-md">
                        <div class="flex items-center justify-between mb-6">
                            <h2 class="text-2xl font-bold text-gray-900">🎓 {{ isOwnProfile ? 'My Skills' : 'Expertise' }}</h2>
                            <button *ngIf="isOwnProfile" (click)="goToTeach()" class="text-enicar-blue font-black text-sm hover:underline tracking-tight">ADD NEW +</button>
                        </div>
                        <div class="space-y-6">
                            <!-- Teaching -->
                            <div *ngIf="userTeachSkills.length > 0">
                                <h3 class="text-xs font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center">
                                    <span class="mr-2">👨‍🏫</span> Teaching
                                </h3>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div *ngFor="let s of userTeachSkills" class="group p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center justify-between hover:bg-white hover:shadow-lg transition-all">
                                        <div>
                                            <div class="font-black text-gray-900 text-sm">{{ s.name }}</div>
                                            <div class="text-[10px] font-black uppercase text-blue-500 bg-blue-100 px-2 py-0.5 rounded-md inline-block mt-1">{{ s.category }}</div>
                                        </div>
                                        <div class="flex items-center space-x-2">
                                            <div class="text-right mr-1">
                                                <div class="text-xs font-black text-gray-900">{{ s.hourlyRateCredits || 10 }} PTS</div>
                                                <div *ngIf="isOwnProfile" class="text-[10px] text-gray-400 font-bold uppercase">{{ s.moderationStatus || 'PENDING' }}</div>
                                            </div>
                                            <button (click)="openSkillDetail(s, 'TEACH')" class="p-2 text-blue-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                                            </button>
                                            <button *ngIf="isOwnProfile" (click)="deleteSkill(s.id, 'TEACH')" class="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Skill">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Learning (Only show to owner?) or show interests to public -->
                            <div *ngIf="userLearnSkills.length > 0">
                                <h3 class="text-xs font-black text-purple-600 uppercase tracking-widest mb-4 flex items-center">
                                    <span class="mr-2">📖</span> Learning Interests
                                </h3>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div *ngFor="let s of userLearnSkills" class="group p-4 bg-purple-50/50 rounded-2xl border border-purple-100 flex items-center justify-between hover:bg-white hover:shadow-lg transition-all">
                                        <div>
                                            <div class="font-black text-gray-900 text-sm">{{ s.name }}</div>
                                            <div class="text-[10px] font-black uppercase text-purple-500 bg-purple-100 px-2 py-0.5 rounded-md inline-block mt-1">{{ s.category }}</div>
                                        </div>
                                        <div class="flex items-center space-x-2">
                                            <button (click)="openSkillDetail(s, 'LEARN')" class="p-2 text-blue-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                                            </button>
                                            <button *ngIf="isOwnProfile" (click)="deleteSkill(s.id, 'LEARN')" class="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Remove Skill">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Skill Detail Modal -->
                            <div *ngIf="selectedSkill" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" (click)="closeSkillDetail()">
                                <div class="bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl" (click)="$event.stopPropagation()">
                                    <div class="flex items-start justify-between mb-6">
                                        <div>
                                            <h3 class="text-2xl font-black text-gray-900">{{ selectedSkill.name }}</h3>
                                            <span *ngIf="isOwnProfile" class="text-[11px] font-black uppercase px-3 py-1 rounded-full mt-2 inline-block"
                                                [class]="selectedSkill.moderationStatus === 'APPROVED' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'">
                                                {{ selectedSkill.moderationStatus || 'PENDING' }}
                                            </span>
                                        </div>
                                        <button (click)="closeSkillDetail()" class="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-500"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                        </button>
                                    </div>
                                    <div class="space-y-4">
                                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                            <span class="text-sm text-gray-500 font-semibold">Category</span>
                                            <span class="text-sm font-black text-blue-600 bg-blue-100 px-3 py-1 rounded-lg uppercase">{{ selectedSkill.category }}</span>
                                        </div>
                                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                            <span class="text-sm text-gray-500 font-semibold">Rate</span>
                                            <span class="text-sm font-black text-gray-900">{{ selectedSkill.hourlyRateCredits || 10 }} Credits/hr</span>
                                        </div>
                                        <div *ngIf="selectedSkill.proficiencyLevel" class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                            <span class="text-sm text-gray-500 font-semibold">Level</span>
                                            <span class="text-sm font-black text-gray-900">{{ selectedSkill.proficiencyLevel }}</span>
                                        </div>
                                        <div *ngIf="selectedSkill.description" class="p-3 bg-gray-50 rounded-xl">
                                            <span class="text-sm text-gray-500 font-semibold block mb-2">Description</span>
                                            <p class="text-sm text-gray-700">{{ selectedSkill.description }}</p>
                                        </div>
                                    </div>
                                    <div class="mt-6 flex gap-3">
                                        <button (click)="closeSkillDetail()" class="flex-1 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors">Close</button>
                                        <button *ngIf="isOwnProfile" (click)="deleteSkill(selectedSkill.id, selectedSkillType!); closeSkillDetail()" class="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-colors">Delete Skill</button>
                                    </div>
                                </div>
                            </div>

                            <div *ngIf="isOwnProfile && userTeachSkills.length === 0 && userLearnSkills.length === 0" class="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                <p class="text-gray-400 font-medium">You haven't added any skills yet.</p>
                                <button (click)="goToTeach()" class="mt-4 px-6 py-2 bg-enicar-blue text-white rounded-lg font-bold hover:shadow-lg hover-scale transition-all">Start Teaching</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="space-y-6">
                    <div class="bg-white rounded-2xl p-6 shadow-md">
                        <h3 class="text-xl font-bold text-gray-900 mb-4">📊 Stats Overview</h3>
                        <div class="space-y-4">
                            <div *ngIf="isOwnProfile">
                                <div class="flex justify-between mb-2">
                                    <span class="text-sm font-semibold text-gray-600">Profile Completion</span>
                                    <span class="text-sm font-bold text-enicar-blue">{{ formUser.bio ? '100%' : '85%' }}</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-3">
                                    <div class="bg-enicar-blue h-3 rounded-full" [style.width]="formUser.bio ? '100%' : '85%'"></div>
                                </div>
                            </div>
                            <div class="pt-4 border-t-2 space-y-3">
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Member Since</span>
                                    <span class="text-sm font-bold">Jan 2026</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Total Hours</span>
                                    <span class="text-sm font-bold">{{ (user?.totalHoursLearned || 0) + (user?.totalHoursTaught || 0) }} hours</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-sm text-gray-600">Response Rate</span>
                                    <span class="text-sm font-bold text-green-600">98%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl">
                        <h3 class="text-xl font-bold mb-4">🏆 Achievements</h3>
                        <div class="space-y-3">
                            <div class="bg-white/20 backdrop-blur-sm rounded-xl p-3 border border-white/30">
                                <div class="flex items-center space-x-3">
                                    <div class="text-2xl">🌟</div>
                                    <div>
                                        <div class="font-bold">First Session</div>
                                        <div class="text-xs text-purple-100">Completed first teaching session</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
    user: any = null;
    userTeachSkills: SkillDTO[] = [];
    userLearnSkills: SkillDTO[] = [];
    selectedSkill: SkillDTO | null = null;
    selectedSkillType: 'TEACH' | 'LEARN' | null = null;
    isOwnProfile = true;

    formUser = {
        firstName: '',
        lastName: '',
        bio: '',
        department: '',
        year: ''
    };

    constructor(
        private toastService: ToastService,
        private router: Router,
        private route: ActivatedRoute,
        private userService: UserService,
        private skillService: SkillService,
        private authService: AuthService
    ) { }

    ngOnInit() {
        this.route.params.subscribe(params => {
            const id = params['id'];
            if (id) {
                // If ID is provided, check if it's the current user's ID
                const currentUser = this.authService.currentUserValue;
                if (currentUser && currentUser.userId === +id) {
                    this.isOwnProfile = true;
                    this.loadOwnProfile();
                } else {
                    this.isOwnProfile = false;
                    this.loadPublicProfile(+id);
                }
            } else {
                this.isOwnProfile = true;
                this.loadOwnProfile();
            }
        });
    }

    loadOwnProfile() {
        this.userService.getCurrentUser().subscribe({
            next: (data) => this.handleUserData(data),
            error: (err) => {
                console.error('Error loading profile:', err);
                this.toastService.showToast('error', 'Error', 'Failed to load profile data.');
            }
        });
    }

    loadPublicProfile(id: number) {
        this.userService.getProfile(id).subscribe({
            next: (data) => this.handleUserData(data),
            error: (err) => {
                console.error('Error loading public profile:', err);
                this.toastService.showToast('error', 'Error', 'User not found or inaccessible.');
                this.router.navigate(['/dashboard']);
            }
        });
    }

    private handleUserData(data: UserDTO) {
        this.user = data;
        if (this.isOwnProfile) {
            const names = (data.fullName || '').split(' ');
            this.formUser = {
                firstName: names[0] || '',
                lastName: names.slice(1).join(' ') || '',
                bio: (data as any).bio || '',
                department: data.department || '',
                year: data.year || ''
            };
        }
        this.loadUserSkills(data.id);
    }

    loadUserSkills(userId: number) {
        this.skillService.getUserTeachSkills(userId).subscribe({
            next: (skills) => this.userTeachSkills = skills,
            error: (err) => console.error('Error loading teach skills', err)
        });

        this.skillService.getUserLearnSkills(userId).subscribe({
            next: (skills) => this.userLearnSkills = skills,
            error: (err) => console.error('Error loading learn skills', err)
        });
    }

    deleteSkill(skillId: number, type: 'TEACH' | 'LEARN') {
        if (!confirm('Are you sure you want to remove this skill from your profile?')) return;

        const obs = type === 'TEACH'
            ? this.skillService.deleteTeachSkill(skillId, this.user.id)
            : this.skillService.deleteLearnSkill(skillId, this.user.id);

        obs.subscribe({
            next: () => {
                this.toastService.showToast('success', 'Skill Removed', 'The skill has been successfully removed.');
                this.loadUserSkills(this.user.id);
            },
            error: (err) => {
                console.error('Error deleting skill', err);
                this.toastService.showToast('error', 'Action Failed', 'Could not remove the skill at this time.');
            }
        });
    }

    openSkillDetail(skill: SkillDTO, type: 'TEACH' | 'LEARN') {
        this.selectedSkill = skill;
        this.selectedSkillType = type;
    }

    closeSkillDetail() {
        this.selectedSkill = null;
        this.selectedSkillType = null;
    }

    getInitials(): string {
        if (!this.user?.fullName) return 'SS';
        return this.user.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase();
    }

    saveProfile() {
        const updateData = {
            fullName: `${this.formUser.firstName} ${this.formUser.lastName}`.trim(),
            bio: this.formUser.bio,
            department: this.formUser.department,
            year: this.formUser.year
        };

        this.userService.updateProfile(updateData).subscribe({
            next: (updatedUser) => {
                this.user = updatedUser;
                this.toastService.showToast('success', 'Profile Updated!', 'Your changes have been saved successfully.');
            },
            error: (err) => {
                console.error('Error saving profile:', err);
                this.toastService.showToast('error', 'Update Failed', 'An error occurred while saving your changes.');
            }
        });
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.compressImage(e.target.result, 400, 400).then(compressedBase64 => {
                    this.userService.uploadAvatar(compressedBase64).subscribe({
                        next: (updatedUser) => {
                            this.user = updatedUser;
                            // Sync with navbar
                            this.authService.updateCurrentUser({ profilePicture: updatedUser.profilePicture });
                            this.toastService.showToast('success', 'Avatar Updated!', 'Your profile picture has been updated.');
                        },
                        error: (err) => {
                            console.error('Error uploading avatar:', err);
                            this.toastService.showToast('error', 'Upload Failed', 'Failed to upload profile picture.');
                        }
                    });
                });
            };
            reader.readAsDataURL(file);
        }
    }

    private compressImage(base64Str: string, maxWidth: number, maxHeight: number): Promise<string> {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = base64Str;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.8)); // 80% quality
            };
        });
    }

    goToTeach() {
        this.router.navigate(['/teach']);
    }
}
