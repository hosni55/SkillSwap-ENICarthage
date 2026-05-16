import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { UserService, UserDTO } from '../../services/user.service';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';
import { AuthService } from '../../services/auth/auth.service';
import { SessionService, SessionRequest } from '../../services/session.service';
import { LucideAngularModule, Clock, Calendar, Check, AlertCircle, ChevronRight, Eye, MessageCircle, BadgeCheck, Briefcase, Sparkles, Star, User, BookOpen, CreditCard, GraduationCap, FileText, Save, Trophy, Coins, Zap, Rocket, Timer, X } from 'lucide-angular';


@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
    <div class="min-h-screen bg-[var(--bg-primary)] pt-20 transition-colors duration-300">
        <div class="max-w-5xl mx-auto px-6 py-12">
            <!-- LUXE COMPACT HERO SECTION -->
            <div class="relative bg-slate-900 rounded-[3rem] p-10 mb-12 shadow-2xl text-white overflow-hidden border border-white/5 animate-fade-in">
                <!-- Subtler Mesh Gradients -->
                <div class="absolute top-0 right-0 w-[40rem] h-[40rem] bg-enicar-blue/15 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                
                <div class="relative z-10 flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-10">
                    
                    <!-- Compact Avatar -->
                    <div class="relative z-20">
                        <div (click)="isOwnProfile && fileInput.click()" [class.cursor-pointer]="isOwnProfile" 
                            class="group relative w-40 h-40 bg-slate-800 rounded-[2.5rem] flex items-center justify-center text-white font-black text-5xl shadow-2xl overflow-hidden border-4 border-white/20 transition-transform hover:scale-105">
                            <ng-container *ngIf="user?.profilePicture; else noPic">
                                <img [src]="user.profilePicture" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Profile">
                            </ng-container>
                            <ng-template #noPic>
                                <div class="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                                    <span>{{ getInitials() }}</span>
                                </div>
                            </ng-template>
                            <div *ngIf="isOwnProfile" class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/60 backdrop-blur-sm text-[8px] font-black uppercase tracking-widest">
                                Edit
                            </div>
                        </div>
                        <input #fileInput type="file" class="hidden" (change)="onFileSelected($event)" accept="image/*">
                        
                        <div class="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-xl border-4 border-slate-900 shadow-lg">
                            <lucide-icon [name]="BadgeCheck" class="w-4 h-4"></lucide-icon>
                        </div>
                    </div>

                    <div class="flex-1 space-y-6">
                        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div class="text-center md:text-left space-y-2">
                                <h1 class="text-4xl font-black tracking-tight leading-tight uppercase tracking-loose-words">{{ user?.fullName || 'User Profile' }}</h1>
                                <div class="flex flex-wrap justify-center md:justify-start items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-400">
                                    <span class="text-blue-400">{{ user?.department || 'Department' }}</span>
                                    <span class="opacity-20">/</span>
                                    <span>{{ user?.year || 'Level' }}</span>
                                    <span class="opacity-20">/</span>
                                    <span class="lowercase text-slate-500">{{ user?.email }}</span>
                                </div>
                            </div>
                            
                            <div *ngIf="!isOwnProfile" class="flex justify-center md:justify-start">
                                <button (click)="openChat()" 
                                    class="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-500 hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-3">
                                    <lucide-icon [name]="MessageCircle" class="w-4 h-4"></lucide-icon>
                                    Initiate Chat
                                </button>
                            </div>
                        </div>

                        <!-- Streamlined Stats -->
                        <div class="flex flex-wrap justify-center md:justify-start items-center gap-8 pt-6 border-t border-white/5">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg border border-white/10">
                                    <lucide-icon [img]="Star" class="w-5 h-5 text-amber-500"></lucide-icon>
                                </div>
                                <div>
                                    <div class="text-[9px] font-black text-slate-500 uppercase tracking-widest">Rating</div>
                                    <div class="font-black text-lg text-white">{{ user?.averageRating || 0 | number:'1.1-1' }}</div>
                                </div>
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg border border-white/10">
                                    <lucide-icon [img]="CreditCard" class="w-5 h-5 text-emerald-500"></lucide-icon>
                                </div>
                                <div>
                                    <div class="text-[9px] font-black text-slate-500 uppercase tracking-widest">Credits</div>
                                    <div class="font-black text-lg text-white">{{ user?.credits || 0 }}</div>
                                </div>
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-lg border border-white/10">
                                    <lucide-icon [img]="BookOpen" class="w-5 h-5 text-blue-500"></lucide-icon>
                                </div>
                                <div>
                                    <div class="text-[9px] font-black text-slate-500 uppercase tracking-widest">Sessions</div>
                                    <div class="font-black text-lg text-white">{{ user?.totalSessions || 0 }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-8">
                    <!-- Bio Section (Public/Private) -->
                    <div class="bg-[var(--bg-secondary)] rounded-2xl p-8 shadow-md border border-[var(--border-color)]" *ngIf="!isOwnProfile">
                        <h2 class="text-2xl font-bold text-[var(--text-primary)] mb-4 uppercase tracking-tight">📝 Bio</h2>
                        <p class="text-[var(--text-secondary)] leading-relaxed italic whitespace-pre-wrap">
                            {{ user?.bio || "This user hasn't provided a bio yet." }}
                        </p>
                    </div>

                    <div class="bg-[var(--bg-secondary)] rounded-2xl p-8 shadow-md border border-[var(--border-color)]" *ngIf="isOwnProfile">
                        <h2 class="text-2xl font-bold text-[var(--text-primary)] mb-8 uppercase tracking-tight">✏️ Edit Profile</h2>
                        <form class="space-y-6" (ngSubmit)="saveProfile()">
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-2 px-1">First Name</label>
                                    <input type="text" [(ngModel)]="formUser.firstName" name="firstName" class="w-full px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-[var(--text-primary)]">
                                </div>
                                <div>
                                    <label class="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-2 px-1">Last Name</label>
                                    <input type="text" [(ngModel)]="formUser.lastName" name="lastName" class="w-full px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-[var(--text-primary)]">
                                </div>
                            </div>
                            <div>
                                <label class="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-2 px-1">Bio</label>
                                <textarea rows="4" [(ngModel)]="formUser.bio" name="bio" class="w-full px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-medium text-[var(--text-primary)]" placeholder="Tell us about your skills and experience..."></textarea>
                            </div>
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-2 px-1">Department</label>
                                    <select [(ngModel)]="formUser.department" name="department" class="w-full px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-[var(--text-primary)]">
                                        <option>Computer Engineering</option>
                                        <option>Mechatronics</option>
                                        <option>GSIL</option>
                                        <option>Infotronics</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-2 px-1">Year</label>
                                    <select [(ngModel)]="formUser.year" name="year" class="w-full px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-[var(--text-primary)]">
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" class="w-full py-4 gradient-enicar text-white font-bold rounded-xl hover:shadow-lg transition flex items-center justify-center gap-2">
                                <lucide-icon [img]="Save" class="w-4 h-4"></lucide-icon>
                                Save Changes
                            </button>
                        </form>
                    </div>

                    <div class="bg-white rounded-2xl p-6 shadow-md">
                        <div class="flex items-center justify-between mb-8">
                            <h2 class="text-2xl font-bold text-[var(--text-primary)]">🎓 {{ isOwnProfile ? 'My Skills' : 'Expertise' }}</h2>
                            <button *ngIf="isOwnProfile" (click)="goToTeach()" class="text-enicar-blue font-black text-sm hover:underline tracking-tight">ADD NEW +</button>
                        </div>
                        <div class="space-y-6">
                            <!-- Teaching -->
                            <div *ngIf="userTeachSkills.length > 0">
                                <h3 class="text-xs font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center tracking-loose-words">
                                    <lucide-icon [img]="Rocket" class="w-4 h-4 mr-2"></lucide-icon> Teaching
                                </h3>
                                <div class="grid grid-cols-1 gap-4">
                                    <div *ngFor="let s of userTeachSkills" class="group bg-[var(--bg-primary)] rounded-2xl border-2 border-[var(--border-color)] hover:border-enicar-blue hover:shadow-xl transition-all duration-300 overflow-hidden">
                                        <div class="p-6 flex items-center justify-between">
                                            <div class="flex items-center space-x-4">
                                                <div class="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-enicar-blue group-hover:text-white transition-colors duration-300">
                                                    <span class="text-xl font-black">{{ s.name.substring(0,1).toUpperCase() }}</span>
                                                </div>
                                                <div>
                                                    <h4 class="text-lg font-black text-[var(--text-primary)] group-hover:text-enicar-blue dark:group-hover:text-blue-400 transition-colors">{{ s.name }}</h4>
                                                    <div class="flex items-center space-x-2">
                                                        <span class="text-[10px] font-black uppercase tracking-wider text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">{{ s.category }}</span>
                                                        <span *ngIf="isOwnProfile" class="text-[10px] font-black uppercase text-[var(--text-secondary)]">{{ s.moderationStatus || 'PENDING' }}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="flex items-center space-x-6">
                                                <div class="text-right hidden sm:block">
                                                    <div class="text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest">Rate</div>
                                                    <div class="text-lg font-black text-[var(--text-primary)]">{{ s.hourlyRateCredits || 10 }} <span class="text-[10px] text-[var(--text-secondary)]">PTS/HR</span></div>
                                                </div>
                                                
                                                <div class="flex items-center space-x-2">
                                                    <button (click)="openSkillDetail(s, 'TEACH')" class="p-3 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 rounded-xl transition-all" title="View Details">
                                                        <lucide-icon [name]="ChevronRight" class="w-5 h-5"></lucide-icon>
                                                    </button>
                                                    
                                                    <button *ngIf="!isOwnProfile" (click)="openBooking(s)" 
                                                        class="px-6 py-3 bg-[var(--bg-secondary)] group-hover:bg-emerald-500 text-[var(--text-primary)] group-hover:text-white rounded-xl font-black text-[11px] uppercase tracking-widest transition-all duration-300 shadow-lg active:scale-95 flex items-center space-x-2 border border-[var(--border-color)]">
                                                        <span>Book Session</span>
                                                        <lucide-icon [name]="ChevronRight" class="w-3 h-3"></lucide-icon>
                                                    </button>

                                                    <button *ngIf="isOwnProfile" (click)="deleteSkill(s.id, 'TEACH')" class="p-3 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 rounded-xl transition-all" title="Delete Skill">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                             <!-- Learning (Only show to owner?) or show interests to public -->
                             <div *ngIf="userLearnSkills.length > 0">
                                 <h3 class="text-xs font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-4 mt-8 flex items-center tracking-loose-words">
                                     <lucide-icon [img]="Zap" class="w-4 h-4 mr-2"></lucide-icon> Learning Interests
                                 </h3>
                                 <div class="grid grid-cols-1 gap-4">
                                     <div *ngFor="let s of userLearnSkills" class="group bg-[var(--bg-primary)] rounded-2xl border-2 border-[var(--border-color)] hover:border-purple-500 hover:shadow-xl transition-all duration-300 overflow-hidden">
                                        <div class="p-6 flex items-center justify-between">
                                            <div class="flex items-center space-x-4">
                                                <div class="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                                                    <span class="text-xl font-black">{{ s.name.substring(0,1).toUpperCase() }}</span>
                                                </div>
                                                <div>
                                                    <h4 class="text-lg font-black text-[var(--text-primary)] group-hover:text-purple-600 transition-colors">{{ s.name }}</h4>
                                                    <span class="text-[10px] font-black uppercase tracking-wider text-purple-500 bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded-md">{{ s.category }}</span>
                                                </div>
                                            </div>

                                            <div class="flex items-center space-x-2">
                                                <button (click)="openSkillDetail(s, 'LEARN')" class="p-3 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-purple-600 rounded-xl transition-all" title="View Details">
                                                    <lucide-icon [name]="ChevronRight" class="w-5 h-5"></lucide-icon>
                                                </button>
                                                <button *ngIf="isOwnProfile" (click)="deleteSkill(s.id, 'LEARN')" class="p-3 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 rounded-xl transition-all" title="Remove Interest">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                                </button>
                                            </div>
                                        </div>
                                     </div>
                                 </div>
                             </div>

                            <!-- Skill Detail Modal -->
                            <div *ngIf="selectedSkill" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" (click)="closeSkillDetail()">
                            <div class="bg-[var(--bg-secondary)] rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border border-[var(--border-color)] transition-colors" (click)="$event.stopPropagation()">
                                <div class="flex items-start justify-between mb-8">
                                    <div>
                                        <h3 class="text-2xl font-black text-[var(--text-primary)] tracking-tight">{{ selectedSkill.name }}</h3>
                                        <span *ngIf="isOwnProfile" class="text-[10px] font-black uppercase px-3 py-1 rounded-lg mt-3 inline-block"
                                            [class]="selectedSkill.moderationStatus === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'">
                                            {{ selectedSkill.moderationStatus || 'PENDING' }}
                                        </span>
                                    </div>
                                    <button (click)="closeSkillDetail()" class="p-2.5 bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl transition-all text-[var(--text-secondary)]">
                                        <lucide-icon [img]="X" class="w-5 h-5"></lucide-icon>
                                    </button>
                                </div>
                                <div class="space-y-4">
                                    <div class="flex items-center justify-between p-4 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                                        <span class="text-xs text-[var(--text-secondary)] font-black uppercase tracking-widest">Category</span>
                                        <span class="text-xs font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg border border-blue-100/50 uppercase">{{ selectedSkill.category }}</span>
                                    </div>
                                    <div class="flex items-center justify-between p-4 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                                        <span class="text-xs text-[var(--text-secondary)] font-black uppercase tracking-widest">Rate</span>
                                        <span class="text-lg font-black text-[var(--text-primary)]">{{ selectedSkill.hourlyRateCredits || 10 }} Credits/hr</span>
                                    </div>
                                    <div *ngIf="selectedSkill.proficiencyLevel" class="flex items-center justify-between p-4 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                                        <span class="text-xs text-[var(--text-secondary)] font-black uppercase tracking-widest">Level</span>
                                        <span class="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight">{{ selectedSkill.proficiencyLevel }}</span>
                                    </div>
                                    <div *ngIf="selectedSkill.description" class="p-4 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                                        <span class="text-xs text-[var(--text-secondary)] font-black uppercase tracking-widest block mb-2">Description</span>
                                        <p class="text-[13px] text-[var(--text-secondary)] font-medium leading-relaxed italic">{{ selectedSkill.description }}</p>
                                    </div>
                                    </div>
                            <div class="mt-6 flex gap-3">
                                <button (click)="closeSkillDetail()" class="flex-1 py-3 border-2 border-[var(--border-color)] rounded-xl font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] transition-colors">Close</button>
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
                    <div class="bg-[var(--bg-secondary)] rounded-2xl p-8 shadow-md border border-[var(--border-color)] transition-colors">
                        <h3 class="text-xl font-bold text-[var(--text-primary)] mb-6 uppercase tracking-tight">📊 Stats Overview</h3>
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
                                    <lucide-icon [img]="Trophy" class="w-6 h-6 text-yellow-400"></lucide-icon>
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

    <!-- Booking Modal (Premium Design) -->
    <div *ngIf="showBookingModal" class="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" (click)="closeBooking()"></div>
        
        <div class="relative bg-[var(--bg-secondary)] rounded-[2.5rem] w-full max-w-xl p-10 shadow-2xl overflow-hidden border border-[var(--border-color)] animate-in zoom-in-95 duration-200">
            <!-- Decorative Accent -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-enicar-blue/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

            <div class="relative z-10">
                <div class="flex items-center justify-between mb-8">
                    <div>
                        <h3 class="text-3xl font-black text-[var(--text-primary)] tracking-tight">Book Session</h3>
                        <p class="text-[var(--text-secondary)] font-medium text-sm mt-1">Mentor: {{ user?.fullName }}</p>
                    </div>
                    <div class="w-14 h-14 bg-[var(--bg-primary)] rounded-2xl flex items-center justify-center text-2xl animate-pulse">
                        <lucide-icon [img]="Calendar" class="w-7 h-7 text-enicar-blue"></lucide-icon>
                    </div>
                </div>

                <div class="space-y-6">
                    <!-- Skill Info -->
                    <div class="p-4 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)] flex items-center justify-between">
                        <div>
                            <div class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-0.5">Focusing on</div>
                            <div class="text-lg font-black text-[var(--text-primary)]">{{ bookingSkill?.name }}</div>
                        </div>
                        <div class="text-right">
                            <div class="text-lg font-black text-enicar-blue dark:text-blue-400">{{ bookingSkill?.hourlyRateCredits }} CR</div>
                            <div class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest">per hour</div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Date/Time Picker -->
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-black text-[var(--text-secondary)] uppercase tracking-widest px-1">Planned Date & Time</label>
                            <div class="relative group">
                                <lucide-icon [name]="Calendar" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] group-focus-within:text-enicar-blue transition-colors"></lucide-icon>
                                <input type="datetime-local" [(ngModel)]="bookingRequest.scheduledTime"
                                    class="w-full pl-12 pr-4 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-bold text-[var(--text-primary)]">
                            </div>
                        </div>

                        <!-- Duration Selector -->
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-black text-[var(--text-secondary)] uppercase tracking-widest px-1">Duration</label>
                            <div class="relative group">
                                <lucide-icon [name]="Clock" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] group-focus-within:text-emerald-500 transition-colors"></lucide-icon>
                                <select [(ngModel)]="bookingRequest.durationMinutes"
                                    class="w-full pl-12 pr-4 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-[var(--text-primary)] bg-none appearance-none">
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
                         <label class="text-[11px] font-black text-[var(--text-secondary)] uppercase tracking-widest px-1">Special Instruction / Note</label>
                         <textarea [(ngModel)]="bookingRequest.note" rows="3"
                            placeholder="Tell {{ user?.fullName }} what you'd like to focus on..."
                            class="w-full px-6 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none transition-all font-medium text-[var(--text-primary)] resize-none"></textarea>
                    </div>

                    <!-- Summary & Cost -->
                    <div class="pt-6 border-t border-[var(--border-color)] flex items-center justify-between">
                        <div>
                            <div class="text-[11px] font-black text-[var(--text-secondary)] uppercase tracking-widest">Total cost estimate</div>
                            <div class="text-2xl font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                💰 {{ getCalculatedCost() }} <span class="text-xs text-[var(--text-secondary)] font-bold uppercase">credits</span>
                            </div>
                        </div>
                        <div class="flex gap-3">
                            <button (click)="closeBooking()" 
                                class="px-6 py-4 text-[var(--text-secondary)] font-black text-xs uppercase tracking-widest hover:text-[var(--text-primary)] transition-colors">
                                Cancel
                            </button>
                            <button (click)="confirmBooking()" [disabled]="isSubmitting"
                                class="px-8 py-4 bg-slate-900 dark:bg-enicar-blue text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-enicar-blue dark:hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2 disabled:opacity-50 disabled:translate-y-0 active:translate-y-0.5">
                                <lucide-icon *ngIf="!isSubmitting" [name]="Check" class="w-4 h-4"></lucide-icon>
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
export class ProfileComponent implements OnInit {
    readonly Star = Star;
    readonly BookOpen = BookOpen;
    readonly CreditCard = CreditCard;
    readonly GraduationCap = GraduationCap;
    readonly FileText = FileText;
    readonly Save = Save;
    readonly Trophy = Trophy;
    readonly Coins = Coins;
    readonly Zap = Zap;
    readonly Rocket = Rocket;
    readonly Timer = Timer;
    readonly BadgeCheck = BadgeCheck;
    readonly MessageCircle = MessageCircle;
    readonly ChevronRight = ChevronRight;
    readonly Calendar = Calendar;
    readonly Clock = Clock;
    readonly Check = Check;
    readonly X = X;

