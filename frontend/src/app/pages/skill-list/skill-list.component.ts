import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Search, Book, Award, GraduationCap, Users, ArrowRight, Filter, SearchX, Plus, MoreHorizontal, ArrowUpRight } from 'lucide-angular';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SkillService, SkillDTO, TutorDTO } from '../../services/skill/skill.service';
import { BookSessionDialogComponent } from '../../components/book-session-dialog/book-session-dialog.component';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { AuthService } from '../../services/auth/auth.service';


import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    RouterModule,
    MatDialogModule,
    TranslateModule
  ],
  templateUrl: './skill-list.component.html',
  styleUrl: './skill-list.component.scss'
})
export class SkillListComponent implements OnInit {
  readonly Search = Search;
  readonly Book = Book;
  readonly Award = Award;
  readonly GraduationCap = GraduationCap;
  readonly Users = Users;
  readonly ArrowRight = ArrowRight;
  readonly Filter = Filter;
  readonly SearchX = SearchX;
  readonly Plus = Plus;
  readonly MoreHorizontal = MoreHorizontal;
  readonly ArrowUpRight = ArrowUpRight;

  searchControl = new FormControl('');
  allSkills: SkillDTO[] = [];  // all approved teach skills
  skills: SkillDTO[] = [];     // filtered view
  categories: string[] = [];
  selectedCategory: string | null = null;
  selectedSkillForTutors: SkillDTO | null = null;
  tutors: TutorDTO[] = [];
  loadingTutors = false;

  constructor(
    private skillService: SkillService,
    private authService: AuthService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    // Load all approved teach skills (registered by real students)
    this.loadSkills();

    // Load categories
    this.skillService.getCategories().subscribe(cats => this.categories = cats);

    // Setup local search/filter listener
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => this.applyFilter());
  }

  loadSkills() {
    this.skillService.getAllApprovedTeachSkills().subscribe(skills => {
      const currentUserId = this.authService.currentUserValue?.userId;
      // Filter out current user's own skills
      this.allSkills = currentUserId
        ? skills.filter(s => s.userId !== currentUserId)
        : skills;
      this.applyFilter();
    });
  }

  applyFilter() {
    const query = (this.searchControl.value || '').toLowerCase();
    this.skills = this.allSkills.filter(s => {
      const matchesQuery = !query ||
        s.name.toLowerCase().includes(query) ||
        (s.category || '').toLowerCase().includes(query) ||
        (s.description || '').toLowerCase().includes(query);
      const matchesCat = !this.selectedCategory || s.category === this.selectedCategory;
      return matchesQuery && matchesCat;
    });
  }

  selectCategory(category: string) {
    if (this.selectedCategory === category) {
      this.selectedCategory = null;
    } else {
      this.selectedCategory = category;
    }
    this.applyFilter();
  }

  openBookingDialog(skill: SkillDTO) {
    this.selectedSkillForTutors = skill;
    this.loadingTutors = true;
    this.tutors = [];

    this.skillService.getTutorsBySkill(skill.id).subscribe({
      next: (tutors) => {
        this.tutors = tutors;
        this.loadingTutors = false;
        if (tutors.length === 0) {
          alert("No tutors available for this skill yet.");
        }
      },
      error: (err) => {
        console.error('Error fetching tutors', err);
        this.loadingTutors = false;
      }
    });
  }

  selectTutorAndBook(tutor: TutorDTO) {
    if (!this.selectedSkillForTutors) return;

    const dialogRef = this.dialog.open(BookSessionDialogComponent, {
      width: '500px',
      data: {
        skill: this.selectedSkillForTutors,
        teacherId: tutor.userId,
        teacherName: tutor.fullName
      }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result?.success) {
        // Handle success (maybe refresh list or show toast)
        this.selectedSkillForTutors = null;
      }
    });
  }

  closeTutorSelection() {
    this.selectedSkillForTutors = null;
    this.tutors = [];
  }
}
