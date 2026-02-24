import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Trophy, Medal, Target, TrendingUp, Search, ArrowUpRight, Award, Crown, Star } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';

interface RankingUser {
  rank: number;
  fullName: string;
  university: string;
  credits: number;
  skillsCount: number;
}

@Component({
  selector: 'app-contest',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterModule, TranslateModule],
  templateUrl: './contest.component.html',
  styleUrl: './contest.component.scss'
})
export class ContestComponent implements OnInit {
  readonly Trophy = Trophy;
  readonly Medal = Medal;
  readonly Target = Target;
  readonly TrendingUp = TrendingUp;
  readonly Search = Search;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Award = Award;
  readonly Crown = Crown;
  readonly Star = Star;

  topUsers: RankingUser[] = [
    { rank: 1, fullName: 'Ahmed Ben Ali', university: 'ENIT', credits: 1250, skillsCount: 15 },
    { rank: 2, fullName: 'Sarra Mansouri', university: 'INSAT', credits: 1100, skillsCount: 12 },
    { rank: 3, fullName: 'Yassine Jlassi', university: 'ESPRIT', credits: 980, skillsCount: 10 }
  ];

  leaderboard: RankingUser[] = [
    { rank: 4, fullName: 'Marwa Trabelsi', university: 'ENIT', credits: 850, skillsCount: 8 },
    { rank: 5, fullName: 'Omar Gharbi', university: 'ENIM', credits: 720, skillsCount: 7 },
    { rank: 6, fullName: 'Ines Rebai', university: 'ENIG', credits: 680, skillsCount: 6 },
    { rank: 7, fullName: 'Mohamed Ayadi', university: 'SUPCOM', credits: 650, skillsCount: 5 },
    { rank: 8, fullName: 'Leila Ghorbel', university: 'ENIT', credits: 600, skillsCount: 4 }
  ];

  myRank = {
    rank: 124,
    percentile: 'Top 15%',
    nextReward: 'Titre: Expert'
  };

  constructor() { }

  ngOnInit(): void { }
}
