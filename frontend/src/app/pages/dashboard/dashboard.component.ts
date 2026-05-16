import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { LucideAngularModule, Search, Award, Clock, Calendar, Filter, ArrowUpRight, CheckCircle, TrendingUp, Plus, LayoutGrid, BookOpen, GraduationCap, Trophy, Sparkles, Target, Zap, Rocket, ShieldCheck, Coins, User, MessageSquare, Wind, Star, Users, Shield } from 'lucide-angular';
import { AuthService } from '../../services/auth/auth.service';
import { UserService, UserDTO } from '../../services/user.service';
import { SessionService, SessionDTO } from '../../services/session.service';
import { SkillService, SkillDTO } from '../../services/skill/skill.service';

import { Observable } from 'rxjs';
import { BookingModalComponent } from '../../components/booking-modal/booking-modal.component';
import { ToastService } from '../../services/toast/toast.service';
import { ChatService } from '../../core/services/chat.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule,
    BookingModalComponent,
    ReactiveFormsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  user: any;
  upcomingSessions: SessionDTO[] = [];
  allSkills: SkillDTO[] = [];
  availableSkills: SkillDTO[] = [];
  recommendedSkills: SkillDTO[] = [];
  selectedSkill: SkillDTO | null = null;
  isBookingModalOpen = false;

  searchControl = new FormControl('');
  selectedCategory: string = 'ALL';
  categories = ['ALL', 'PROGRAMMING', 'EMBEDDED', 'DESIGN', 'LANGUAGES'];
  
  // Premium Icons for Template
  Target = Target;
  Zap = Zap;
  Rocket = Rocket;
  ShieldCheck = ShieldCheck;
  TrendingUp = TrendingUp;
  Plus = Plus;
  Search = Search;
  Filter = Filter;
  Sparkles = Sparkles;
  Award = Award;
  Calendar = Calendar;
  Clock = Clock;
  ArrowUpRight = ArrowUpRight;
  Coins = Coins;
  MessageSquare = MessageSquare;
  Wind = Wind;
  GraduationCap = GraduationCap;
  BookOpen = BookOpen;
  Star = Star;
  Users = Users;
  User = User;
  Shield = Shield;

  unreadCounts: { [key: number]: number } = {};
  private chatSubscription: Subscription | null = null;

  constructor(
    private sessionService: SessionService,
    private skillService: SkillService,
    private userService: UserService,
    private authService: AuthService,

    private toastService: ToastService,
    private chatService: ChatService,
    public router: Router
  ) {
    this.authService.currentUserSubject.subscribe(user => {
      this.user = user;
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
    this.loadUpcomingSessions();
    this.loadExploreSessions();
    this.loadAvailableSkills();
    this.loadRecommendedSkills();

    // Connect to WebSocket if user is logged in
    const currentUser = this.authService.getUser();
    if (currentUser && currentUser.userId) {
      this.chatService.connect(currentUser.userId);
      this.subscribeToMessages();
    }

    this.searchControl.valueChanges.subscribe(() => {
      this.filterSkills();
    });
  }

  private subscribeToMessages() {
    this.chatSubscription = this.chatService.messages$.subscribe(msg => {
      const currentUserId = this.authService.getUser()?.userId;
      const isFromMe = msg.senderId === currentUserId;
      
      if (!isFromMe && msg.sessionId) {
        this.unreadCounts[msg.sessionId] = (this.unreadCounts[msg.sessionId] || 0) + 1;
        this.unreadCounts = { ...this.unreadCounts };
        this.toastService.showToast('info', 'New Message', 'You have a new message in your sessions.');
      }
    });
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
      next: (mySessions) => {
        // Personal committed sessions
        const committed = mySessions.filter(s => s.status === 'ACCEPTED' || s.status === 'CONFIRMED' || s.status === 'SCHEDULED' || (s.isTeacher && s.status === 'PUBLISHED'));
        
        // Add all other publicly available offers from the marketplace
        this.sessionService.getExploreSessions().subscribe({
          next: (exploreSessions) => {
            const publicOffers = exploreSessions.filter(s => s.status === 'PUBLISHED' && !s.isTeacher);
            // Deduplicate and combine
            const combined = [...committed];
            publicOffers.forEach(offer => {
              if (!combined.some(c => c.id === offer.id)) {
                combined.push(offer);
              }
            });
            // Sort by time
            this.upcomingSessions = combined.sort((a, b) => 
              new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime()
            );
          }
        });
      },
      error: (err) => console.error('Failed to load sessions', err)
    });
  }

  exploreSessions: SessionDTO[] = [];
  loadExploreSessions() {
    this.sessionService.getExploreSessions().subscribe({
      next: (sessions) => {
        // Filter out sessions where current user is already the teacher or already joined
        const currentUserId = this.authService.getUser()?.userId;
        this.exploreSessions = sessions.filter(s => 
          s.teacherId !== currentUserId && 
          s.learnerId !== currentUserId
        );
      },
      error: (err) => console.error('Failed to load explore sessions', err)
    });
  }

  requestToJoin(offer: SessionDTO) {
    // Navigate to chat with tutor, pre-filling a session request message
    const date = offer.scheduledTime ? new Date(offer.scheduledTime).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'a scheduled date';
    const time = offer.scheduledTime ? new Date(offer.scheduledTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
    const prefillMsg = `Bonjour ! Je suis intéressé(e) par votre session "${offer.skillTitle}" prévue le ${date} à ${time}. Seriez-vous disponible pour me l'enseigner ?`;
    this.router.navigate(['/chat'], {
      queryParams: {
        userId: offer.teacherId,
        message: prefillMsg
      }
    });
  }

  loadAvailableSkills() {
    this.skillService.getAllApprovedTeachSkills().subscribe({
      next: (skills) => {
        // Filter out skills taught by current user
        this.allSkills = skills.filter(s => s.userId !== this.user?.userId && s.userId !== this.user?.id);
        this.filterSkills();
      },
      error: (err) => console.error('Failed to load available skills', err)
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterSkills();
  }

  filterSkills() {
    const searchTerm = this.searchControl.value?.toLowerCase() || '';

    this.availableSkills = this.allSkills.filter(skill => {
      const matchesSearch = skill.name.toLowerCase().includes(searchTerm) ||
                          skill.description?.toLowerCase().includes(searchTerm) ||
                          skill.category.toLowerCase().includes(searchTerm);

      const matchesCategory = this.selectedCategory === 'ALL' ||
                            skill.category.toUpperCase() === this.selectedCategory;

      return matchesSearch && matchesCategory;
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
