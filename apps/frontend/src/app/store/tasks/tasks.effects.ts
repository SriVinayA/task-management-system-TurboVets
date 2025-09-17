import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, switchMap } from 'rxjs/operators';
import { TaskService } from '../../services/task.service';
import * as TasksActions from './tasks.actions';

@Injectable()
export class TasksEffects {
  constructor(
    private actions$: Actions,
    private taskService: TaskService
  ) {}

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.loadTasks),
      switchMap(() =>
        this.taskService.getTasks().pipe(
          map((tasks) => TasksActions.loadTasksSuccess({ tasks })),
          catchError((error) =>
            of(TasksActions.loadTasksFailure({ error: error.error?.message || 'Failed to load tasks' }))
          )
        )
      )
    )
  );

  loadTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.loadTask),
      switchMap(({ id }) =>
        this.taskService.getTask(id).pipe(
          map((task) => TasksActions.loadTaskSuccess({ task })),
          catchError((error) =>
            of(TasksActions.loadTaskFailure({ error: error.error?.message || 'Failed to load task' }))
          )
        )
      )
    )
  );

  createTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.createTask),
      exhaustMap(({ task }) =>
        this.taskService.createTask(task).pipe(
          map((newTask) => TasksActions.createTaskSuccess({ task: newTask })),
          catchError((error) =>
            of(TasksActions.createTaskFailure({ error: error.error?.message || 'Failed to create task' }))
          )
        )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.updateTask),
      exhaustMap(({ id, task }) =>
        this.taskService.updateTask(id, task).pipe(
          map((updatedTask) => TasksActions.updateTaskSuccess({ task: updatedTask })),
          catchError((error) =>
            of(TasksActions.updateTaskFailure({ error: error.error?.message || 'Failed to update task' }))
          )
        )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.deleteTask),
      exhaustMap(({ id }) =>
        this.taskService.deleteTask(id).pipe(
          map(() => TasksActions.deleteTaskSuccess({ id })),
          catchError((error) =>
            of(TasksActions.deleteTaskFailure({ error: error.error?.message || 'Failed to delete task' }))
          )
        )
      )
    )
  );

  loadTaskStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.loadTaskStats),
      switchMap(() =>
        this.taskService.getTaskStats().pipe(
          map((stats) => TasksActions.loadTaskStatsSuccess({ stats })),
          catchError((error) =>
            of(TasksActions.loadTaskStatsFailure({ error: error.error?.message || 'Failed to load stats' }))
          )
        )
      )
    )
  );
}
