import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Dispute {
    id: number;
    reason: string;
    status: 'PENDING' | 'RESOLVED' | 'REJECTED';
    adminComments?: string;
    initiatorName: string;
    sessionTitle: string;
    createdAt: string;
}

@Injectable({
    providedIn: 'root'
})
export class DisputeService {
    private apiUrl = `${environment.apiUrl}/disputes`;

    constructor(private http: HttpClient) { }

    getAllDisputes(): Observable<Dispute[]> {
        return this.http.get<Dispute[]>(this.apiUrl);
    }

    getPendingDisputesCount(): Observable<number> {
        // Assuming we might have a specific count endpoint or we map the full list
        return new Observable<number>(observer => {
            this.getAllDisputes().subscribe({
                next: (disputes) => {
                    observer.next(disputes.filter(d => d.status === 'PENDING').length);
                    observer.complete();
                },
                error: (err) => observer.error(err)
            });
        });
    }

    resolveDispute(id: number, status: string, comments: string): Observable<Dispute> {
        return this.http.put<Dispute>(`${this.apiUrl}/${id}/resolve`, { status, adminComments: comments });
    }
}
