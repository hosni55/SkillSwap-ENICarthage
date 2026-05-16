import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

export interface SkillDTO {
  id: number;
  name: string;
  title?: string;
  description: string;
  category: string;
  credits?: number;
  userName?: string;
  userId?: number;
  userProfilePicture?: string;
  userCount?: number;
  icon?: string;
  moderationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  user?: any;
  skill?: any;
  skillName?: string;
  userFullName?: string;
  userEmail?: string;
  proficiencyLevel?: string;
  hourlyRateCredits?: number;
  averageRating?: number;
}

export interface UserSkillRequest {
  userId: number;
  skillId?: number;
  skillName?: string;
  category?: string;
  proficiencyLevel: string;
  description?: string;
  hourlyRateCredits?: number;
}

export interface TutorDTO {
  userId: number;
  fullName: string;
  proficiencyLevel: string;
  hourlyRateCredits: number;
  averageRating: number;
  description: string;
  profilePicture?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  private apiUrl = `${environment.apiUrl}/skills`;
  private adminUrl = `${environment.apiUrl}/admin/skills`;

  constructor(private http: HttpClient) { }

  private mapSkill = (skill: any): SkillDTO => {
    return {
      ...skill,
      name: skill.skillName || skill.title || (skill.skill ? skill.skill.name : (skill.name || 'Unnamed Skill')),
      category: skill.category || (skill.skill ? skill.skill.category : ''),
      icon: skill.icon || (skill.skill ? skill.skill.icon : null),
      userProfilePicture: skill.userProfilePicture || skill.profilePicture || (skill.user ? skill.user.profilePicture : null)
    };
  }

  getAllSkills(): Observable<SkillDTO[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  searchSkills(query?: string, category?: string): Observable<SkillDTO[]> {
    let params = new HttpParams();
    if (query) params = params.set('query', query);
    if (category) params = params.set('category', category);

    return this.http.get<any[]>(`${this.apiUrl}/search`, { params }).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/categories`);
  }

  addTeachSkill(request: UserSkillRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/teach`, request);
  }

  addLearnSkill(request: UserSkillRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/learn`, request);
  }

  getUserTeachSkills(userId: number): Observable<SkillDTO[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}/teach`).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  getUserLearnSkills(userId: number): Observable<SkillDTO[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}/learn`).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  getTutorsBySkill(skillId: number): Observable<TutorDTO[]> {
    return this.http.get<TutorDTO[]>(`${this.apiUrl}/${skillId}/tutors`);
  }

  getPendingSkills(): Observable<SkillDTO[]> {
    return this.http.get<any[]>(`${this.adminUrl}/pending`).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  getAllApprovedTeachSkills(): Observable<SkillDTO[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all-teach`).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  getRecommendedSkills(): Observable<SkillDTO[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recommended`).pipe(
      map(skills => skills.map(this.mapSkill))
    );
  }

  approveSkill(id: number): Observable<void> {
    return this.http.post<void>(`${this.adminUrl}/${id}/approve`, {});
  }

  rejectSkill(id: number): Observable<void> {
    return this.http.post<void>(`${this.adminUrl}/${id}/reject`, {});
  }

  deleteTeachSkill(id: number, userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/teach/${id}`, { params: { userId: userId.toString() } });
  }

  deleteLearnSkill(id: number, userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/learn/${id}`, { params: { userId: userId.toString() } });
  }
}
