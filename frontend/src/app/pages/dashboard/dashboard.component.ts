import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Search, Award, Clock, Calendar, Filter, ArrowUpRight, CheckCircle, TrendingUp, Plus, LayoutGrid, BookOpen, GraduationCap, Trophy, Sparkles } from 'lucide-angular';
import { AuthService } from '../../services/auth/auth.service';
import { UserService, UserDTO } from '../../services/user.service';
import { SessionService, SessionDTO } from '../../services/session.service';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';
import { AIService } from '../../services/ai.service';
import { Observable } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { BookingModalComponent } from '../../components/booking-modal/booking-modal.component';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    TranslateModule,
    LucideAngularModule,
    BookingModalComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  user: any;
  upcomingSessions: SessionDTO[] = [];
  availableSkills: SkillDTO[] = [];
  recommendedSkills: SkillDTO[] = [];
  selectedSkill: SkillDTO | null = null;
  isBookingModalOpen = false;

  constructor(
    private sessionService: SessionService,
    private skillService: SkillService,
    private userService: UserService,
    private authService: AuthService,
    private aiService: AIService,
    private toastService: ToastService
  ) {
    this.authService.currentUserSubject.subscribe(user => {
      this.user = user;
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
    this.loadUpcomingSessions();
    this.loadAvailableSkills();
    this.loadRecommendedSkills();
  }

  loadUserProfile() {
    this.userService.getCurrentUser().subscribe({
      next: (user) => {
        this.user = user;
        if (this.user.role === 'UNIVERSITY_ADMIN' && this.user.universityId) {
          this.loadAdminData();
        }
      },
      error: (err) => console.error('Failed to load user profile', err)
    });
  }

  pendingUsers: UserDTO[] = [];
  sessionsToModerate: SessionDTO[] = [];

  loadAdminData() {
    this.userService.getPendingUsers().subscribe({
      next: (users) => this.pendingUsers = users,
      error: (err) => console.error('Error loading pending users', err)
    });

    this.sessionService.getModerationQueue().subscribe({
      next: (sessions) => this.sessionsToModerate = sessions,
      error: (err) => console.error('Error loading moderation queue', err)
    });
  }

  approveUser(userId: number) {
    this.userService.verifyUser(userId).subscribe({
      next: () => this.loadAdminData(),
      error: (err) => console.error(err)
    });
  }

  approveSession(sessionId: number) {
    this.sessionService.approveSession(sessionId).subscribe({
      next: () => this.loadAdminData(),
      error: (err) => console.error(err)
    });
  }

  loadUpcomingSessions() {
    this.sessionService.getMySessions().subscribe({
      next: (sessions) => this.upcomingSessions = sessions,
      error: (err) => console.error('Failed to load sessions', err)
    });
  }

  loadAvailableSkills() {
    this.skillService.getAllApprovedTeachSkills().subscribe({
      next: (skills) => {
        // Filter out skills taught by current user
        this.availableSkills = skills.filter(s => s.userId !== this.user?.userId && s.userId !== this.user?.id);
      },
      error: (err) => console.error('Failed to load available skills', err)
    });
  }

  openBookingModal(skill: SkillDTO) {
    this.selectedSkill = skill;
    this.isBookingModalOpen = true;
  }

  closeBookingModal() {
    this.isBookingModalOpen = false;
  }

  loadRecommendedSkills() {
    this.skillService.getRecommendedSkills().subscribe({
      next: (skills) => this.recommendedSkills = skills,
      error: (err) => console.error('Failed to load recommended skills', err)
    });
  }

  confirmBooking() {
    this.isBookingModalOpen = false;
    this.toastService.showToast('success', 'Session Booked!', 'Your session has been confirmed. Check your email for details.');
  }
}
