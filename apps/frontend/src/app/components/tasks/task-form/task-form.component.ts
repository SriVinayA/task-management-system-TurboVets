import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="task-form-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Task Form</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>Task form component - coming soon!</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .task-form-container {
      padding: 20px;
    }
  `]
})
export class TaskFormComponent {}
