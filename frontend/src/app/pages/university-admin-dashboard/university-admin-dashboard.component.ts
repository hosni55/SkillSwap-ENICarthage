import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Users, CheckCircle, Clock, BarChart3, Settings, LogOut, ShieldCheck, Mail, Hash, UserCheck, AlertCircle, Calendar, GraduationCap } from 'lucide-angular';
import { UserService, UserDTO } from '../../services/user.service';
import { AuthService } from '../../services/auth/auth.service';
import { SessionService, SessionDTO } from '../../services/session.service';
import { StatsService } from '../../services/stats.service';

import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-university-admin-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        LucideAngularModule,
        TranslateModule
    ],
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
        totalStudents: 1250,
        pendingApprovals: 0,
        pendingModerations: 0,
        activeSessions: 45
    };

    constructor(
        private userService: UserService,
        private authService: AuthService,
        private sessionService: SessionService,
        private statsService: StatsService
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
        this.statsService.getAdminStats().subscribe({
            next: (data) => {
                this.stats.totalStudents = data.totalStudents;
                this.stats.activeSessions = data.activeSessions;
                // Approvals and Moderations are handled by their own load methods for better reactive updates
            },
            error: (err) => console.error('Error loading admin stats', err)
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
