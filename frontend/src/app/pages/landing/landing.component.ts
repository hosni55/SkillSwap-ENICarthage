import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {} from '../../components/language-switcher/language-switcher.component';
import { LucideAngularModule, Sparkles, Trophy, GraduationCap, Users, BookOpen, Zap, Target, Heart, ArrowRight, Rocket, ShieldCheck, UserPlus, Search, Coins, Calendar, Cpu, Wrench, Factory, Globe, CheckCircle, Star, Moon, Sun, SearchX, LayoutGrid, X } from 'lucide-angular';
import { StatsService } from '../../services/stats.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LucideAngularModule
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  readonly ArrowRight = ArrowRight;
  readonly GraduationCap = GraduationCap;
  readonly Rocket = Rocket;
  readonly Users = Users;
  readonly Trophy = Trophy;
  readonly Zap = Zap;
  readonly ShieldCheck = ShieldCheck;
  readonly BookOpen = BookOpen;
  readonly Sparkles = Sparkles;
  readonly Globe = Globe;
  readonly Heart = Heart;
  readonly Moon = Moon;
  readonly Sun = Sun;

  stats = [
    { label: 'Active Students', value: '1,200+', icon: Users },
    { label: 'Skills Shared', value: '450+', icon: Zap },
    { label: 'Sessions Completed', value: '2,800+', icon: CheckCircle },
    { label: 'Avg Rating', value: '4.9/5', icon: Star }
  ];

  howItWorks = [
    { num: '01', title: 'Create Profile', desc: 'Register with your university email and list the skills you want to teach or learn.', icon: UserPlus },
    { num: '02', title: 'Find Mentor', desc: 'Browse our marketplace to find students who excel in the areas you want to master.', icon: Search },
    { num: '03', title: 'Swap Knowledge', desc: 'Book a session, meet up (online or offline), and exchange skills for credits.', icon: Zap }
  ];

  features = [
    { title: 'Credit System', desc: 'Fair exchange of knowledge: earn points by teaching, spend them to learn.', icon: Coins },
    { title: 'Verified Profiles', desc: 'Safe and exclusive environment for ENICarthage students only.', icon: ShieldCheck },
    { title: 'Flexible Learning', desc: 'Schedule sessions that fit your busy student life.', icon: Calendar }
  ];

  dynamicDepartments = [
    { name: 'Computer Engineering', students: '450+ Students', icon: Cpu },
    { name: 'Mechatronics', students: '380+ Students', icon: Wrench },
    { name: 'Industrial Engineering (GSIL)', students: '320+ Students', icon: Factory },
    { name: 'Infotronics', students: '280+ Students', icon: Zap }
  ];

  clubs = [
    { name: 'Google Developer Student', icon: Globe, desc: 'GDSC ENICAR' },
    { name: 'IEEE', icon: Trophy, desc: 'Student Branch' },
    { name: 'ENICAR Robotics', icon: Rocket, desc: 'Mars Rover Team' },
    { name: 'ACM', icon: Zap, desc: 'Coding Contests' }
  ];

  constructor(
    private router: Router,
    private statsService: StatsService,
    public themeService: ThemeService
  ) { }

  ngOnInit(): void {
    // Stats or other init logic
  }

  scrollToFeatures() {
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
  }
}
