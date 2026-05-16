import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Search, Book, Award, GraduationCap, Users, ArrowRight, Filter, SearchX, Plus, MoreHorizontal, ArrowUpRight, LayoutGrid, Zap, Rocket, ShieldCheck, Compass, Target, Star, Coins, X } from 'lucide-angular';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SkillService, SkillDTO, TutorDTO } from '../../services/skill/skill.service';
import { BookingModalComponent } from '../../components/booking-modal/booking-modal.component';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { AuthService } from '../../services/auth/auth.service';



@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    RouterModule,
    MatDialogModule, BookingModalComponent],
  templateUrl: './skill-list.component.html',
  styleUrl: './skill-list.component.scss'
})
export class SkillListComponent implements OnInit {
  // Premium Icons
  readonly Zap = Zap;
  readonly Rocket = Rocket;
  readonly ShieldCheck = ShieldCheck;
  readonly Award = Award;
  readonly Search = Search;
  readonly Compass = Compass;
  readonly Target = Target;
  readonly GraduationCap = GraduationCap;
  readonly Filter = Filter;
  readonly Grid = LayoutGrid;
  readonly Coins = Coins;
  readonly Star = Star;
  readonly ArrowRight = ArrowRight;
  readonly SearchX = SearchX;
  readonly LayoutGrid = LayoutGrid;
  readonly X = X;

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

  selectCategory(category: string | null) {
    if (category === null || this.selectedCategory === category) {
      this.selectedCategory = null;
    } else {
      this.selectedCategory = category;
    }
    this.applyFilter();
  }

  openBookingDialog(skill: SkillDTO & {skillId?: number}) {
    this.selectedSkillForTutors = skill;
    this.loadingTutors = true;
    this.tutors = [];

    const targetSkillId = skill.skillId || skill.id;

    this.skillService.getTutorsBySkill(targetSkillId).subscribe({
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

  selectedBookingSkill: any = null;
  isBookingModalOpen = false;

  selectTutorAndBook(tutor: TutorDTO) {
    if (!this.selectedSkillForTutors) return;

    this.selectedBookingSkill = {
      ...this.selectedSkillForTutors,
      userId: tutor.userId,
      userName: tutor.fullName
    };

    this.selectedSkillForTutors = null;
    this.tutors = [];
    this.isBookingModalOpen = true;
  }

  closeBookingModal() {
    this.isBookingModalOpen = false;
    this.selectedBookingSkill = null;
  }

  closeTutorSelection() {
    this.selectedSkillForTutors = null;
    this.tutors = [];
  }
}
