import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Search, Mail, User, Users, UserCheck, X, GraduationCap, ChevronRight, Filter } from 'lucide-angular';
import { UserService, UserDTO } from '../../services/user.service';
import { SkillService } from '../../services/skill/skill.service';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast/toast.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule,
    FormsModule
  ],
  template: `
    <div class="space-y-10 animate-fade-in py-4 pb-20">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 class="text-4xl font-black text-enicar-blue dark:text-blue-400 tracking-tighter mb-2 uppercase flex items-center gap-4">
            <lucide-icon [img]="Users" class="w-10 h-10 text-blue-500"></lucide-icon>
            Students Directory
          </h1>
          <p class="text-[var(--text-secondary)] font-black text-[10px] uppercase tracking-[0.3em] opacity-60">Manage & Verify Institutional Academic Identity</p>
        </div>
        <div class="flex items-center gap-4">
            <div class="relative group">
                <input type="text" [(ngModel)]="searchQuery" (input)="filterStudents()" 
                    placeholder="Search name, email, department..."
                    class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl px-6 py-4 pl-14 text-sm focus:ring-4 focus:ring-enicar-blue/10 focus:border-enicar-blue outline-none w-80 shadow-sm transition-all duration-500 text-[var(--text-primary)]" />
                <lucide-icon [img]="Search"
                    class="w-5 h-5 text-[var(--text-secondary)] absolute left-5 top-1/2 -translate-y-1/2 group-focus-within:text-enicar-blue transition-colors opacity-40 group-focus-within:opacity-100"></lucide-icon>
            </div>
            <button class="flex items-center gap-3 px-6 py-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl text-[11px] font-black text-[var(--text-secondary)] hover:text-enicar-blue hover:border-enicar-blue transition-all uppercase tracking-widest shadow-sm">
                <lucide-icon [img]="Filter" class="w-4 h-4"></lucide-icon>
                Refine
            </button>
        </div>
      </div>

      <!-- Specialty Boxes -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let dept of departments" 
            (click)="selectDepartment(dept.name)"
            [class]="'cursor-pointer p-8 rounded-[2.5rem] border-2 transition-all duration-500 relative overflow-hidden group ' + 
                    (selectedDepartment === dept.name ? 'ring-4 ring-enicar-blue/20 bg-blue-500/5 border-enicar-blue' : 'bg-[var(--bg-secondary)] border-[var(--border-color)] hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1')">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
            <div class="flex items-center justify-between mb-8 relative z-10">
                <div class="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-enicar-blue group-hover:rotate-6 transition-transform">
                    <lucide-icon [img]="GraduationCap" class="w-6 h-6"></lucide-icon>
                </div>
                <span class="text-[9px] font-black uppercase tracking-[0.25em] text-[var(--text-secondary)] opacity-40">{{ dept.short }}</span>
            </div>
            <div class="text-[11px] font-black uppercase tracking-[0.2em] mb-2 text-[var(--text-secondary)] opacity-60 relative z-10">{{ dept.name }}</div>
            <div class="text-4xl font-black text-[var(--text-primary)] relative z-10">{{ dept.count }} <span class="text-[10px] font-black opacity-30 uppercase tracking-widest ml-1">Members</span></div>
        </div>
      </div>

      <!-- Quick Stats Summary -->
      <div class="flex flex-wrap items-center gap-8 px-4 py-6 bg-[var(--bg-primary)]/40 rounded-[2rem] border border-[var(--border-color)]">
        <div class="flex items-center gap-3">
            <div class="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-blue-500/50 shadow-lg"></div>
            <span class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] opacity-60">Total:</span>
            <span class="text-sm font-black text-[var(--text-primary)]">{{ students.length }} Souls</span>
        </div>
        <div class="flex items-center gap-3 cursor-pointer group" (click)="searchQuery = 'PENDING'; filterStudents()">
            <div class="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-amber-500/50 shadow-lg group-hover:scale-125 transition-transform"></div>
            <span class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] opacity-60">Verification Needed:</span>
            <span class="text-sm font-black text-amber-500">{{ pendingCount }} Requests</span>
        </div>
        <div class="flex items-center gap-3">
            <div class="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-emerald-500/50 shadow-lg"></div>
            <span class="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] opacity-60">Active Network:</span>
            <span class="text-sm font-black text-emerald-500">{{ activeCount }} Verified</span>
        </div>
        <button *ngIf="selectedDepartment || searchQuery" 
                (click)="selectedDepartment = null; searchQuery = ''; filterStudents()"
                class="ml-auto flex items-center gap-2 group">
          <span class="text-[10px] font-black text-rose-500 uppercase tracking-widest group-hover:underline">Clear Filtering Matrix</span>
          <lucide-icon [img]="X" class="w-3 h-3 text-rose-500"></lucide-icon>
        </button>
      </div>

      <!-- Students Grid (Bespoke Card Layout) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let student of filteredStudents" 
            class="bg-[var(--bg-secondary)] rounded-[2.5rem] p-10 border border-[var(--border-color)] shadow-xl shadow-black/5 hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
            
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors"></div>

            <!-- Account Status Badge -->
            <div class="absolute top-8 right-8 z-10">
                <span [class]="'px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ' + 
                  (student.accountStatus === 'ACTIVE' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/5 text-amber-500 border-amber-500/20')">
                  {{ student.accountStatus }}
                </span>
            </div>

            <!-- Profile Info -->
            <div class="flex flex-col items-center text-center mt-6 mb-10 relative z-10">
                <div class="w-24 h-24 relative mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    <img *ngIf="student.profilePicture; else initialsPlaceholder" 
                         [src]="student.profilePicture" 
                         class="w-24 h-24 rounded-[2rem] object-cover border-4 border-white dark:border-[var(--bg-secondary)] shadow-2xl shadow-blue-500/40">
                    <ng-template #initialsPlaceholder>
                        <div class="w-24 h-24 bg-gradient-to-br from-[#003A75] to-[#00509E] rounded-[2rem] flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-blue-500/40 border-4 border-white dark:border-[var(--bg-secondary)]">
                            {{ student.fullName.substring(0, 1).toUpperCase() }}
                        </div>
                    </ng-template>
                </div>
                <h3 class="text-2xl font-black text-[var(--text-primary)] tracking-tight group-hover:text-enicar-blue transition-colors mb-2">{{ student.fullName }}</h3>

                <p class="text-[var(--text-secondary)] text-[12px] font-bold opacity-50 mb-8">{{ student.email }}</p>
                
                <div class="flex flex-wrap justify-center gap-3">
                    <span class="px-5 py-2.5 bg-blue-500/5 text-enicar-blue dark:text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/10 rounded-xl">
                        {{ student.department || 'GENERAL' }}
                    </span>
                    <span *ngIf="student.year" class="px-5 py-2.5 bg-[var(--bg-primary)] text-[var(--text-secondary)] text-[10px] font-black uppercase tracking-widest border border-[var(--border-color)] rounded-xl opacity-60">
                        {{ student.year }}
                    </span>
                </div>
            </div>

            <!-- Stats Bar -->
            <div class="grid grid-cols-3 gap-6 py-8 border-t border-[var(--border-color)] relative z-10">
                <div class="text-center">
                    <div class="text-lg font-black text-[var(--text-primary)]">★ {{ student.averageRating || '0.0' }}</div>
                    <div class="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-widest opacity-40 mt-1">Rating</div>
                </div>
                <div class="text-center border-x border-[var(--border-color)]">
                    <div class="text-lg font-black text-[var(--text-primary)]">{{ student.totalSessions || '0' }}</div>
                    <div class="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-widest opacity-40 mt-1">Sessions</div>
                </div>
                <div class="text-center">
                    <div class="text-lg font-black text-[var(--text-primary)]">{{ student.skillsCount || '0' }}</div>
                    <div class="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-widest opacity-40 mt-1">Experts</div>
                </div>
            </div>

            <!-- Actions -->
            <div class="mt-8 pt-8 border-t border-[var(--border-color)] space-y-4 relative z-10">
                <div class="flex items-center gap-4" *ngIf="student.accountStatus === 'PENDING'">
                    <button (click)="approveUser(student.id, student.fullName)" 
                        class="flex-1 py-4 bg-emerald-500 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/20 font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                        <lucide-icon [img]="UserCheck" class="w-4 h-4"></lucide-icon>
                        Verify
                    </button>
                    <button (click)="rejectUser(student.id, student.fullName)"
                        class="w-14 h-14 bg-[var(--bg-secondary)] border border-rose-500/20 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center">
                        <lucide-icon [img]="X" class="w-5 h-5"></lucide-icon>
                    </button>
                </div>
                
                <a *ngIf="student.accountStatus === 'ACTIVE'" [routerLink]="['/profile', student.id]" 
                   class="block w-full py-4 bg-slate-900 dark:bg-blue-600 text-white rounded-2xl text-center text-[11px] font-black uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-blue-500/10 flex items-center justify-center gap-3">
                   <span>Secure Profile Access</span>
                   <lucide-icon [img]="ChevronRight" class="w-4 h-4"></lucide-icon>
                </a>
            </div>
        </div>
      </div>

      <div *ngIf="filteredStudents.length === 0" class="py-32 text-center bg-[var(--bg-secondary)] rounded-[2.5rem] border-2 border-dashed border-[var(--border-color)]">
        <div class="w-20 h-20 bg-[var(--bg-primary)] rounded-full flex items-center justify-center mx-auto mb-8 border border-[var(--border-color)]">
            <lucide-icon [img]="Search" class="w-10 h-10 text-[var(--text-secondary)] opacity-20"></lucide-icon>
        </div>
        <p class="text-[var(--text-primary)] font-black text-2xl tracking-tight mb-2">No Results Found</p>
        <p class="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-[11px] opacity-40">Try adjusting your filters or search terms.</p>
      </div>
    </div>

    <!-- Confirmation & Success Modals -->
    <div *ngIf="showConfirmModal || showSuccessDetailModal" class="fixed inset-0 z-[200] flex items-center justify-center p-6">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-slate-900/80 backdrop-blur-xl transition-opacity animate-fade-in" (click)="closeModals()"></div>
        
        <!-- Modal Content -->
        <div class="relative bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-[3rem] w-full max-w-lg p-12 shadow-2xl transform transition-all text-center animate-scale-in">
            
            <!-- Icon Section -->
            <div *ngIf="modalType === 'APPROVE'" class="mx-auto w-24 h-24 bg-emerald-500/10 rounded-3xl flex items-center justify-center mb-8">
                <lucide-icon [img]="UserCheck" class="w-12 h-12 text-emerald-500 animate-bounce"></lucide-icon>
            </div>
            <div *ngIf="modalType === 'REJECT'" class="mx-auto w-24 h-24 bg-rose-500/10 rounded-3xl flex items-center justify-center mb-8">
                <lucide-icon [img]="X" class="w-12 h-12 text-rose-500"></lucide-icon>
            </div>
            <div *ngIf="modalType === 'SUCCESS'" class="mx-auto w-24 h-24 bg-blue-500/10 rounded-3xl flex items-center justify-center mb-8 text-4xl">
                ✨
            </div>

            <!-- Text Section -->
            <h3 class="text-3xl font-black text-[var(--text-primary)] mb-4 tracking-tighter">
                {{ modalTitle }}
            </h3>
            <p class="text-[var(--text-secondary)] mb-10 font-medium leading-relaxed opacity-80">
                {{ modalMessage }}
            </p>

            <!-- Buttons Section -->
            <div class="flex flex-col gap-4">
                <button *ngIf="!showSuccessDetailModal" (click)="executeAction()"
                    [class]="'w-full py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] text-white transition-all shadow-xl active:scale-95 ' + 
                    (modalType === 'APPROVE' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20' : 'bg-rose-500 hover:bg-rose-700 shadow-rose-500/20')">
                    Confirm {{ modalType === 'APPROVE' ? 'Identity Verification' : 'Platform Rejection' }}
                </button>
                <button (click)="closeModals()"
                    [class]="showSuccessDetailModal ? 
                    'w-full py-5 bg-slate-900 dark:bg-blue-600 text-white rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl' : 
                    'w-full py-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest hover:text-[var(--text-primary)] transition-colors'">
                    {{ showSuccessDetailModal ? 'Return to Directory' : 'Cancel Operation' }}
                </button>
            </div>
        </div>
    </div>
  `
})
export class StudentListComponent implements OnInit {
  readonly Search = Search;
  readonly Mail = Mail;
  readonly Users = Users;
  readonly UserCheck = UserCheck;
  readonly X = X;
  readonly GraduationCap = GraduationCap;
  readonly ChevronRight = ChevronRight;
  readonly Filter = Filter;

