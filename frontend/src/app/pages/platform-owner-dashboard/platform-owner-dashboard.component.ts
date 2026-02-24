import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Globe, Building2, ShieldAlert, Database, Bell, UserCog, TrendingUp, BarChart3, Map, Plus, MoreHorizontal, ArrowUpRight, Search, Activity, LogOut, BookOpen, Users } from 'lucide-angular';
import { AuthService } from '../../services/auth/auth.service';
import { TranslateModule } from '@ngx-translate/core';
import { ReportService, GlobalReportDTO } from '../../services/report.service';

@Component({
  selector: 'app-platform-owner-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule,
    TranslateModule
  ],
  templateUrl: './platform-owner-dashboard.component.html',
  styleUrl: './platform-owner-dashboard.component.scss'
})
export class PlatformOwnerDashboardComponent implements OnInit {
  readonly Globe = Globe;
  readonly Users = Users;
  readonly Building2 = Building2;
  readonly ShieldAlert = ShieldAlert;
  readonly Database = Database;
  readonly Bell = Bell;
  readonly UserCog = UserCog;
  readonly TrendingUp = TrendingUp;
  readonly BarChart3 = BarChart3;
  readonly Map = Map;
  readonly Plus = Plus;
  readonly MoreHorizontal = MoreHorizontal;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Search = Search;
  readonly Activity = Activity;
  readonly LogOut = LogOut;

  report: GlobalReportDTO | null = null;
  isLoading = true;

  constructor(
    private authService: AuthService,
    private reportService: ReportService
  ) { }

  ngOnInit(): void {
    this.loadReport();
  }

  loadReport(): void {
    this.reportService.getGlobalReport().subscribe({
      next: (data) => {
        this.report = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load global report', err);
        this.isLoading = false;
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
