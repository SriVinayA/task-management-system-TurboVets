import { Route } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full'
      },
      {
        path: 'overview',
        loadComponent: () => import('./components/overview/overview.component').then(m => m.OverviewComponent)
      },
      {
        path: 'tasks',
        loadChildren: () => import('./components/tasks/tasks.routes').then(m => m.tasksRoutes)
      },
      {
        path: 'kanban',
        loadComponent: () => import('./components/kanban/kanban.component').then(m => m.KanbanComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./components/users/users.component').then(m => m.UsersComponent),
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'manager'] }
      },
      {
        path: 'reports',
        loadComponent: () => import('./components/reports/reports.component').then(m => m.ReportsComponent),
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'manager'] }
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
