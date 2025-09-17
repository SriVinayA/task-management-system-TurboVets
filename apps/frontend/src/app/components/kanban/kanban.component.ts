import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="kanban-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Kanban Board</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>Kanban board component - coming soon!</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .kanban-container {
      padding: 20px;
    }
  `]
})
export class KanbanComponent {}
