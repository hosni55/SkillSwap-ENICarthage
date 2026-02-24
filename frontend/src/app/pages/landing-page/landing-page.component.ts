import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Sparkles, Trophy, GraduationCap, Users, BookOpen, Zap, Target, Heart, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
  readonly Sparkles = Sparkles;
  readonly Trophy = Trophy;
  readonly GraduationCap = GraduationCap;
  readonly Users = Users;
  readonly BookOpen = BookOpen;
  readonly Zap = Zap;
  readonly Target = Target;
  readonly Heart = Heart;
  readonly ArrowRight = ArrowRight;

  schools = [
    { id: 1, name: 'ENIT', fullName: 'École Nationale d\'Ingénieurs de Carthage', students: 1250, activeUsers: 580, sessions: 1240, logo: '🏛️', color: '#3B82F6', city: 'Tunis' },
    { id: 2, name: 'INSAT', fullName: 'Institut National des Sciences Appliquées', students: 2100, activeUsers: 920, sessions: 2450, logo: '🎓', color: '#8B5CF6', city: 'Tunis' },
    { id: 3, name: 'ESPRIT', fullName: 'École Supérieure Privée d\'Ingénierie', students: 3200, activeUsers: 1250, sessions: 3100, logo: '🚀', color: '#EC4899', city: 'Ariana' },
    { id: 4, name: 'ENIM', fullName: 'École Nationale d\'Ingénieurs de Monastir', students: 1800, activeUsers: 670, sessions: 1580, logo: '⚙️', color: '#10B981', city: 'Monastir' },
    { id: 5, name: 'ENIG', fullName: 'École Nationale d\'Ingénieurs de Gabès', students: 900, activeUsers: 380, sessions: 820, logo: '🌟', color: '#F59E0B', city: 'Gabès' },
  ];

  stats = [
    { icon: GraduationCap, label: 'Écoles', value: '12+', color: 'from-cyan-400 to-blue-500' },
    { icon: Users, label: 'Étudiants', value: '3,500+', color: 'from-purple-400 to-pink-500' },
    { icon: BookOpen, label: 'Compétences', value: '450+', color: 'from-green-400 to-teal-500' },
    { icon: Zap, label: 'Sessions', value: '8,200+', color: 'from-orange-400 to-red-500' }
  ];

  features = [
    {
      icon: Trophy,
      title: 'Concours Annuel',
      description: 'Participe au concours national et gagne des prix jusqu\'à 500 TND + stages',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Target,
      title: 'Système de Crédits',
      description: 'Enseigne pour gagner des crédits, utilise-les pour apprendre de nouvelles compétences',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Heart,
      title: 'Communauté Active',
      description: 'Connecte avec des étudiants passionnés de toutes les écoles d\'ingénieurs',
      gradient: 'from-pink-400 to-purple-500'
    }
  ];
}
