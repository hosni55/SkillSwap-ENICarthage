import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AIService {

    private apiUrl = `${environment.apiUrl}/ai`;

    constructor(private http: HttpClient) { }

    chat(message: string): Observable<{ response: string }> {
        return this.http.post<{ response: string }>(`${this.apiUrl}/chat`, { message });
    }

    getMatches(userId: number): Observable<{ recommendation: string }> {
        return this.http.get<{ recommendation: string }>(`${this.apiUrl}/matches`, { params: { userId: userId.toString() } });
    }
}
