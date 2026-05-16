import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SkillListComponent } from './pages/skill-list/skill-list.component';
import { AddSkillComponent } from './pages/add-skill/add-skill.component';
import { UniversityAdminDashboardComponent } from './pages/university-admin-dashboard/university-admin-dashboard.component';
import { authGuard } from './guards/auth.guard';
import { LandingComponent } from './pages/landing/landing.component';
import { ContestComponent } from './pages/contest/contest.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { SessionsComponent } from './pages/sessions/sessions.component';
import { TeachComponent } from './pages/teach/teach.component';

import { StudentLayoutComponent } from './layouts/student-layout/student-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    // Student Routes
    {
        path: '',
        component: StudentLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: 'dashboard', component: DashboardComponent },
            { path: 'teach', component: TeachComponent },
            { path: 'sessions', component: SessionsComponent },
            { path: 'profile', component: ProfileComponent },
            { path: 'profile/:id', component: ProfileComponent },
            { path: 'community', loadComponent: () => import('./pages/community/community.component').then(m => m.CommunityComponent) },
            { path: 'contest', component: ContestComponent },
            { path: 'skills', component: SkillListComponent },
            { path: 'add-skill', component: AddSkillComponent },
            { path: 'chat', loadComponent: () => import('./features/chat/chat.component').then(m => m.ChatComponent) },
        ]
    },

    // Admin Routes
    {
        path: 'admin',
        component: AdminLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: 'university-dashboard', component: UniversityAdminDashboardComponent },
            { path: 'platform-dashboard', loadComponent: () => import('./pages/platform-owner-dashboard/platform-owner-dashboard.component').then(m => m.PlatformOwnerDashboardComponent) },
            { path: 'students', loadComponent: () => import('./pages/student-list/student-list.component').then(m => m.StudentListComponent) },
            { path: 'moderations', loadComponent: () => import('./pages/moderation-list/moderation-list.component').then(m => m.ModerationListComponent) },
            { path: 'skill-moderation', loadComponent: () => import('./pages/skill-moderation/skill-moderation.component').then(m => m.SkillModerationComponent) },
            { path: '', redirectTo: 'university-dashboard', pathMatch: 'full' }
        ]
    }
];
