import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="task-detail-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Task Detail</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>Task detail component - coming soon!</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .task-detail-container {
      padding: 20px;
    }
  `]
})
export class TaskDetailComponent {}
