import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UniversityEngagementDTO {
  universityName: string;
  studentCount: number;
  sessionCount: number;
  growthRate: number;
}

export interface GlobalReportDTO {
  totalStudents: number;
  totalSessions: number;
  totalSkills: number;
  averageEngagementRate: number;
  universityEngagement: UniversityEngagementDTO[];
}

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl = `${environment.apiUrl}/analytics`;

  constructor(private http: HttpClient) { }

  getGlobalReport(): Observable<GlobalReportDTO> {
    return this.http.get<GlobalReportDTO>(`${this.apiUrl}/global`);
  }
}
