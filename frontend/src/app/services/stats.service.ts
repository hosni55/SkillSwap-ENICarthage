import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PublicStats {
    activeStudents: number;
    totalSkills: number;
    totalDepartments: number;
    averageRating: number;
}

export interface AdminStats {
    totalStudents: number;
    pendingApprovals: number;
    pendingModerations: number;
    activeSessions: number;
}

export interface DepartmentDTO {
    id: number;
    name: string;
    icon: string;
    studentCountDescription: string;
}

export interface ClubDTO {
    id: number;
    name: string;
    icon: string;
    descriptionKey: string;
}

@Injectable({
    providedIn: 'root'
})
export class StatsService {
    private apiUrl = `${environment.apiUrl}/stats`;

    constructor(private http: HttpClient) { }

    getPublicStats(): Observable<PublicStats> {
        return this.http.get<PublicStats>(`${this.apiUrl}/public`);
    }

    getAdminStats(): Observable<AdminStats> {
        return this.http.get<AdminStats>(`${this.apiUrl}/admin`);
    }

    getDepartments(universityId?: number): Observable<DepartmentDTO[]> {
        let url = `${this.apiUrl}/departments`;
        if (universityId) url += `?universityId=${universityId}`;
        return this.http.get<DepartmentDTO[]>(url);
    }

    getClubs(universityId?: number): Observable<ClubDTO[]> {
        let url = `${this.apiUrl}/clubs`;
        if (universityId) url += `?universityId=${universityId}`;
        return this.http.get<ClubDTO[]>(url);
    }
}
