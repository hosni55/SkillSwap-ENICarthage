import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SessionRequest {
    teacherId: number;
    skillId: number;
    scheduledTime: string; // ISO string
    durationMinutes: number;
    mode: 'ONLINE' | 'IN_PERSON';
    maxParticipants?: number;
    note?: string;
}

export interface SessionDTO {
    id: number;
    teacherId: number;
    teacherName: string;
    learnerId: number;
    learnerName: string;
    skillId: number;
    skillTitle: string;
    scheduledTime: string;
    scheduledAt?: string;
    durationMinutes: number;
    status: string;
    mode: string;
    note?: string;
    description?: string;
    meetingLink?: string;
    creditCost?: number;
    isTeacher?: boolean;
    teacherProfilePic?: string;
    learnerProfilePic?: string;
}

@Injectable({
    providedIn: 'root'
})
export class SessionService {

    private apiUrl = `${environment.apiUrl}/sessions`;

    constructor(private http: HttpClient) { }

    createSession(request: SessionRequest): Observable<number> {
        return this.http.post<number>(this.apiUrl, request);
    }

    getMySessions(): Observable<SessionDTO[]> {
        return this.http.get<SessionDTO[]>(this.apiUrl);
    }

    updateStatus(id: number, status: string): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/${id}/status`, null, { params: { status } });
    }

    getModerationQueue(): Observable<SessionDTO[]> {
        return this.http.get<SessionDTO[]>(`${this.apiUrl}/moderation-queue`);
    }

    getExploreSessions(): Observable<SessionDTO[]> {
        return this.http.get<SessionDTO[]>(`${this.apiUrl}/explore`);
    }

    bookSession(sessionId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${sessionId}/book`, {});
    }

    completeSession(sessionId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${sessionId}/complete`, {});
    }

    cancelSession(sessionId: number): Observable<void> {
        return this.updateStatus(sessionId, 'CANCELLED');
    }

    submitRating(sessionId: number, score: number, comment: string): Observable<any> {
        return this.http.post(`${environment.apiUrl}/ratings`, { sessionId, score, comment });
    }

    approveSession(id: number): Observable<SessionDTO> {
        return this.http.patch<SessionDTO>(`${this.apiUrl}/${id}/approve`, {});
    }

    rejectSession(id: number, reason: string): Observable<SessionDTO> {
        return this.http.patch<SessionDTO>(`${this.apiUrl}/${id}/reject`, {}, { params: { reason } });
    }
}
