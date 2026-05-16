import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule,
  Users,
  Bell,
  ShieldCheck,
  ChevronDown,
  BookOpen,
  User,
  Settings,
  LogOut,
  ExternalLink,
  PieChart,
  CheckCircle,
  Moon,
  Sun,
  Activity,
  Shield
} from 'lucide-angular';
import { AuthService } from '../../services/auth/auth.service';
import { AuthenticationResponse } from '../../models/auth.models';
import { UserService } from '../../services/user.service';
import { SessionService } from '../../services/session.service';
import { DisputeService } from '../../services/dispute/dispute.service';
import { SkillService } from '../../services/skill/skill.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="min-h-screen bg-[var(--bg-primary)] flex flex-col font-sans text-[var(--text-primary)] overflow-x-hidden transition-colors duration-500">
      <!-- PREMIUM ADMIN NAVBAR -->
      <header class="h-20 bg-[var(--bg-secondary)]/90 border-b border-[var(--border-color)] backdrop-blur-xl flex items-center justify-between px-10 fixed top-0 left-0 right-0 z-50 shadow-lg shadow-black/5 transition-all duration-500">
        <div class="flex items-center gap-12">
            <!-- Brand Hub -->
            <div routerLink="/admin/university-dashboard" class="flex items-center gap-4 cursor-pointer group shrink-0">
                <div class="bg-white p-1.5 rounded-[1.25rem] shadow-sm border border-[var(--border-color)] group-hover:rotate-6 transition-all duration-500 relative">
                    <img src="assets/logo-enicar.png" class="w-10 h-10 object-contain" alt="Logo">
                </div>
                <div class="leading-tight">
                    <strong class="text-enicar-blue dark:text-blue-400 text-lg font-black block tracking-tighter uppercase whitespace-nowrap">SkillSwap <span class="text-rose-600">Admin</span></strong>
                    <span class="text-[var(--text-secondary)] text-[9px] font-black uppercase tracking-[0.3em] block opacity-60">{{ isPlatformOwner ? 'Global' : 'University' }} Control</span>
                </div>
            </div>

            <!-- Nav Links Hub -->
            <nav class="hidden lg:flex items-center gap-1 bg-[var(--bg-primary)]/50 p-1 rounded-2xl border border-[var(--border-color)]">
                <a [routerLink]="isPlatformOwner ? '/admin/platform-dashboard' : '/admin/university-dashboard'" 
                   routerLinkActive="bg-[var(--bg-secondary)] text-enicar-blue dark:text-blue-400 shadow-md border-[var(--border-color)]" [routerLinkActiveOptions]="{exact: true}"
                   class="flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-[var(--text-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 transition-all text-[12px] font-black uppercase tracking-widest group border border-transparent">
                    <lucide-icon [img]="PieChart" class="w-4 h-4 opacity-70 group-hover:scale-110 transition-transform"></lucide-icon>
                    <span>Dashboard</span>
                </a>

                <!-- Management Tools Dropdown -->
                <div class="relative group">
                    <button class="flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-[var(--text-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 transition-all text-[12px] font-black uppercase tracking-widest group">
                        <lucide-icon [img]="Settings" class="w-4 h-4 opacity-70 group-hover:rotate-90 transition-transform duration-500"></lucide-icon>
                        <span>MANAGE</span>
                        <lucide-icon [img]="ChevronDown" class="w-3.5 h-3.5 opacity-40 group-hover:rotate-180 transition-transform duration-300"></lucide-icon>
                    </button>
                    
                    <!-- Dropdown -->
                    <div class="absolute top-[calc(100%+8px)] left-0 w-80 bg-[var(--bg-secondary)] rounded-[2rem] shadow-2xl border border-[var(--border-color)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 p-3 z-50 overflow-hidden">
                        <div class="p-4">
                            <h4 class="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-[0.3em] mb-4 ml-2 opacity-50">Administration</h4>
                            <div class="grid gap-1">
                                <ng-container *ngIf="!isPlatformOwner">
                                    <a routerLink="/admin/university-dashboard" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 transition-all font-black text-[12px] group/item">
                                        <div class="w-10 h-10 flex items-center justify-center bg-blue-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                            <lucide-icon [img]="CheckCircle" class="w-5 h-5 text-blue-600 dark:text-blue-400"></lucide-icon>
                                        </div>
                                        Approvals
                                    </a>
                                    <a routerLink="/admin/students" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 transition-all font-black text-[12px] group/item">
                                        <div class="w-10 h-10 flex items-center justify-center bg-blue-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                            <lucide-icon [img]="Users" class="w-5 h-5 text-blue-600 dark:text-blue-400"></lucide-icon>
                                        </div>
                                        Students
                                    </a>
                                </ng-container>
                                <a routerLink="/admin/moderations" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-rose-500/10 text-[var(--text-secondary)] hover:text-rose-600 transition-all font-black text-[12px] group/item">
                                    <div class="w-10 h-10 flex items-center justify-center bg-rose-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                        <lucide-icon [img]="ShieldCheck" class="w-5 h-5 text-rose-600"></lucide-icon>
                                    </div>
                                    Moderation
                                </a>
                                <a routerLink="/admin/skill-moderation" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-emerald-500/10 text-[var(--text-secondary)] hover:text-emerald-600 transition-all font-black text-[12px] group/item">
                                    <div class="w-10 h-10 flex items-center justify-center bg-emerald-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                        <lucide-icon [img]="BookOpen" class="w-5 h-5 text-emerald-600"></lucide-icon>
                                    </div>
                                    Skill Requests
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <a routerLink="/dashboard" 
                   class="flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-[var(--text-secondary)] hover:text-enicar-blue dark:hover:text-blue-400 transition-all text-[12px] font-black uppercase tracking-widest group">
                    <lucide-icon [img]="ExternalLink" class="w-4 h-4 opacity-70 group-hover:rotate-12 transition-transform"></lucide-icon>
                    <span>Preview Platform</span>
                </a>
            </nav>
        </div>
        
        <!-- Right Control Hub -->
        <div class="flex items-center gap-4">
          <!-- Notification Bell -->
          <div class="relative">
            <button (click)="toggleNotifications()" 
              class="w-12 h-12 flex items-center justify-center bg-[var(--bg-primary)]/50 border border-[var(--border-color)] text-[var(--text-secondary)] rounded-2xl relative hover:text-enicar-blue transition-all shadow-sm group">
              <lucide-icon [img]="Bell" class="w-5 h-5 group-hover:scale-110 transition-transform"></lucide-icon>
              <span *ngIf="totalNotifications > 0" class="absolute -top-1 -right-1 w-6 h-6 bg-rose-600 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-[var(--bg-secondary)] shadow-lg animate-bounce">
                {{ totalNotifications }}
              </span>
            </button>

            <!-- Dropdown -->
            <div *ngIf="showNotifications" class="absolute right-0 mt-5 w-96 bg-[var(--bg-secondary)] rounded-[2.5rem] shadow-2xl border border-[var(--border-color)] overflow-hidden z-50 animate-in fade-in slide-in-from-top-4 duration-500">
              <div class="p-7 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/30 flex items-center justify-between">
                <h3 class="font-black text-[var(--text-primary)] uppercase tracking-widest text-xs">Admin Alerts</h3>
                <span class="text-[9px] bg-rose-600 px-3 py-1.5 rounded-full font-black text-white uppercase tracking-widest shadow-lg shadow-rose-500/20">{{ totalNotifications }} New</span>
              </div>
              <div class="max-h-[400px] overflow-y-auto px-4 py-3 custom-scrollbar">
                <a routerLink="/admin/students" (click)="showNotifications = false" class="block p-5 hover:bg-[var(--bg-primary)] transition-all rounded-[1.75rem] mt-2 group border border-transparent hover:border-[var(--border-color)]">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <lucide-icon [img]="Users" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-[var(--text-primary)] tracking-tight">Student Registrations</div>
                      <div class="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-widest mt-1 opacity-60">{{ pendingRegistrations }} waiting for approval</div>
                    </div>
                  </div>
                </a>

                <a routerLink="/admin/moderations" (click)="showNotifications = false" class="block p-5 hover:bg-[var(--bg-primary)] transition-all rounded-[1.75rem] mt-2 group border border-transparent hover:border-[var(--border-color)]">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-600 shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <lucide-icon [img]="ShieldCheck" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-[var(--text-primary)] tracking-tight">Session Moderations</div>
                      <div class="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-widest mt-1 opacity-60">{{ pendingModerations }} flagged items</div>
                    </div>
                  </div>
                </a>

                <a routerLink="/admin/skill-moderation" (click)="showNotifications = false" class="block p-5 hover:bg-[var(--bg-primary)] transition-all rounded-[1.75rem] mt-2 group border border-transparent hover:border-[var(--border-color)]">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-600 shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <lucide-icon [img]="BookOpen" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-[var(--text-primary)] tracking-tight">Skill Validations</div>
                      <div class="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-widest mt-1 opacity-60">{{ pendingSkills }} new skills</div>
                    </div>
                  </div>
                </a>
              </div>
              <div class="p-5 bg-[var(--bg-primary)]/50 text-center border-t border-[var(--border-color)]">
                <button class="text-[10px] font-black text-enicar-blue dark:text-blue-400 hover:opacity-70 transition-opacity uppercase tracking-widest">Mark all as seen</button>
              </div>
            </div>
          </div>

          <!-- Theme Toggle -->
          <button (click)="themeService.toggleTheme()"
              class="w-12 h-12 flex items-center justify-center p-3 rounded-2xl border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-amber-500 bg-[var(--bg-primary)]/50 hover:bg-[var(--bg-secondary)] transition-all shadow-sm group/theme">
              <lucide-icon *ngIf="!themeService.isDarkMode()" [img]="Moon" class="w-5 h-5 group-hover/theme:-rotate-12 transition-transform"></lucide-icon>
              <lucide-icon *ngIf="themeService.isDarkMode()" [img]="Sun" class="w-5 h-5 group-hover/theme:rotate-90 transition-transform text-amber-400"></lucide-icon>
          </button>

          <!-- Profile -->
          <div class="relative group">
              <button class="flex items-center gap-4 bg-[var(--bg-secondary)] hover:bg-[var(--bg-primary)] p-1.5 pr-6 rounded-[1.5rem] border border-[var(--border-color)] transition-all duration-300 shadow-sm group-hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
                <div class="w-11 h-11 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-xs font-black shadow-lg shrink-0 border-2 border-[var(--bg-secondary)]">
                    {{ userInitials }}
                </div>
                <div class="text-left hidden xl:block">
                  <div class="flex items-center gap-2">
                    <strong class="text-[var(--text-primary)] text-sm font-black tracking-tight leading-none mb-1 group-hover:text-enicar-blue transition-colors">{{ userName }}</strong>
                  </div>
                  <div class="text-[var(--text-secondary)] text-[9px] font-black uppercase tracking-widest flex items-center gap-2 opacity-60">
                     <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-glow"></span>
                     <span>{{ userSub }}</span>
                  </div>
                </div>
                <lucide-icon [img]="ChevronDown" class="w-4 h-4 text-[var(--text-secondary)] opacity-40 group-hover:rotate-180 transition-transform duration-300"></lucide-icon>
              </button>

              <!-- Dropdown -->
              <div class="absolute top-[calc(100%+8px)] right-0 w-64 bg-[var(--bg-secondary)] rounded-[2.25rem] shadow-2xl border border-[var(--border-color)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform translate-y-3 group-hover:translate-y-0 p-3 z-50 overflow-hidden">
                  <div class="p-3">
                      <a routerLink="/profile" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-all font-black text-xs group/item">
                          <div class="p-2.5 bg-[var(--bg-primary)] rounded-xl group-hover/item:bg-enicar-blue group-hover/item:text-white transition-all">
                              <lucide-icon [img]="User" class="w-4 h-4"></lucide-icon>
                          </div>
                          <span class="uppercase tracking-widest">My Profile</span>
                      </a>
                      <div class="h-px bg-[var(--border-color)] my-2 mx-4 opacity-50"></div>
                      <button (click)="logout()" class="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-rose-500/10 text-rose-500 transition-all font-black text-xs group/item">
                          <div class="p-2.5 bg-rose-500/10 rounded-xl group-hover/item:bg-rose-500 group-hover/item:text-white transition-all">
                              <lucide-icon [img]="LogOut" class="w-4 h-4"></lucide-icon>
                          </div>
                          <span class="uppercase tracking-widest">Sign Out</span>
                      </button>
                  </div>
              </div>
          </div>
        </div>
      </header>

      <!-- PANORAMIC CONTENT AREA -->
      <main class="flex-grow flex flex-col w-full max-w-[1700px] mx-auto pt-[110px] p-8 lg:p-14 lg:pt-[115px] animate-fade-in relative z-10 transition-all duration-700">
          <router-outlet></router-outlet>
      </main>

      <!-- Ambient Cinematic Lighting (Themed) -->
      <div class="fixed top-0 right-0 w-[60vw] h-[60vh] bg-blue-600/[0.02] dark:bg-blue-400/[0.05] blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 -z-0 pointer-events-none transition-all duration-1000"></div>
      <div class="fixed bottom-0 left-0 w-[50vw] h-[50vh] bg-rose-600/[0.02] dark:bg-rose-400/[0.05] blur-[130px] rounded-full translate-y-1/2 -translate-x-1/2 -z-0 pointer-events-none transition-all duration-1000"></div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .custom-scrollbar::-webkit-scrollbar { width: 5px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 10px; }
    
    .shadow-glow { box-shadow: 0 0 10px rgba(16, 185, 129, 0.4); }
  `]
})
export class AdminLayoutComponent {
  readonly PieChart = PieChart;
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;
  readonly CheckCircle = CheckCircle;
  readonly Users = Users;
  readonly ShieldCheck = ShieldCheck;
  readonly BookOpen = BookOpen;
  readonly ExternalLink = ExternalLink;
  readonly Bell = Bell;
  readonly User = User;
  readonly LogOut = LogOut;
  readonly Moon = Moon;
  readonly Sun = Sun;
  readonly Activity = Activity;
  readonly Shield = Shield;

  isPlatformOwner = false;
  userName = 'Admin';
  userSub = 'Department';
  userInitials = 'AD';

  showNotifications = false;
  pendingRegistrations = 0;
  pendingModerations = 0;
  pendingSkills = 0;
  pendingDisputes = 0;
  totalNotifications = 0;
  currentUser: AuthenticationResponse | null = null;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private sessionService: SessionService,
    private disputeService: DisputeService,
    private skillService: SkillService,
    public themeService: ThemeService
  ) {
    this.authService.currentUserSubject.subscribe(user => {
      this.currentUser = user;
      this.updateUserInfo(user);
    });

    this.updateUserInfo(this.authService.currentUserValue);
    this.refreshNotifications();
    setInterval(() => this.refreshNotifications(), 60000);
  }

  private updateUserInfo(user: AuthenticationResponse | null) {
    if (user) {
      this.isPlatformOwner = user.role === 'PLATFORM_OWNER';
      this.userName = user.fullName || 'Admin';
      this.userSub = this.isPlatformOwner ? 'Platform Oversight' : (user.universityShortName || 'University Control');
      this.userInitials = this.userName.substring(0, 2).toUpperCase();
    }
  }

  refreshNotifications() {
    this.userService.getPendingUsers().subscribe(users => {
      this.pendingRegistrations = users.length;
      this.updateTotal();
    });
    this.sessionService.getModerationQueue().subscribe(queue => {
      this.pendingModerations = queue.length;
      this.updateTotal();
    });
    this.disputeService.getPendingDisputesCount().subscribe(count => {
      this.pendingDisputes = count;
      this.updateTotal();
    });
    this.skillService.getPendingSkills().subscribe(skills => {
      this.pendingSkills = skills.length;
      this.updateTotal();
    });
  }

  updateTotal() {
    this.totalNotifications = this.pendingRegistrations + this.pendingModerations + this.pendingDisputes + this.pendingSkills;
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
  }

  logout() {
    this.authService.logout();
  }
}
