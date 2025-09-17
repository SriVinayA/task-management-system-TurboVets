import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { AppState } from '../../store';
import { logout, selectCurrentUser, selectUserRoles } from '../../store';
import { loadTasks, loadTaskStats, selectTaskStats } from '../../store';
import { User, TaskStats } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary" class="toolbar">
        <button mat-icon-button (click)="sidenav.toggle()">
          <mat-icon>menu</mat-icon>
        </button>
        <span class="title">Task Management System</span>
        <span class="spacer"></span>
        
        <div class="user-menu">
          <button mat-button [matMenuTriggerFor]="userMenu" class="user-button">
            <mat-icon>account_circle</mat-icon>
            <span *ngIf="currentUser$ | async as user">
              {{ user.firstName }} {{ user.lastName }}
            </span>
            <mat-icon>keyboard_arrow_down</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item disabled>
              <mat-icon>email</mat-icon>
              <span>{{ (currentUser$ | async)?.email }}</span>
            </button>
            <button mat-menu-item (click)="onLogout()">
              <mat-icon>exit_to_app</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </div>
      </mat-toolbar>

      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #sidenav mode="side" opened class="sidenav">
          <mat-nav-list>
            <a mat-list-item routerLink="/dashboard/overview" routerLinkActive="active">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <span matListItemTitle>Overview</span>
              <span matListItemMeta *ngIf="stats$ | async as stats" 
                    [matBadge]="stats.total" 
                    matBadgeSize="small"
                    matBadgeColor="primary">
              </span>
            </a>
            
            <a mat-list-item routerLink="/dashboard/tasks" routerLinkActive="active">
              <mat-icon matListItemIcon>assignment</mat-icon>
              <span matListItemTitle>Tasks</span>
              <span matListItemMeta *ngIf="stats$ | async as stats" 
                    [matBadge]="stats.total" 
                    matBadgeSize="small">
              </span>
            </a>
            
            <a mat-list-item routerLink="/dashboard/kanban" routerLinkActive="active">
              <mat-icon matListItemIcon>view_kanban</mat-icon>
              <span matListItemTitle>Kanban Board</span>
            </a>
            
            <a mat-list-item 
               routerLink="/dashboard/users" 
               routerLinkActive="active"
               *ngIf="(userRoles$ | async)?.includes('admin') || (userRoles$ | async)?.includes('manager')">
              <mat-icon matListItemIcon>people</mat-icon>
              <span matListItemTitle>Users</span>
            </a>
            
            <a mat-list-item 
               routerLink="/dashboard/reports" 
               routerLinkActive="active"
               *ngIf="(userRoles$ | async)?.includes('admin') || (userRoles$ | async)?.includes('manager')">
              <mat-icon matListItemIcon>assessment</mat-icon>
              <span matListItemTitle>Reports</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="content">
          <div class="content-wrapper">
            <router-outlet></router-outlet>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .dashboard-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .title {
      font-weight: 500;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .user-menu {
      display: flex;
      align-items: center;
    }

    .user-button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .sidenav-container {
      flex: 1;
      margin-top: 64px;
    }

    .sidenav {
      width: 250px;
      border-right: 1px solid #e0e0e0;
    }

    .content {
      background-color: #f5f5f5;
    }

    .content-wrapper {
      padding: 20px;
      min-height: calc(100vh - 84px);
    }

    .active {
      background-color: rgba(63, 81, 181, 0.1) !important;
      color: #3f51b5 !important;
    }

    .active mat-icon {
      color: #3f51b5 !important;
    }

    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
      
      .content-wrapper {
        padding: 15px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser$: Observable<User | null>;
  userRoles$: Observable<string[]>;
  stats$: Observable<TaskStats | null>;

  constructor(private store: Store<AppState>) {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.userRoles$ = this.store.select(selectUserRoles);
    this.stats$ = this.store.select(selectTaskStats);
  }

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
    this.store.dispatch(loadTaskStats());
  }

  onLogout(): void {
    this.store.dispatch(logout());
  }
}
