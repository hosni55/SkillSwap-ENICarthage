import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../../components/language-switcher/language-switcher.component';
import { LucideAngularModule, Sparkles, Trophy, GraduationCap, Users, BookOpen, Zap, Target, Heart, ArrowRight } from 'lucide-angular';
import { StatsService } from '../../services/stats.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TranslateModule,
    LanguageSwitcherComponent,
    LucideAngularModule
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  readonly Sparkles = Sparkles;
  readonly Trophy = Trophy;
  readonly GraduationCap = GraduationCap;
  readonly Users = Users;
  readonly BookOpen = BookOpen;
  readonly Zap = Zap;
  readonly Target = Target;
  readonly Heart = Heart;
  readonly ArrowRight = ArrowRight;

  stats = [
    { label: 'activeStudents', value: '280+', icon: '👥' },
    { label: 'departments', value: '4', icon: '📚' },
    { label: 'skills', value: '120+', icon: '⚡' },
    { label: 'avgRating', value: '4.8', icon: '⭐' }
  ];

  departments = [
    { name: 'dept1', icon: '💻', students: '120 students/year' },
    { name: 'dept2', icon: '🤖', students: '100 students/year' },
    { name: 'dept3', icon: '🏭', students: '60 students/year' },
    { name: 'dept4', icon: '⚡', subtitle: '60-70 students/year' }
  ];

  howItWorks = [
    { title: 'step1Title', desc: 'step1Desc', num: 1 },
    { title: 'step2Title', desc: 'step2Desc', num: 2 },
    { title: 'step3Title', desc: 'step3Desc', num: 3 }
  ];

  features = [
    { title: 'feature1Title', desc: 'feature1Desc', icon: '💳' },
    { title: 'feature2Title', desc: 'feature2Desc', icon: '🔒' },
    { title: 'feature3Title', desc: 'feature3Desc', icon: '🤝' }
  ];

  clubs = [
    { name: 'JokerInfo', icon: '🃏', desc: 'club1' },
    { name: 'IEEE SB', icon: '⚡', desc: 'club2' },
    { name: 'NETLinks', icon: '🌐', desc: 'club3' },
    { name: 'Melkart JE', icon: '💼', desc: 'club4' }
  ];

  dynamicDepartments: any[] = [];
  dynamicClubs: any[] = [];

  constructor(
    private router: Router,
    private statsService: StatsService
  ) { }

  ngOnInit(): void {
    this.statsService.getPublicStats().subscribe({
      next: (data) => {
        this.stats = [
          { label: 'activeStudents', value: data.activeStudents.toString(), icon: '👥' },
          { label: 'departments', value: data.totalDepartments.toString(), icon: '📚' },
          { label: 'skills', value: data.totalSkills.toString(), icon: '⚡' },
          { label: 'avgRating', value: data.averageRating.toFixed(1), icon: '⭐' }
        ];
      },
      error: (err) => console.error('Failed to load public stats', err)
    });

    this.statsService.getDepartments().subscribe({
      next: (depts) => {
        this.dynamicDepartments = depts;
      },
      error: (err) => console.error('Failed to load departments', err)
    });

    this.statsService.getClubs().subscribe({
      next: (clubs) => {
        this.dynamicClubs = clubs;
      },
      error: (err) => console.error('Failed to load clubs', err)
    });
  }
}
