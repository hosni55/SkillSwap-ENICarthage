import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SessionService, SessionDTO } from '../../services/session.service';

@Component({
    selector: 'app-sessions',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="min-h-screen bg-gray-50 pt-20">
        <div class="max-w-6xl mx-auto px-6 py-12">
            <div class="mb-8">
                <h1 class="text-4xl font-black text-gray-900 mb-2">📅 My Sessions</h1>
                <p class="text-gray-600">Manage your upcoming and past learning sessions</p>
            </div>

            <!-- Tabs -->
            <div class="bg-white rounded-xl p-2 inline-flex mb-8 shadow-md gap-1">
                <button (click)="activeTab = 'upcoming'"
                    [class.bg-enicar-blue]="activeTab === 'upcoming'"
                    [class.text-white]="activeTab === 'upcoming'"
                    [class.text-gray-600]="activeTab !== 'upcoming'"
                    class="px-6 py-3 rounded-lg font-bold transition">
                    Upcoming ({{upcomingSessions.length}})
                </button>
                <button (click)="activeTab = 'past'"
                    [class.bg-enicar-blue]="activeTab === 'past'"
                    [class.text-white]="activeTab === 'past'"
                    [class.text-gray-600]="activeTab !== 'past'"
                    class="px-6 py-3 rounded-lg font-bold transition">
                    Past ({{pastSessions.length}})
                </button>
                <button (click)="activeTab = 'teaching'"
                    [class.bg-enicar-blue]="activeTab === 'teaching'"
                    [class.text-white]="activeTab === 'teaching'"
                    [class.text-gray-600]="activeTab !== 'teaching'"
                    class="px-6 py-3 rounded-lg font-bold transition">
                    Teaching ({{teachingSessions.length}})
                </button>
            </div>

            <!-- Loading -->
            <div *ngIf="loading" class="text-center py-20">
                <div class="text-5xl mb-4 animate-bounce">⏳</div>
                <p class="text-gray-500 font-medium">Loading your sessions...</p>
            </div>

            <!-- Upcoming Sessions -->
            <div *ngIf="!loading && activeTab === 'upcoming'" class="space-y-6 animate-fade-in">
                <div *ngFor="let session of upcomingSessions"
                    class="bg-white rounded-2xl p-6 shadow-md border-2 border-gray-100 hover:border-enicar-blue transition">
                    <div class="flex items-start justify-between mb-6">
                        <div class="flex items-start space-x-4">
                            <div class="w-16 h-16 gradient-enicar rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                                {{(session.skillTitle || 'S').substring(0, 1).toUpperCase()}}
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-gray-900 mb-1">{{session.skillTitle}}</h3>
                                <p class="text-gray-600 mb-3">with {{session.teacherName}}</p>
                                <div class="flex flex-wrap gap-4 text-sm text-gray-600">
                                    <span class="flex items-center"><span class="mr-1">📅</span> {{session.scheduledTime | date:'mediumDate'}}</span>
                                    <span *ngIf="session.durationMinutes" class="flex items-center"><span class="mr-1">⏱️</span> {{session.durationMinutes}} min</span>
                                    <span *ngIf="session.mode" class="flex items-center"><span class="mr-1">💻</span> {{session.mode}}</span>
                                    <span *ngIf="session.creditCost" class="flex items-center"><span class="mr-1">💰</span> {{session.creditCost}} credits</span>
                                </div>
                            </div>
                        </div>
                        <span class="px-4 py-2 rounded-full text-sm font-bold"
                            [class.bg-green-100]="session.status === 'APPROVED'"
                            [class.text-green-700]="session.status === 'APPROVED'"
                            [class.bg-yellow-100]="session.status === 'PENDING'"
                            [class.text-yellow-700]="session.status === 'PENDING'"
                            [class.bg-blue-100]="session.status === 'CONFIRMED'"
                            [class.text-blue-700]="session.status === 'CONFIRMED'">
                            {{session.status}}
                        </span>
                    </div>
                    <div class="flex space-x-3">
                        <button class="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition">💬 Message</button>
                        <button class="flex-1 px-6 py-3 gradient-enicar text-white font-bold rounded-xl hover:shadow-lg transition">🎥 Join Session</button>
                    </div>
                </div>

                <div *ngIf="upcomingSessions.length === 0" class="text-center py-20 bg-white rounded-2xl shadow-md border-2 border-dashed border-gray-200">
                    <div class="text-5xl mb-4">📭</div>
                    <h3 class="text-xl font-bold text-gray-700 mb-2">No upcoming sessions</h3>
                    <p class="text-gray-500">Browse skills and book a session to get started!</p>
                </div>
            </div>

            <!-- Past Sessions -->
            <div *ngIf="!loading && activeTab === 'past'" class="space-y-6 animate-fade-in">
                <div *ngFor="let session of pastSessions"
                    class="bg-white rounded-2xl p-6 shadow-md border-2 border-gray-100">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex items-start space-x-4">
                            <div class="w-16 h-16 gradient-enicar rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md opacity-80">
                                {{(session.skillTitle || 'S').substring(0, 1).toUpperCase()}}
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-gray-900 mb-1">{{session.skillTitle}}</h3>
                                <p class="text-gray-600 mb-3">with {{session.teacherName}}</p>
                                <div class="flex flex-wrap gap-4 text-sm text-gray-600">
                                    <span>📅 {{session.scheduledAt | date:'mediumDate'}}</span>
                                    <span *ngIf="session.durationMinutes">⏱️ {{session.durationMinutes}} min</span>
                                </div>
                            </div>
                        </div>
                        <span class="px-4 py-2 bg-gray-100 text-gray-700 font-bold rounded-full text-sm">✓ Completed</span>
                    </div>
                    <button class="w-full px-6 py-3 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition">📄 View Details</button>
                </div>

                <div *ngIf="pastSessions.length === 0" class="text-center py-20 bg-white rounded-2xl shadow-md border-2 border-dashed border-gray-200">
                    <div class="text-5xl mb-4">📚</div>
                    <h3 class="text-xl font-bold text-gray-700 mb-2">No past sessions yet</h3>
                    <p class="text-gray-500">Your completed sessions will appear here.</p>
                </div>
            </div>

            <!-- Teaching Sessions -->
            <div *ngIf="!loading && activeTab === 'teaching'" class="space-y-6 animate-fade-in">
                <div *ngFor="let session of teachingSessions"
                    class="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 shadow-md border-2 border-green-200">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex items-start space-x-4">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                                {{(session.skillTitle || 'T').substring(0, 1).toUpperCase()}}
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-gray-900 mb-1">Teaching: {{session.skillTitle}}</h3>
                                <p class="text-gray-600 mb-3">to {{session.learnerName || 'Student'}}</p>
                                <div class="flex flex-wrap gap-4 text-sm text-gray-600">
                                    <span>📅 {{session.scheduledAt | date:'mediumDate'}}</span>
                                    <span *ngIf="session.durationMinutes">🕐 {{session.durationMinutes}} min</span>
                                    <span *ngIf="session.creditCost">💰 +{{session.creditCost}} credits to earn</span>
                                </div>
                            </div>
                        </div>
                        <span class="px-4 py-2 bg-green-100 text-green-700 font-bold rounded-full text-sm">📚 Teaching</span>
                    </div>
                    <button class="w-full px-6 py-3 gradient-enicar text-white font-bold rounded-xl hover:shadow-lg transition">📝 Prepare Session</button>
                </div>

                <div *ngIf="teachingSessions.length === 0" class="text-center py-20 bg-white rounded-2xl shadow-md border-2 border-dashed border-gray-200">
                    <div class="text-5xl mb-4">🎓</div>
                    <h3 class="text-xl font-bold text-gray-700 mb-2">No teaching sessions yet</h3>
                    <p class="text-gray-500">Add a skill you can teach to start receiving bookings!</p>
                </div>
            </div>
        </div>
    </div>
  `
})
export class SessionsComponent implements OnInit {
    activeTab = 'upcoming';
    loading = true;
    allSessions: SessionDTO[] = [];
    upcomingSessions: SessionDTO[] = [];
    pastSessions: SessionDTO[] = [];
    teachingSessions: SessionDTO[] = [];

    constructor(private sessionService: SessionService) { }

    ngOnInit(): void {
        this.sessionService.getMySessions().subscribe({
            next: (sessions) => {
                this.allSessions = sessions;
                const now = new Date();
                this.upcomingSessions = sessions.filter(s =>
                    s.status !== 'COMPLETED' && s.status !== 'CANCELLED' &&
                    (!s.scheduledAt || new Date(s.scheduledAt) >= now)
                );
                this.pastSessions = sessions.filter(s =>
                    s.status === 'COMPLETED' ||
                    (s.scheduledAt && new Date(s.scheduledAt) < now)
                );
                this.teachingSessions = sessions.filter(s => s.isTeacher);
                this.loading = false;
            },
            error: (err) => {
                console.error('Failed to load sessions', err);
                this.loading = false;
            }
        });
    }
}
