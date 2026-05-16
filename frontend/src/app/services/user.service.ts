import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UserDTO {
    id: number;
    fullName: string;
    email: string;
    universityName?: string;
    studentId?: string;
    accountStatus?: string;
    verifiedByUniversity?: boolean;
    role?: string;
    credits?: number;
    averageRating?: number;
    totalSessions?: number;
    department?: string;
    year?: string;
    bio?: string;
    profilePicture?: string;
    skillsCount?: number;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private apiUrl = `${environment.apiUrl}/users`;
    private adminUrl = `${environment.apiUrl}/admin`;

    constructor(private http: HttpClient) { }

    getProfile(id: number): Observable<UserDTO> {
        return this.http.get<UserDTO>(`${this.apiUrl}/${id}`);
    }

    getCurrentUser(): Observable<UserDTO> {
        return this.http.get<UserDTO>(`${this.apiUrl}/me`);
    }

    getUsers(): Observable<UserDTO[]> {
        return this.http.get<UserDTO[]>(this.apiUrl);
    }

    getPendingUsers(): Observable<UserDTO[]> {
        return this.http.get<UserDTO[]>(`${this.adminUrl}/students/pending`);
    }

    verifyUser(userId: number): Observable<void> {
        return this.http.post<void>(`${this.adminUrl}/students/${userId}/approve`, {});
    }

    rejectUser(userId: number): Observable<void> {
        return this.http.post<void>(`${this.adminUrl}/students/${userId}/reject`, {});
    }


    updateProfile(data: any): Observable<UserDTO> {
        return this.http.put<UserDTO>(`${this.apiUrl}/me`, data);
    }

    uploadAvatar(base64Image: string): Observable<UserDTO> {
        return this.http.post<UserDTO>(`${this.apiUrl}/me/avatar`, { image: base64Image });
    }
}
