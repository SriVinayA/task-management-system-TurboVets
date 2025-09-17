import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { AppState } from '../../store';
import { selectTaskStats, selectOverdueTasks, selectCurrentUser } from '../../store';
import { TaskStats, Task, User } from '../../models';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
    MatButtonModule,
  ],
  template: `
    <div class="overview-container">
      <div class="welcome-section">
        <h1 *ngIf="currentUser$ | async as user">
          Welcome back, {{ user.firstName }}! 👋
        </h1>
        <p>Here's an overview of your tasks and progress.</p>
      </div>

      <div class="stats-grid" *ngIf="stats$ | async as stats">
        <mat-card class="stat-card total">
          <mat-card-content>
            <div class="stat-content">
              <div class="stat-info">
                <div class="stat-number">{{ stats.total }}</div>
                <div class="stat-label">Total Tasks</div>
              </div>
              <mat-icon class="stat-icon">assignment</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card todo">
          <mat-card-content>
            <div class="stat-content">
              <div class="stat-info">
                <div class="stat-number">{{ stats.todo }}</div>
                <div class="stat-label">To Do</div>
              </div>
              <mat-icon class="stat-icon">radio_button_unchecked</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card in-progress">
          <mat-card-content>
            <div class="stat-content">
              <div class="stat-info">
                <div class="stat-number">{{ stats.inProgress }}</div>
                <div class="stat-label">In Progress</div>
              </div>
              <mat-icon class="stat-icon">hourglass_empty</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card done">
          <mat-card-content>
            <div class="stat-content">
              <div class="stat-info">
                <div class="stat-number">{{ stats.done }}</div>
                <div class="stat-label">Completed</div>
              </div>
              <mat-icon class="stat-icon">check_circle</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card overdue" *ngIf="stats.overdue > 0">
          <mat-card-content>
            <div class="stat-content">
              <div class="stat-info">
                <div class="stat-number">{{ stats.overdue }}</div>
                <div class="stat-label">Overdue</div>
              </div>
              <mat-icon class="stat-icon">warning</mat-icon>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="progress-section" *ngIf="stats$ | async as stats">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Progress Overview</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="progress-item">
              <div class="progress-label">
                <span>Completion Rate</span>
                <span>{{ getCompletionPercentage(stats) }}%</span>
              </div>
              <mat-progress-bar 
                mode="determinate" 
                [value]="getCompletionPercentage(stats)"
                color="primary">
              </mat-progress-bar>
            </div>
            
            <div class="progress-item" *ngIf="stats.total > 0">
              <div class="progress-label">
                <span>In Progress</span>
                <span>{{ getProgressPercentage(stats) }}%</span>
              </div>
              <mat-progress-bar 
                mode="determinate" 
                [value]="getProgressPercentage(stats)"
                color="accent">
              </mat-progress-bar>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="actions-section">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Quick Actions</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="action-buttons">
              <button mat-raised-button color="primary" routerLink="/dashboard/tasks/new">
                <mat-icon>add</mat-icon>
                Create New Task
              </button>
              <button mat-raised-button routerLink="/dashboard/tasks">
                <mat-icon>list</mat-icon>
                View All Tasks
              </button>
              <button mat-raised-button routerLink="/dashboard/kanban">
                <mat-icon>view_kanban</mat-icon>
                Kanban Board
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .overview-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .welcome-section {
      margin-bottom: 30px;
    }

    .welcome-section h1 {
      margin: 0 0 10px 0;
      color: #333;
      font-weight: 400;
    }

    .welcome-section p {
      margin: 0;
      color: #666;
      font-size: 16px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      transition: transform 0.2s ease-in-out;
    }

    .stat-card:hover {
      transform: translateY(-2px);
    }

    .stat-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .stat-info {
      flex: 1;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 600;
      line-height: 1;
      margin-bottom: 5px;
    }

    .stat-label {
      font-size: 0.9rem;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      opacity: 0.6;
    }

    .stat-card.total .stat-number { color: #3f51b5; }
    .stat-card.total .stat-icon { color: #3f51b5; }

    .stat-card.todo .stat-number { color: #ff9800; }
    .stat-card.todo .stat-icon { color: #ff9800; }

    .stat-card.in-progress .stat-number { color: #2196f3; }
    .stat-card.in-progress .stat-icon { color: #2196f3; }

    .stat-card.done .stat-number { color: #4caf50; }
    .stat-card.done .stat-icon { color: #4caf50; }

    .stat-card.overdue .stat-number { color: #f44336; }
    .stat-card.overdue .stat-icon { color: #f44336; }

    .progress-section {
      margin-bottom: 30px;
    }

    .progress-item {
      margin-bottom: 20px;
    }

    .progress-item:last-child {
      margin-bottom: 0;
    }

    .progress-label {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-weight: 500;
    }

    .actions-section {
      margin-bottom: 30px;
    }

    .action-buttons {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .action-buttons button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 15px;
      }

      .stat-number {
        font-size: 2rem !important;
      }

      .stat-icon {
        font-size: 2rem !important;
        width: 2rem !important;
        height: 2rem !important;
      }

      .action-buttons {
        flex-direction: column;
      }

      .action-buttons button {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class OverviewComponent implements OnInit {
  currentUser$: Observable<User | null>;
  stats$: Observable<TaskStats | null>;
  overdueTasks$: Observable<Task[]>;

  constructor(private store: Store<AppState>) {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.stats$ = this.store.select(selectTaskStats);
    this.overdueTasks$ = this.store.select(selectOverdueTasks);
  }

  ngOnInit(): void {
    // Stats are loaded in the dashboard component
  }

  getCompletionPercentage(stats: TaskStats): number {
    if (stats.total === 0) return 0;
    return Math.round((stats.done / stats.total) * 100);
  }

  getProgressPercentage(stats: TaskStats): number {
    if (stats.total === 0) return 0;
    return Math.round((stats.inProgress / stats.total) * 100);
  }
}
