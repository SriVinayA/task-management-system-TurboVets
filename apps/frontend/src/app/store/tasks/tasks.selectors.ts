import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState, adapter } from './tasks.reducer';
import { TaskStatus, TaskPriority } from '../../models';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');

const { selectAll, selectEntities, selectIds, selectTotal } = adapter.getSelectors();

export const selectAllTasks = createSelector(selectTasksState, selectAll);
export const selectTaskEntities = createSelector(selectTasksState, selectEntities);
export const selectTaskIds = createSelector(selectTasksState, selectIds);
export const selectTasksTotal = createSelector(selectTasksState, selectTotal);

export const selectTasksLoading = createSelector(
  selectTasksState,
  (state) => state.loading
);

export const selectTasksError = createSelector(
  selectTasksState,
  (state) => state.error
);

export const selectSelectedTask = createSelector(
  selectTasksState,
  (state) => state.selectedTask
);

export const selectTaskStats = createSelector(
  selectTasksState,
  (state) => state.stats
);

export const selectTaskById = (id: string) =>
  createSelector(selectTaskEntities, (entities) => entities[id]);

export const selectTasksByStatus = (status: TaskStatus) =>
  createSelector(selectAllTasks, (tasks) =>
    tasks.filter((task) => task.status === status)
  );

export const selectTasksByPriority = (priority: TaskPriority) =>
  createSelector(selectAllTasks, (tasks) =>
    tasks.filter((task) => task.priority === priority)
  );

export const selectOverdueTasks = createSelector(selectAllTasks, (tasks) =>
  tasks.filter(
    (task) =>
      task.dueDate &&
      new Date(task.dueDate) < new Date() &&
      task.status !== TaskStatus.DONE
  )
);

export const selectTasksGroupedByStatus = createSelector(
  selectAllTasks,
  (tasks) => {
    return {
      [TaskStatus.TODO]: tasks.filter(t => t.status === TaskStatus.TODO),
      [TaskStatus.IN_PROGRESS]: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS),
      [TaskStatus.IN_REVIEW]: tasks.filter(t => t.status === TaskStatus.IN_REVIEW),
      [TaskStatus.DONE]: tasks.filter(t => t.status === TaskStatus.DONE),
    };
  }
);