  students: UserDTO[] = [];
  filteredStudents: UserDTO[] = [];
  searchQuery: string = '';
  selectedDepartment: string | null = null;

  pendingCount = 0;
  activeCount = 0;

  departments = [
    { name: 'Computer Engineering', short: 'CompEng', icon: '💻', count: 0, color: 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100' },
    { name: 'Mechatronics', short: 'Mecha', icon: '🤖', count: 0, color: 'bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100' },
    { name: 'GSIL', short: 'GSIL', icon: '🏭', count: 0, color: 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100' },
    { name: 'Infotronics', short: 'Info', icon: '⚡', count: 0, color: 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100' }
  ];

  // Modal State
  showConfirmModal = false;
  showSuccessDetailModal = false;
  modalTitle = '';
  modalMessage = '';
  modalType: 'APPROVE' | 'REJECT' | 'SUCCESS' = 'APPROVE';
  pendingActionUserId: number | null = null;
  pendingActionUserName = '';

  constructor(
    private userService: UserService,
    private skillService: SkillService,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    this.loadStudents();
  }

  selectDepartment(deptName: string | null) {
    this.selectedDepartment = this.selectedDepartment === deptName ? null : deptName;
    this.filterStudents();
  }

  loadStudents() {
    this.userService.getUsers().subscribe({
      next: (users) => {
        console.log('Students loaded from API:', users);
        if (!users) users = [];

        // Relaxed filtering: check for STUDENT role (case insensitive) or if email contains @enicar and not an admin
        this.students = users.filter(u => {
          const uName = (u.fullName || '').toLowerCase();
          const uEmail = (u.email || '').toLowerCase();
          const uRole = (u.role || '').toUpperCase();

          const isStudentRole = uRole === 'STUDENT';
          const isEnicarEmail = uEmail.includes('@enicar');
          const isNotAdmin = !uName.includes('admin') && !uName.includes('owner');

          return (isStudentRole || isEnicarEmail) && isNotAdmin;
        }).map(u => {
          // Map legacy French departments to English for consistency
          let dept = u.department || '';
          if (dept === 'Génie Informatique') dept = 'Computer Engineering';
          if (dept === 'Génie Industriel et Logistique') dept = 'GSIL';
          if (dept === 'Génie Mécatronique') dept = 'Mechatronics';
          if (dept === 'Génie Infotronique') dept = 'Infotronics';
          
          // Map legacy French years to English
          let year = u.year || '';
          if (year === '1ère Année') year = '1st Year';
          if (year === '2ème Année') year = '2nd Year';
          if (year === '3ème Année (PFE)') year = '3rd Year (PFE)';

          return { ...u, department: dept, year: year };
        });

        console.log('Students after mapping:', this.students);
        
        // Fetch skillsCount for each student independently
        const skillCalls = this.students.map(student => 
          this.skillService.getUserTeachSkills(student.id).pipe(
            catchError(() => of([])) // Return empty if failed
          )
        );

        if (skillCalls.length > 0) {
          forkJoin(skillCalls).subscribe(allSkillsList => {
            allSkillsList.forEach((skills, index) => {
              this.students[index].skillsCount = skills.length;
            });
            this.updateStats();
            this.filteredStudents = [...this.students];
          });
        } else {
          this.updateStats();
          this.filteredStudents = [...this.students];
        }
      },
      error: (err) => {
        console.error('Error loading students', err);
        this.toastService.showToast('error', 'Error', 'Failed to load student list.');
      }
    });
  }

  updateStats() {
    this.pendingCount = this.students.filter(s => s.accountStatus === 'PENDING').length;
    this.activeCount = this.students.filter(s => s.accountStatus === 'ACTIVE').length;

    // Update department counts using exact English values
    this.departments.forEach(dept => {
      dept.count = this.students.filter(s => s.department === dept.name).length;
    });
  }

  approveUser(userId: number, name: string) {
    this.pendingActionUserId = userId;
    this.pendingActionUserName = name;
    this.modalType = 'APPROVE';
    this.modalTitle = 'Confirm Approval';
    this.modalMessage = `Are you sure you want to grant platform access to ${name}? They will be notified via email.`;
    this.showConfirmModal = true;
  }

  rejectUser(userId: number, name: string) {
    this.pendingActionUserId = userId;
    this.pendingActionUserName = name;
    this.modalType = 'REJECT';
    this.modalTitle = 'Confirm Rejection';
    this.modalMessage = `Are you sure you want to reject ${name}? This action will completely remove their registration request.`;
    this.showConfirmModal = true;
  }

  executeAction() {
    if (this.pendingActionUserId === null) return;

    if (this.modalType === 'APPROVE') {
      this.userService.verifyUser(this.pendingActionUserId).subscribe({
        next: () => {
          this.showConfirmModal = false;
          this.modalType = 'SUCCESS';
          this.modalTitle = 'Student Approved!';
          this.modalMessage = `${this.pendingActionUserName} is now a verified member of SkillSwap.`;
          this.showSuccessDetailModal = true;
          this.loadStudents();
        },
        error: (err) => {
          console.error('Approval failed', err);
          this.toastService.showToast('error', 'Approval Failed', 'An error occurred.');
          this.closeModals();
        }
      });
    } else {
      this.userService.rejectUser(this.pendingActionUserId).subscribe({
        next: () => {
          this.showConfirmModal = false;
          this.modalType = 'SUCCESS';
          this.modalTitle = 'Student Rejected';
          this.modalMessage = `Registration request for ${this.pendingActionUserName} has been deleted.`;
          this.showSuccessDetailModal = true;
          this.loadStudents();
        },
        error: (err) => {
          console.error('Rejection failed', err);
          this.toastService.showToast('error', 'Rejection Failed', 'An error occurred.');
          this.closeModals();
        }
      });
    }
  }

  closeModals() {
    this.showConfirmModal = false;
    this.showSuccessDetailModal = false;
    this.pendingActionUserId = null;
    this.pendingActionUserName = '';
  }

  filterStudents() {
    const query = this.searchQuery.toLowerCase().trim();

    this.filteredStudents = this.students.filter(s => {
      // 1. Search Query Filter (Matches Name, Email, Dept, or Status)
      const matchesSearch = !query ||
        (s.fullName || '').toLowerCase().includes(query) ||
        (s.email || '').toLowerCase().includes(query) ||
        (s.department || '').toLowerCase().includes(query) ||
        (s.accountStatus || '').toLowerCase().includes(query);

      // 2. Department Box Filter
      const matchesDept = !this.selectedDepartment || s.department === this.selectedDepartment;

      return matchesSearch && matchesDept;
    });
  }
}