    user: any = null;
    userTeachSkills: SkillDTO[] = [];
    userLearnSkills: SkillDTO[] = [];
    selectedSkill: SkillDTO | null = null;
    selectedSkillType: 'TEACH' | 'LEARN' | null = null;
    isOwnProfile = true;

    // Booking State
    showBookingModal = false;
    bookingSkill: SkillDTO | null = null;
    isSubmitting = false;
    bookingRequest: SessionRequest = {
        teacherId: 0,
        skillId: 0,
        scheduledTime: '',
        durationMinutes: 60,
        mode: 'ONLINE',
        note: ''
    };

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
        private authService: AuthService,
        private sessionService: SessionService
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

    // Booking Logic
    openBooking(skill: SkillDTO) {
        this.bookingSkill = skill;
        this.bookingRequest = {
            teacherId: this.user.id,
            skillId: skill.id,
            scheduledTime: this.getDefaultDateTime(),
            durationMinutes: 60,
            mode: 'ONLINE',
            note: ''
        };
        this.showBookingModal = true;
    }

    closeBooking() {
        this.showBookingModal = false;
        this.bookingSkill = null;
    }

    getDefaultDateTime(): string {
        const now = new Date();
        now.setHours(now.getHours() + 24); // Tomorrow
        now.setMinutes(0);
        return now.toISOString().substring(0, 16);
    }

    getCalculatedCost(): number {
        if (!this.bookingSkill) return 0;
        const rate = this.bookingSkill.hourlyRateCredits || 10;
        return Math.ceil((rate * this.bookingRequest.durationMinutes) / 60);
    }

    confirmBooking() {
        if (!this.bookingRequest.scheduledTime) {
            this.toastService.showToast('warning', 'Missing Info', 'Please select a date and time.');
            return;
        }

        this.isSubmitting = true;
        this.sessionService.createSession(this.bookingRequest).subscribe({
            next: () => {
                this.isSubmitting = false;
                this.closeBooking();
                this.toastService.showToast('success', 'Request Sent!', 'Your session request has been sent to ' + (this.user?.fullName || 'the mentor') + '.');
            },
            error: (err) => {
                this.isSubmitting = false;
                console.error('Booking failed', err);
                const errorMessage = err.error?.message || err.error || err.message || 'An unknown error occurred';
                this.toastService.showToast('error', 'Booking Failed', errorMessage);
            }
        });
    }

    openChat() {
        if (!this.user) return;
        this.router.navigate(['/chat'], { queryParams: { userId: this.user.id } });
    }
}
