import { Routes } from '@angular/router';
import { LoginComponent } from './modules/components/login/login.component';
import { HomeComponent } from './modules/components/home/home.component';
import { DashboardComponent } from './modules/components/dashboard/dashboard.component';
import { SideBarComponent } from './modules/components/navigation/navigation.component';

import { authGuard } from './modules/services/auth.guard';
import { loginGuard } from './modules/services/Login.guard';

export const routes: Routes = [
 
  { 
    path: 'login', 
    component: LoginComponent,
    canActivate: [loginGuard] 
  },

  {
    path: '', 
    component: SideBarComponent,
    canActivate: [authGuard], 
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      
      { 
        path: 'home', 
        component: HomeComponent 
      },
      { 
        path: 'dashboard', 
        component: DashboardComponent 
      }
    ]
  },

  { path: '**', redirectTo: '/home' } 
];