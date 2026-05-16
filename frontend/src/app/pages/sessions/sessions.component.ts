import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { SessionService, SessionDTO } from '../../services/session.service';

import { LucideAngularModule, CalendarDays, Timer, Video, MapPin, MessageSquare, Info, ArrowRight, BookOpen, Award, CheckCircle2, XCircle, User, MessageCircle, Send, X, Zap, Rocket, ShieldCheck } from 'lucide-angular';
import { ToastService } from '../../services/toast/toast.service';
import { ChatService } from '../../core/services/chat.service';
import { AuthService } from '../../services/auth/auth.service';
import { Message } from '../../core/models/message.model';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-sessions',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, FormsModule],
    templateUrl: './sessions.component.html',
    styleUrls: ['./sessions.component.scss']
})
export class SessionsComponent implements OnInit, OnDestroy {
    // Premium High-End Icons
    Calendar = CalendarDays;
    Clock = Timer;
    Video = Video;
    MapPin = MapPin;
    MessageSquare = MessageSquare;
    Info = Info;
    ArrowRight = ArrowRight;
    BookOpen = BookOpen;
    Award = Award;
    CheckCircle = CheckCircle2;
    XCircle = XCircle;
    User = User;
    MessageCircle = MessageCircle;
    Send = Send;
    X = X;
    Zap = Zap;
    Rocket = Rocket;
    ShieldCheck = ShieldCheck;
    
    // Chat State
    showChatDrawer = false;
    selectedChatPartner: { id: number, name: string, sessionId: number, note?: string, profilePic?: string } | null = null;
    unreadCounts: { [key: number]: number } = {};
    chatMessages: Message[] = [];
    newMessage = '';
    currentUser: any;
    private chatSubscription: Subscription | null = null;

    activeTab: 'LEARNING' | 'TEACHING' = 'LEARNING';
    currentFilter = 'ALL';
    filterOptions = ['ALL', 'PENDING', 'ACCEPTED', 'COMPLETED', 'CANCELLED'];
    isLoading = true;
    
    learningSessions: SessionDTO[] = [];
    teachingSessions: SessionDTO[] = [];

    constructor(
        private sessionService: SessionService,
        private toastService: ToastService,
        private chatService: ChatService,
        private authService: AuthService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        try {
            this.currentUser = this.authService.getUser();
            if (this.currentUser && this.currentUser.userId) {
                this.chatService.connect(this.currentUser.userId);
                this.subscribeToMessages();
            }
        } catch (e) {
            console.error('Chat connection failed during init', e);
        }
        this.loadSessions();
        this.checkQueryParams();
    }

    private checkQueryParams(): void {
        this.route.queryParams.subscribe(params => {
            const sessionId = params['sessionId'];
            if (sessionId) {
                // Wait for sessions to load before opening
                const checkInterval = setInterval(() => {
                    const allSessions = [...this.learningSessions, ...this.teachingSessions];
                    const targetSession = allSessions.find(s => s.id === Number(sessionId));
                    if (targetSession) {
                        this.openChat(targetSession);
                        clearInterval(checkInterval);
                    }
                }, 100);
                // Safety timeout after 5 seconds
                setTimeout(() => clearInterval(checkInterval), 5000);
            }
        });
    }

    ngOnDestroy(): void {
        if (this.chatSubscription) {
            this.chatSubscription.unsubscribe();
        }
        // Don't disconnect global chat service if we want notifications, 
        // but we can at least unsubscribe our local listener.
    }

    private subscribeToMessages(): void {
        this.chatService.unreadCounts$.subscribe(counts => {
            this.unreadCounts = counts;
        });

        if (this.chatSubscription) this.chatSubscription.unsubscribe();
        this.chatSubscription = this.chatService.messages$.subscribe(msg => {
            const isFromMe = msg.senderId === this.currentUser?.userId;
            
            if (this.selectedChatPartner && msg.senderId === this.selectedChatPartner.id) {
                // If the chat with THIS sender is currently open
                this.chatMessages.push(msg);
                this.scrollToBottom();
            } else {
                // Background message
                if (!isFromMe) {
                    this.chatService.incrementUnreadCount(msg.senderId);
                    this.toastService.showToast('info', 'New Message', `You have a new message from one of your partners.`);
                }
            }
        });
    }

    loadSessions(): void {
        this.isLoading = true;
        this.sessionService.getMySessions().subscribe({
            next: (sessions) => {
                this.learningSessions = sessions.filter(s => !s.isTeacher);
                this.teachingSessions = sessions.filter(s => s.isTeacher);
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Failed to load sessions', err);
                this.toastService.showToast('error', 'Error', 'Failed to load sessions.');
                this.isLoading = false;
            }
        });
    }

