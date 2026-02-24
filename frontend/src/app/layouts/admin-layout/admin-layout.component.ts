import { Component } from '@angular/core';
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
  CheckCircle
} from 'lucide-angular';
import { AuthService } from '../../services/auth/auth.service';
import { AuthenticationResponse } from '../../models/auth.models';
import { UserService } from '../../services/user.service';
import { SessionService } from '../../services/session.service';
import { DisputeService } from '../../services/dispute/dispute.service';
import { SkillService } from '../../services/skill/skill.service';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../../components/language-switcher/language-switcher.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, RouterLinkActive, LucideAngularModule, TranslateModule, LanguageSwitcherComponent],
  template: `
    <div class="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900 overflow-x-hidden">
      <!-- PREMIUM ADMIN NAVBAR -->
      <header class="h-[90px] bg-white border-b border-slate-100 flex items-center justify-between px-10 fixed top-0 left-0 right-0 z-50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
        <div class="flex items-center gap-10">
            <!-- Brand Hub -->
            <div routerLink="/admin/university-dashboard" class="flex items-center gap-4 cursor-pointer group shrink-0">
                <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-50 group-hover:rotate-6 transition-all duration-500">
                    <img src="assets/logo-enicar.png" class="w-9 h-9 object-contain" alt="Logo">
                </div>
                <div class="leading-tight">
                    <strong class="text-enicar-blue text-lg font-black block tracking-tighter uppercase whitespace-nowrap">SkillSwap <span class="text-enicar-red">Admin</span></strong>
                    <span class="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] block">{{ isPlatformOwner ? 'Global' : 'University' }} Control</span>
                </div>
            </div>

            <!-- Nav Links Hub -->
            <nav class="hidden lg:flex items-center gap-1 px-4 border-l border-slate-100 ml-2">
                <a [routerLink]="isPlatformOwner ? '/admin/platform-dashboard' : '/admin/university-dashboard'" 
                   routerLinkActive="bg-blue-50/80 text-enicar-blue shadow-sm border border-blue-100/50" [routerLinkActiveOptions]="{exact: true}"
                   class="flex items-center gap-2.5 px-6 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all text-[13px] font-black uppercase tracking-widest group">
                    <lucide-icon [name]="PieChart" class="w-4 h-4 opacity-70 group-hover:scale-110 transition-transform"></lucide-icon>
                    <span>{{ 'dashboard' | translate }}</span>
                </a>

                <!-- Management Tools Dropdown -->
                <div class="relative group">
                    <button class="flex items-center gap-2.5 px-6 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all text-[13px] font-black uppercase tracking-widest group">
                        <lucide-icon [name]="Settings" class="w-4 h-4 opacity-70 group-hover:rotate-90 transition-transform duration-500"></lucide-icon>
                        <span>{{ 'sidebar.manage' | translate }}</span>
                        <lucide-icon [name]="ChevronDown" class="w-3.5 h-3.5 opacity-40 group-hover:rotate-180 transition-transform duration-300"></lucide-icon>
                    </button>
                    
                    <!-- High-End Mega Dropdown -->
                    <div class="absolute top-[calc(100%+8px)] left-0 w-80 bg-white rounded-[2.5rem] shadow-[0_20px_70px_rgba(0,0,0,0.08)] border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 p-3 z-50">
                        <div class="p-4 mb-2">
                            <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 ml-2">Administrative Actions</h4>
                            <div class="grid gap-1">
                                <ng-container *ngIf="!isPlatformOwner">
                                    <a routerLink="/admin/university-dashboard" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-blue-50 text-slate-600 hover:text-enicar-blue transition-all font-bold text-[13px] group/item">
                                        <div class="w-10 h-10 flex items-center justify-center bg-blue-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                            <lucide-icon [name]="CheckCircle" class="w-5 h-5"></lucide-icon>
                                        </div>
                                        {{ 'sidebar.approvals' | translate }}
                                    </a>
                                    <a routerLink="/admin/students" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-blue-50 text-slate-600 hover:text-enicar-blue transition-all font-bold text-[13px] group/item">
                                        <div class="w-10 h-10 flex items-center justify-center bg-blue-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                            <lucide-icon [name]="Users" class="w-5 h-5"></lucide-icon>
                                        </div>
                                        {{ 'sidebar.students' | translate }}
                                    </a>
                                </ng-container>
                                <a routerLink="/admin/moderations" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-red-50 text-slate-600 hover:text-enicar-red transition-all font-bold text-[13px] group/item">
                                    <div class="w-10 h-10 flex items-center justify-center bg-red-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                        <lucide-icon [name]="ShieldCheck" class="w-5 h-5"></lucide-icon>
                                    </div>
                                    {{ 'sidebar.moderation' | translate }}
                                </a>
                                <a routerLink="/admin/skill-moderation" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 transition-all font-bold text-[13px] group/item">
                                    <div class="w-10 h-10 flex items-center justify-center bg-emerald-500/10 rounded-xl group-hover/item:scale-110 transition-transform">
                                        <lucide-icon [name]="BookOpen" class="w-5 h-5"></lucide-icon>
                                    </div>
                                    {{ 'sidebar.skillRequests' | translate }}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <a routerLink="/dashboard" 
                   class="flex items-center gap-2.5 px-6 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all text-[13px] font-black uppercase tracking-widest group">
                    <lucide-icon [name]="ExternalLink" class="w-4 h-4 opacity-70 group-hover:rotate-12 transition-transform"></lucide-icon>
                    <span class="whitespace-nowrap">{{ 'sidebar.previewPlatform' | translate }}</span>
                </a>
            </nav>
        </div>
        
        <!-- Right Control Hub -->
        <div class="flex items-center gap-4">
          <app-language-switcher class="scale-90"></app-language-switcher>
          
          <div class="h-8 w-[1px] bg-slate-100 mx-2"></div>

          <!-- Notification Hub -->
          <div class="relative">
            <button (click)="toggleNotifications()" 
              class="w-14 h-14 flex items-center justify-center bg-slate-50 border border-transparent text-slate-600 rounded-2xl relative hover:border-enicar-blue hover:text-enicar-blue hover:bg-white transition-all shadow-sm group">
              <lucide-icon [name]="Bell" class="w-5 h-5 group-hover:animate-swing transition-transform"></lucide-icon>
              <span *ngIf="totalNotifications > 0" class="absolute -top-1 -right-1 w-7 h-7 bg-enicar-red text-white text-[10px] font-black flex items-center justify-center rounded-xl border-[4px] border-white shadow-lg animate-bounce">
                {{ totalNotifications }}
              </span>
            </button>

            <!-- Notification Dropdown -->
            <div *ngIf="showNotifications" class="absolute right-0 mt-5 w-96 bg-white rounded-[3rem] shadow-[0_25px_80px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-4 duration-500">
              <div class="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <h3 class="font-black text-slate-900 tracking-tight text-lg">Centre de Notifications</h3>
                <span class="text-[10px] bg-enicar-red px-3 py-1.5 rounded-full font-black text-white uppercase tracking-widest">{{ totalNotifications }} NOUVEAU</span>
              </div>
              <div class="max-h-[450px] overflow-y-auto px-4 py-3 custom-scrollbar">
                <a routerLink="/admin/students" (click)="showNotifications = false" class="block p-5 hover:bg-blue-50/50 transition-all rounded-[2rem] mt-2 group">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 shadow-inner shrink-0 group-hover:rotate-6 transition-transform duration-300">
                      <lucide-icon [name]="Users" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-slate-900 tracking-tight">Nouvelles Inscriptions</div>
                      <div class="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">{{ pendingRegistrations }} en attente</div>
                    </div>
                  </div>
                </a>

                <a routerLink="/admin/moderations" (click)="showNotifications = false" class="block p-5 hover:bg-blue-50/50 transition-all rounded-[2rem] mt-2 group">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 shadow-inner shrink-0 group-hover:rotate-6 transition-transform duration-300">
                      <lucide-icon [name]="ShieldCheck" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-slate-900 tracking-tight">Modération de Sessions</div>
                      <div class="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">{{ pendingModerations }} sessions à voir</div>
                    </div>
                  </div>
                </a>

                <a routerLink="/admin/skill-moderation" (click)="showNotifications = false" class="block p-5 hover:bg-blue-50/50 transition-all rounded-[2rem] mt-2 group">
                  <div class="flex items-center gap-5">
                    <div class="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 shadow-inner shrink-0 group-hover:rotate-6 transition-transform duration-300">
                      <lucide-icon [name]="BookOpen" class="w-6 h-6"></lucide-icon>
                    </div>
                    <div class="flex-grow">
                      <div class="text-[14px] font-black text-slate-900 tracking-tight">Nouvelles Compétences</div>
                      <div class="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">{{ pendingSkills }} validations</div>
                    </div>
                  </div>
                </a>
              </div>
              <div class="p-6 bg-slate-50 text-center border-t border-slate-100">
                <button class="text-[11px] font-black text-enicar-blue hover:text-slate-900 transition-colors uppercase tracking-[0.2em]">Afficher le flux complet</button>
              </div>
            </div>
          </div>

          <!-- User Profile Dropdown Hub -->
          <div class="relative group">
              <button class="flex items-center gap-4 bg-slate-50/50 hover:bg-white p-2.5 pr-6 rounded-[2.5rem] border border-slate-100 transition-all duration-300 group-hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] group-hover:border-blue-100 max-w-[320px]">
                <div class="w-12 h-12 gradient-enicar rounded-2xl flex items-center justify-center text-white text-sm font-black shadow-lg shadow-blue-500/20 shrink-0 border-2 border-white ring-4 ring-slate-50 ring-inset">
                    {{ userInitials }}
                </div>
                <div class="text-left hidden xl:block overflow-hidden">
                  <div class="flex items-center gap-2">
                    <strong class="text-slate-900 text-[14px] font-black tracking-tight truncate">{{ userName }}</strong>
                    <lucide-icon [name]="ChevronDown" class="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-300 shrink-0"></lucide-icon>
                  </div>
                  <div class="text-slate-400 text-[9px] font-black uppercase tracking-[0.15em] flex items-center gap-2 mt-0.5 max-w-full">
                     <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)] shrink-0"></span>
                     <span class="truncate">{{ userSub }}</span>
                  </div>
                </div>
              </button>

              <!-- Profile Dropdown Menu -->
              <div class="absolute top-[calc(100%+8px)] right-0 w-64 bg-white rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,0,0,0.1)] border border-slate-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 p-3 z-50">
                  <div class="p-3">
                      <a routerLink="/profile" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-slate-50 text-slate-600 transition-all font-bold text-[13px] group/item">
                          <div class="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-xl group-hover/item:scale-110 transition-transform">
                              <lucide-icon [name]="User" class="w-5 h-5 text-slate-500"></lucide-icon>
                          </div>
                          Mon Profil
                      </a>
                      <a routerLink="/profile" class="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-slate-50 text-slate-600 transition-all font-bold text-[13px] group/item">
                          <div class="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-xl group-hover/item:scale-110 transition-transform">
                              <lucide-icon [name]="Settings" class="w-5 h-5 text-slate-500"></lucide-icon>
                          </div>
                          Paramètres
                      </a>
                      <div class="h-[1px] bg-slate-50 my-3 mx-4 opacity-50"></div>
                      <button (click)="logout()" class="w-full flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-red-50 text-enicar-red transition-all font-bold text-[13px] group/item">
                          <div class="w-10 h-10 flex items-center justify-center bg-red-100/20 rounded-xl group-hover/item:scale-110 transition-transform">
                              <lucide-icon [name]="LogOut" class="w-5 h-5"></lucide-icon>
                          </div>
                          {{ 'logout' | translate }}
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

      <!-- Ambient Cinematic Lighting -->
      <div class="fixed top-0 right-0 w-[60vw] h-[60vh] bg-blue-600/[0.03] blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 -z-0 pointer-events-none transition-opacity duration-1000"></div>
      <div class="fixed bottom-0 left-0 w-[50vw] h-[50vh] bg-purple-600/[0.03] blur-[130px] rounded-full translate-y-1/2 -translate-x-1/2 -z-0 pointer-events-none transition-opacity duration-1000"></div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .custom-scrollbar::-webkit-scrollbar { width: 5px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
    
    @keyframes animate-swing {
      20% { transform: rotate(15deg); }
      40% { transform: rotate(-10deg); }
      60% { transform: rotate(5deg); }
      80% { transform: rotate(-5deg); }
      100% { transform: rotate(0deg); }
    }
    .group:hover .group-hover\\:animate-swing {
      animation: animate-swing 0.6s ease-out;
    }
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
    private skillService: SkillService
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
      this.userSub = this.isPlatformOwner ? 'Platform Oversight' : (user.universityName || 'University Control');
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
