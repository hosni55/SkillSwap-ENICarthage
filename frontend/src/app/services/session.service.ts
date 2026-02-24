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
    meetingLink?: string;
    creditCost?: number;
    isTeacher?: boolean;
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

    bookSession(sessionId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${sessionId}/book`, {});
    }

    completeSession(sessionId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${sessionId}/complete`, {});
    }

    approveSession(id: number): Observable<SessionDTO> {
        return this.http.patch<SessionDTO>(`${this.apiUrl}/${id}/approve`, {});
    }

    rejectSession(id: number, reason: string): Observable<SessionDTO> {
        return this.http.patch<SessionDTO>(`${this.apiUrl}/${id}/reject`, {}, { params: { reason } });
    }
}
