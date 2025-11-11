import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';
import { TaskStatus } from '../../core/enums/task-status.enum';
import { TaskPriority } from '../../core/enums/task-priority.enum';
import { StatisticsPanelComponent } from '../../shared/components/statistics-panel/statistics-panel.component';
import { KanbanColumnComponent } from '../../shared/components/kanban-column/kanban-column.component';
import { TaskSearchComponent } from '../../shared/components/task-search/task-search.component';
import { PriorityFilterComponent } from '../../shared/components/priority-filter/priority-filter.component';

@Component({
  selector: 'dashboard',
  standalone: true,
  imports: [
    CommonModule,
    StatisticsPanelComponent,
    KanbanColumnComponent,
    TaskSearchComponent,
    PriorityFilterComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  private readonly _taskService = inject(TaskService);

  
  private readonly _searchQuery = signal<string>('');

  
  public readonly todoTasks = computed(() => 
    this._filterTasks(this._taskService.todoTasks())
  );

  public readonly inProgressTasks = computed(() => 
    this._filterTasks(this._taskService.inProgressTasks())
  );

  public readonly reviewTasks = computed(() => 
    this._filterTasks(this._taskService.reviewTasks())
  );

  public readonly doneTasks = computed(() => 
    this._filterTasks(this._taskService.doneTasks())
  );

  public readonly statistics = this._taskService.statistics;
  public readonly priorityFilter = this._taskService.priorityFilter;

  
  public readonly TaskStatus = TaskStatus;

  ngOnInit(): void {
    this._initialize();
  }

  public onTaskDrop(event: CdkDragDrop<Task[]>, newStatus: TaskStatus): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      const task = event.previousContainer.data[event.previousIndex];
      this._taskService.updateTaskStatus(task.id, newStatus);
    }
  }

  public onTaskClick(task: Task): void {
    console.log('Task clicked:', task);
    
  }

  public onSearchQueryChange(query: string): void {
    this._searchQuery.set(query.toLowerCase());
  }

  public onPriorityFilterChange(priority: TaskPriority | 'all'): void {
    this._taskService.setPriorityFilter(priority);
  }

  public onAddTask(): void {
    console.log('Add new task');
    
  }

  public onNewTaskClick(): void {
    this._handleNewTask();
  }

  private _initialize(): void {
    
  }

  private _filterTasks(tasks: Task[]): Task[] {
    const query = this._searchQuery();
    if (!query) {
      return tasks;
    }

    return tasks.filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    );
  }

  private _handleNewTask(): void {
    console.log('New task button clicked');
    
  }
}