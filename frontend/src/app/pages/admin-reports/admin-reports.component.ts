import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Globe, Users, BookOpen, BarChart3, TrendingUp, ArrowUpRight, GraduationCap, Clock, Award, Download, Filter } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';
import { ReportService, GlobalReportDTO } from '../../services/report.service';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  templateUrl: './admin-reports.component.html',
  styleUrl: './admin-reports.component.scss'
})
export class AdminReportsComponent implements OnInit {
  // Icons
  readonly Globe = Globe;
  readonly Users = Users;
  readonly BookOpen = BookOpen;
  readonly BarChart3 = BarChart3;
  readonly TrendingUp = TrendingUp;
  readonly ArrowUpRight = ArrowUpRight;
  readonly GraduationCap = GraduationCap;
  readonly Clock = Clock;
  readonly Award = Award;
  readonly Download = Download;
  readonly Filter = Filter;

  report: GlobalReportDTO | null = null;
  isLoading = true;

  constructor(private reportService: ReportService) { }

  ngOnInit(): void {
    this.reportService.getGlobalReport().subscribe({
      next: (data) => {
        this.report = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load reports', err);
        this.isLoading = false;
      }
    });
  }

  getGrowthColor(rate: number): string {
    return rate >= 0 ? 'text-green-500' : 'text-red-500';
  }
}
