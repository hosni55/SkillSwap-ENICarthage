import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-student-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50 flex flex-col font-sans">
      <app-navbar></app-navbar>
      <main class="flex-grow pt-20">
        <router-outlet></router-outlet>
      </main>
      <footer class="bg-white border-t border-gray-100 py-8">
        <div class="max-w-7xl mx-auto px-6 text-center">
          <p class="text-sm text-gray-400 font-medium">
            © 2026 SkillSwap ENICarthage. Student Portal.
          </p>
        </div>
      </footer>
    </div>
  `
})
export class StudentLayoutComponent { }