    getFilteredSessions(): SessionDTO[] {
        const sessions = this.activeTab === 'LEARNING' ? this.learningSessions : this.teachingSessions;
        let filtered = sessions;

        if (this.currentFilter !== 'ALL') {
            filtered = sessions.filter(s => {
                const status = s.status ? s.status.toUpperCase() : '';
                if (this.currentFilter === 'PENDING') {
                    return status === 'PENDING' || status === 'AWAITING_MODERATION';
                }
                if (this.currentFilter === 'ACCEPTED') {
                    return status === 'ACCEPTED' || status === 'APPROVED' || status === 'CONFIRMED' || status === 'IN_PROGRESS';
                }
                if (this.currentFilter === 'CANCELLED') {
                    return status === 'CANCELLED' || status === 'REJECTED';
                }
                return status === this.currentFilter;
            });
        }

        // Professional Sorting: Pending first, then Accepted, then others, and most recent first
        return filtered.sort((a, b) => {
            const priority: { [key: string]: number } = {
                'PENDING': 1,
                'AWAITING_MODERATION': 1,
                'ACCEPTED': 2,
                'APPROVED': 2,
                'CONFIRMED': 2,
                'IN_PROGRESS': 3,
                'COMPLETED': 4,
                'CANCELLED': 5,
                'REJECTED': 5
            };
            
            const pA = priority[a.status?.toUpperCase() || ''] || 99;
            const pB = priority[b.status?.toUpperCase() || ''] || 99;
            
            if (pA !== pB) return pA - pB;
            return new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime();
        });
    }

    updateStatus(session: SessionDTO, status: string): void {
        this.sessionService.updateStatus(session.id, status).subscribe({
            next: () => {
                const action = status === 'CANCELLED' ? 'cancelled' : 'updated';
                this.toastService.showToast('success', 'Success', `Session has been ${action}.`);
                this.loadSessions();
            },
            error: (err) => {
                console.error('Update Failed', err);
                this.toastService.showToast('error', 'Error', 'Action could not be completed.');
            }
        });
    }

    cancelSession(session: SessionDTO): void {
        if (confirm('Are you sure you want to cancel this session? This will refund the credits if already paid.')) {
            this.updateStatus(session, 'CANCELLED');
        }
    }

    completeSession(session: SessionDTO): void {
        this.sessionService.completeSession(session.id).subscribe({
            next: () => {
                this.toastService.showToast('success', 'Bravo!', 'Session marked as completed.');
                this.loadSessions();
            },
            error: (err) => this.toastService.showToast('error', 'Failed', 'Operation failed.')
        });
    }

    showRatingModal = false;
    ratingSession: SessionDTO | null = null;
    ratingScore = 5;
    ratingComment = '';

    openRatingModal(session: SessionDTO): void {
        this.ratingSession = session;
        this.showRatingModal = true;
    }

    submitRating(): void {
        if (!this.ratingSession) return;
        this.sessionService.submitRating(this.ratingSession.id, this.ratingScore, this.ratingComment).subscribe({
            next: () => {
                this.toastService.showToast('success', 'Thank You!', 'Your rating has been submitted.');
                this.showRatingModal = false;
                this.ratingSession = null;
            },
            error: (err) => this.toastService.showToast('error', 'Error', 'Failed to submit rating.')
        });
    }

    viewStudentProfile(userId: number): void {
        this.router.navigate(['/profile', userId]);
    }

    openChat(session: SessionDTO): void {
        const partnerId = this.activeTab === 'LEARNING' ? session.teacherId : session.learnerId;
        const partnerName = this.activeTab === 'LEARNING' ? session.teacherName : session.learnerName;
        const partnerPic = this.activeTab === 'LEARNING' ? session.teacherProfilePic : session.learnerProfilePic;
        
        this.selectedChatPartner = { 
            id: partnerId, 
            name: partnerName,
            sessionId: session.id,
            note: session.description,
            profilePic: partnerPic
        };
        
        // Reset unread counts via global service (Professional: User based)
        this.chatService.resetUnreadCount(partnerId);
        
        this.showChatDrawer = true;
        this.loadChatHistory(session.id);
    }

    loadChatHistory(sessionId: number): void {
        this.chatService.getChatHistory(sessionId).subscribe(history => {
            this.chatMessages = history;
            this.scrollToBottom();
        });
    }

    sendMessage(): void {
        if (!this.newMessage.trim() || !this.selectedChatPartner) return;

        const message: Message = {
            senderId: this.currentUser.userId,
            receiverId: this.selectedChatPartner.id,
            sessionId: this.selectedChatPartner.sessionId,
            content: this.newMessage.trim(),
            timestamp: new Date().toISOString()
        };

        this.chatService.sendMessage(message);
        this.chatMessages.push(message);
        this.newMessage = '';
        this.scrollToBottom();
    }

    closeChat(): void {
        this.showChatDrawer = false;
        this.selectedChatPartner = null;
        this.chatMessages = [];
    }

    private scrollToBottom(): void {
        setTimeout(() => {
            const container = document.querySelector('.chat-messages-container');
            if (container) container.scrollTop = container.scrollHeight;
        }, 100);
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'PENDING':
            case 'AWAITING_MODERATION': return 'bg-blue-50 text-[#0052A5] border border-blue-100';
            case 'ACCEPTED':
            case 'APPROVED':
            case 'CONFIRMED':
            case 'IN_PROGRESS': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            case 'COMPLETED': return 'bg-slate-50 text-slate-500 border border-slate-100';
            case 'CANCELLED':
            case 'REJECTED': return 'bg-red-50 text-red-600 border border-red-100';
            default: return 'bg-gray-50 text-gray-400';
        }
    }
}
