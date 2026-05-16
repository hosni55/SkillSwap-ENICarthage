import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService, UserDTO } from '../../services/user.service';
import { SkillService } from '../../services/skill/skill.service';
import { LucideAngularModule, Search, User, Filter, GraduationCap, Award, Star, SearchX, Rocket, Zap, MessageSquare, MapPin, Map, LayoutGrid, ShieldCheck } from 'lucide-angular';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, LucideAngularModule],
  templateUrl: './community.component.html',
  styleUrl: './community.component.scss'
})
export class CommunityComponent implements OnInit {
  // Premium Icons
  SearchIcon = Search;
  StarIcon = Star;
  MessageCircleIcon = MessageSquare;
  MapPinIcon = MapPin;
  GraduationCap = GraduationCap;
  Grid = LayoutGrid;
  Zap = Zap;
  Rocket = Rocket;
  ShieldCheck = ShieldCheck;
  Award = Award;

  students: UserDTO[] = [];
  filteredStudents: UserDTO[] = [];
  searchQuery: string = '';
  loading = true;

  constructor(
    private userService: UserService,
    private skillService: SkillService
  ) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        // Filter out admins from community
        this.students = users.filter(u => u.role !== 'PLATFORM_OWNER' && u.role !== 'UNIVERSITY_ADMIN');
        
        if (this.students.length > 0) {
          const skillCalls = this.students.map(s => 
            this.skillService.getUserTeachSkills(s.id).pipe(catchError(() => of([])))
          );

          forkJoin(skillCalls).subscribe(skillsList => {
            skillsList.forEach((skills, idx) => {
              this.students[idx].skillsCount = skills.length;
            });
            this.filteredStudents = [...this.students];
            this.loading = false;
          });
        } else {
          this.filteredStudents = [...this.students];
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Failed to load community', err);
        this.loading = false;
      }
    });
  }

  filterStudents() {
    if (!this.searchQuery) {
      this.filteredStudents = [...this.students];
      return;
    }
    const q = this.searchQuery.toLowerCase();
    this.filteredStudents = this.students.filter(
      (s) => s.fullName.toLowerCase().includes(q) || 
             (s.department && s.department.toLowerCase().includes(q))
    );
  }

  getInitials(name: string): string {
    if (!name) return 'U';
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase().substring(0, 2);
  }
}
