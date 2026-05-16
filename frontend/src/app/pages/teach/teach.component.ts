import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { SkillService, UserSkillRequest, SkillDTO } from '../../services/skill/skill.service';
import { AuthService } from '../../services/auth/auth.service';
import { SessionService, SessionRequest } from '../../services/session.service';
import { LucideAngularModule, GraduationCap, Rocket, Zap, CalendarDays, Timer, Users2, ArrowRightCircle, ShieldCheck, ShieldAlert, Sparkles, Send, Sprout, TrendingUp, Trophy, Globe, MapPin } from 'lucide-angular';

@Component({
    selector: 'app-teach',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    templateUrl: './teach.component.html',
    styleUrls: ['./teach.component.scss']
})
export class TeachComponent implements OnInit {
    // Premium High-End Icons
    GraduationCap = GraduationCap;
    Rocket = Rocket;
    Zap = Zap;
    CalendarDays = CalendarDays;
    Timer = Timer;
    Users2 = Users2;
    ArrowRightCircle = ArrowRightCircle;
    ShieldCheck = ShieldCheck;
    ShieldAlert = ShieldAlert;
    Sparkles = Sparkles;
    Send = Send;
    Globe = Globe;
    MapPin = MapPin;

    activeTab: 'ADD_SKILL' | 'POST_SESSION' = 'POST_SESSION';
    
    // Add Skill Form fields
    skillName = '';
    category = 'Programming';
    proficiency = '';
    description = '';
    credits = 1;
    loading = false;

    // Post Session Form fields
    myApprovedSkills: SkillDTO[] = [];
    selectedSkillId: number | null = null;
    sessionDate = '';
    sessionTime = '';
    sessionDuration = 60;
    sessionMaxParticipants = 1;
    sessionMode: 'ONLINE' | 'IN_PERSON' = 'ONLINE';
    sessionNote = '';

    levels = [
        { name: 'Beginner', icon: Sprout },
        { name: 'Intermediate', icon: TrendingUp },
        { name: 'Advanced', icon: Rocket },
        { name: 'Expert', icon: Trophy }
    ];

    constructor(
        private toastService: ToastService,
        private router: Router,
        private skillService: SkillService,
        private authService: AuthService,
        private sessionService: SessionService
    ) { }

    ngOnInit() {
        this.loadMySkills();
    }

    loadMySkills() {
        const currentUser = this.authService.currentUserValue;
        if (currentUser && currentUser.userId) {
            this.skillService.getUserTeachSkills(currentUser.userId).subscribe({
                next: (skills) => {
                    this.myApprovedSkills = skills.filter(s => s.moderationStatus === 'APPROVED');
                    if (this.myApprovedSkills.length === 0) {
                        this.activeTab = 'ADD_SKILL';
                    }
                }
            });
        }
    }

    selectProficiency(level: string) {
        this.proficiency = level;
    }

    addSkill() {
        if (!this.skillName || !this.proficiency) {
            this.toastService.showToast('warning', 'Missing Fields', 'Please fill in all required fields.');
            return;
        }

        const currentUser = this.authService.currentUserValue;
        if (!currentUser || !currentUser.userId) return;

        this.loading = true;

        const request: UserSkillRequest = {
            userId: currentUser.userId,
            skillName: this.skillName,
            category: this.category,
            proficiencyLevel: this.proficiency.toUpperCase(),
            description: this.description,
            hourlyRateCredits: this.credits
        };

        this.skillService.addTeachSkill(request).subscribe({
            next: () => {
                this.loading = false;
                this.toastService.showToast('success', 'Skill Submitted', 'Your request has been sent for moderation.');
                this.skillName = '';
                this.proficiency = '';
                this.description = '';
            },
            error: (err) => {
                this.loading = false;
                this.toastService.showToast('error', 'Error', 'Failed to submit skill request.');
            }
        });
    }

    postSession() {
        if (!this.selectedSkillId || !this.sessionDate || !this.sessionTime) {
            this.toastService.showToast('warning', 'Incomplete', 'Please pick a skill and set the time.');
            return;
        }

        const scheduledTime = `${this.sessionDate}T${this.sessionTime}:00`;
        const currentUser = this.authService.currentUserValue;
        if (!currentUser || !currentUser.userId) return;

        const request: SessionRequest = {
            teacherId: currentUser.userId,
            skillId: this.selectedSkillId,
            scheduledTime: scheduledTime,
            durationMinutes: this.sessionDuration,
            mode: this.sessionMode,
            maxParticipants: this.sessionMaxParticipants,
            note: this.sessionNote
        };

        this.loading = true;
        this.sessionService.createSession(request).subscribe({
            next: () => {
                this.loading = false;
                this.toastService.showToast('success', 'Offer Posted!', 'Your session is now live on the marketplace.');
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.loading = false;
                this.toastService.showToast('error', 'Limit Reached', 'Could not post offer. Check your current sessions.');
            }
        });
    }
}
