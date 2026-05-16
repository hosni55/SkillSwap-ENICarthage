import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Users, CheckCircle, Clock, BarChart3, Settings, LogOut, ShieldCheck, Mail, Hash, UserCheck, AlertCircle, Calendar, GraduationCap } from 'lucide-angular';
import { UserService, UserDTO } from '../../services/user.service';
import { AuthService } from '../../services/auth/auth.service';
import { SessionService, SessionDTO } from '../../services/session.service';
import { StatsService } from '../../services/stats.service';
import { SkillService } from '../../services/skill/skill.service';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-university-admin-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        LucideAngularModule],
    templateUrl: './university-admin-dashboard.component.html',
    styleUrl: './university-admin-dashboard.component.scss'
})
export class UniversityAdminDashboardComponent implements OnInit {
    readonly Users = Users;
    readonly CheckCircle = CheckCircle;
    readonly Clock = Clock;
    readonly BarChart3 = BarChart3;
    readonly Settings = Settings;
    readonly LogOut = LogOut;
    readonly ShieldCheck = ShieldCheck;
    readonly Mail = Mail;
    readonly Hash = Hash;
    readonly UserCheck = UserCheck;
    readonly AlertCircle = AlertCircle;
    readonly Calendar = Calendar;
    readonly GraduationCap = GraduationCap;

    pendingUsers: UserDTO[] = [];
    sessionsToModerate: SessionDTO[] = [];
    universityId?: number;
    stats = {
        totalStudents: 0,
        pendingApprovals: 0,
        pendingModerations: 0,
        publishedSkills: 0,
        activeSessions: 0
    };

    constructor(
        private userService: UserService,
        private authService: AuthService,
        private sessionService: SessionService,
        private statsService: StatsService,
        private skillService: SkillService
    ) { }

    ngOnInit(): void {
        const currentUser = this.authService.currentUserValue;
        if (currentUser && currentUser.universityId) {
            this.universityId = currentUser.universityId;
            this.loadPendingUsers();
            this.loadModerationQueue();
            this.loadDashboardStats();
        }
    }

    loadDashboardStats() {
        forkJoin({
            users: this.userService.getUsers(),
            skills: this.skillService.getAllApprovedTeachSkills(),
            moderation: this.sessionService.getModerationQueue(),
            pending: this.userService.getPendingUsers()
        }).subscribe({
            next: (data) => {
                // Total verified students ONLY (filtering out admins/owners)
                this.stats.totalStudents = data.users.filter((u: UserDTO) => {
                    const uName = (u.fullName || '').toLowerCase();
                    const uEmail = (u.email || '').toLowerCase();
                    const uRole = (u.role || '').toUpperCase();
                    
                    const isStudent = uRole === 'STUDENT' || uEmail.includes('@enicar');
                    const isNotAdmin = !uName.includes('admin') && !uName.includes('owner') && uRole !== 'ADMIN';
                    
                    return u.accountStatus === 'ACTIVE' && isStudent && isNotAdmin;
                }).length;
                
                this.stats.publishedSkills = data.skills.length;
                this.stats.pendingApprovals = data.pending.length;
                this.stats.pendingModerations = data.moderation.length;
                this.stats.activeSessions = data.moderation.length; 
            },
            error: (err) => console.error('Error loading dynamic admin stats', err)
        });
    }

    loadPendingUsers() {
        this.userService.getPendingUsers().subscribe({
            next: (users) => {
                this.pendingUsers = users;
                this.stats.pendingApprovals = users.length;
            },
            error: (err) => {
                console.error('Error loading pending users', err);
            }
        });
    }

    approveUser(userId: number) {
        this.userService.verifyUser(userId).subscribe({
            next: () => {
                this.loadPendingUsers();
            },
            error: (err) => {
                console.error(err);
            }
        });
    }

    loadModerationQueue() {
        this.sessionService.getModerationQueue().subscribe({
            next: (sessions) => {
                this.sessionsToModerate = sessions;
                this.stats.pendingModerations = sessions.length;
            },
            error: (err) => console.error('Error loading moderation queue', err)
        });
    }

    approveSession(sessionId: number) {
        this.sessionService.approveSession(sessionId).subscribe({
            next: () => this.loadModerationQueue(),
            error: (err) => console.error('Error approving session', err)
        });
    }

    rejectSession(sessionId: number) {
        const reason = prompt('Raison du rejet :');
        if (reason) {
            this.sessionService.rejectSession(sessionId, reason).subscribe({
                next: () => this.loadModerationQueue(),
                error: (err) => console.error('Error rejecting session', err)
            });
        }
    }

    logout() {
        this.authService.logout();
    }
}
