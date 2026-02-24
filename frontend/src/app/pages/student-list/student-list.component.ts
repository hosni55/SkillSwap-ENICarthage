import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Search, Mail, User, GraduationCap, ChevronRight, Filter } from 'lucide-angular';
import { UserService, UserDTO } from '../../services/user.service';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule,
    TranslateModule,
    FormsModule
  ],
  template: `
    <div class="p-8">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-black text-enicar-blue tracking-tight">{{ 'sidebar.students' | translate }}</h1>
          <p class="text-gray-500 text-sm mt-1">Manage all registered students in your institution</p>
        </div>
        <div class="flex items-center gap-3">
            <div class="relative">
                <lucide-icon [name]="Search" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"></lucide-icon>
                <input type="text" [(ngModel)]="searchQuery" (input)="filterStudents()" 
                    placeholder="Search name or email..."
                    class="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#003A75]/20 focus:border-[#003A75]">
            </div>
            <button class="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                <lucide-icon [name]="Filter" class="w-4 h-4"></lucide-icon>
                Filter
            </button>
        </div>
      </div>

      <!-- Specialty Boxes -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div *ngFor="let dept of departments" 
            (click)="selectDepartment(dept.name)"
            [class]="'cursor-pointer p-5 rounded-2xl border-2 transition-all duration-300 ' + dept.color + 
                    (selectedDepartment === dept.name ? ' ring-4 ring-offset-2 scale-[1.02] border-transparent shadow-lg' : ' border-gray-100 shadow-sm')">
            <div class="flex items-center justify-between mb-3">
                <span class="text-2xl">{{ dept.icon }}</span>
                <span class="text-[10px] font-black uppercase tracking-widest opacity-60">{{ dept.short }}</span>
            </div>
            <div class="text-xs font-bold uppercase tracking-tight mb-1 opacity-80">{{ dept.name }}</div>
            <div class="text-2xl font-black">{{ dept.count }} <span class="text-[10px] font-bold opacity-60">STUDENTS</span></div>
        </div>
      </div>

      <!-- Quick Stats Summary -->
      <div class="flex items-center gap-6 mb-8 px-2">
        <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-blue-600"></div>
            <span class="text-sm font-bold text-gray-600">Total: {{ students.length }}</span>
        </div>
        <div class="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" (click)="searchQuery = 'PENDING'; filterStudents()">
            <div class="w-2 h-2 rounded-full bg-orange-600"></div>
            <span class="text-sm font-bold text-gray-600">Pending: {{ pendingCount }}</span>
        </div>
        <div class="flex items-center gap-2 capitalize">
            <div class="w-2 h-2 rounded-full bg-green-600"></div>
            <span class="text-sm font-bold text-gray-600">Active: {{ activeCount }}</span>
        </div>
        <button *ngIf="selectedDepartment || searchQuery" 
                (click)="selectedDepartment = null; searchQuery = ''; filterStudents()"
                class="ml-auto text-xs font-black text-red-600 uppercase tracking-widest hover:underline">
          Reset Filters
        </button>
      </div>

      <!-- Students Table -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-100">
              <th class="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Student</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Department</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Credits</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let student of filteredStudents" class="hover:bg-gray-50 transition-colors group">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-[#003A75]/10 rounded-xl flex items-center justify-center text-[#003A75] font-bold">
                    {{ student.fullName.substring(0, 2).toUpperCase() }}
                  </div>
                  <div>
                    <div class="text-sm font-bold text-gray-900">{{ student.fullName }}</div>
                    <div class="text-xs text-gray-500">{{ student.email }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <lucide-icon [name]="GraduationCap" class="w-3.5 h-3.5 text-gray-400"></lucide-icon>
                  <span class="text-xs text-gray-600 font-medium">{{ student.department || 'N/A' }}</span>
                  <span *ngIf="student.year" class="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 uppercase">{{ student.year }}</span>
                </div>
              </td>
              <td class="px-6 py-4">
                <span [class]="'px-2 py-1 rounded-full text-[10px] font-bold uppercase ' + 
                  (student.accountStatus === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700')">
                  {{ student.accountStatus }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm font-bold text-gray-900">{{ student.credits || 0 }} pts</div>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-3" *ngIf="student.accountStatus === 'PENDING'; else viewDetails">
                    <button (click)="approveUser(student.id, student.fullName)" 
                        class="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all shadow-sm font-bold text-xs" title="Approve">
                        Approve
                    </button>
                    <button (click)="rejectUser(student.id, student.fullName)"
                        class="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-sm font-bold text-xs" title="Reject">
                        Reject
                    </button>
                </div>
                <ng-template #viewDetails>
                    <button class="text-gray-400 hover:text-[#003A75] transition-colors p-1">
                      <lucide-icon [name]="ChevronRight" class="w-5 h-5"></lucide-icon>
                    </button>
                </ng-template>
              </td>
            </tr>
            <tr *ngIf="filteredStudents.length === 0">
              <td colspan="5" class="px-6 py-12 text-center text-gray-500">
                No students found matching your search.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class StudentListComponent implements OnInit {
  readonly Search = Search;
  readonly Mail = Mail;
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
    { name: 'Génie Informatique', short: 'Info', icon: '💻', count: 0, color: 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100' },
    { name: 'Mécatronique', short: 'Méca', icon: '🤖', count: 0, color: 'bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100' },
    { name: 'GSIL', short: 'GSIL', icon: '🏭', count: 0, color: 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100' },
    { name: 'Infotronique', short: 'Electro', icon: '⚡', count: 0, color: 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100' }
  ];

  constructor(
    private userService: UserService,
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
        });

        console.log('Students after filtering:', this.students);
        this.updateStats();
        this.filteredStudents = [...this.students];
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

    // Update department counts
    this.departments.forEach(dept => {
      dept.count = this.students.filter(s => s.department === dept.name).length;
    });
  }

  approveUser(userId: number, name: string) {
    if (confirm(`Approve student ${name}?`)) {
      this.userService.verifyUser(userId).subscribe({
        next: () => {
          this.toastService.showToast('success', 'Student Approved', `${name} can now access the platform.`);
          this.loadStudents();
        },
        error: (err) => {
          console.error('Approval failed', err);
          this.toastService.showToast('error', 'Approval Failed', 'An error occurred while approving the student.');
        }
      });
    }
  }

  rejectUser(userId: number, name: string) {
    if (confirm(`Are you sure you want to reject ${name}?`)) {
      this.userService.rejectUser(userId).subscribe({
        next: () => {
          this.toastService.showToast('warning', 'Student Rejected', `${name}'s application has been removed.`);
          this.loadStudents();
        },
        error: (err) => {
          console.error('Rejection failed', err);
          this.toastService.showToast('error', 'Rejection Failed', 'An error occurred while rejecting the student.');
        }
      });
    }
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
