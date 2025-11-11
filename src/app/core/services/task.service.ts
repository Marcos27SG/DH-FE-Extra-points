import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Task } from '../models/task.model';
import { TaskStatistics } from '../models/task-statistics.model';
import { TaskStatus } from '../enums/task-status.enum';
import { TaskPriority } from '../enums/task-priority.enum';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly _storageService = inject(StorageService);

  
  private readonly _tasks = signal<Task[]>(this._loadInitialTasks());

  
  private readonly _priorityFilter = signal<TaskPriority | 'all'>('all');

  
  public readonly todoTasks = computed(() => 
    this._filterByPriority(this._tasks().filter(task => task.status === TaskStatus.TODO))
  );

  public readonly inProgressTasks = computed(() => 
    this._filterByPriority(this._tasks().filter(task => task.status === TaskStatus.IN_PROGRESS))
  );

  public readonly reviewTasks = computed(() => 
    this._filterByPriority(this._tasks().filter(task => task.status === TaskStatus.REVIEW))
  );

  public readonly doneTasks = computed(() => 
    this._filterByPriority(this._tasks().filter(task => task.status === TaskStatus.DONE))
  );

  
  public readonly statistics = computed<TaskStatistics>(() => {
    const tasks = this._tasks();
    const now = new Date();

    return {
      total: tasks.length,
      inProgress: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
      completed: tasks.filter(t => t.status === TaskStatus.DONE).length,
      overdue: tasks.filter(t => new Date(t.dueDate) < now && t.status !== TaskStatus.DONE).length
    };
  });

  
  public readonly priorityFilter = this._priorityFilter.asReadonly();

  constructor() {
    
    effect(() => {
      const tasks = this._tasks();
      this._storageService.saveTasks(tasks);
    });
  }

  
  public updateTaskStatus(taskId: string, newStatus: TaskStatus): void {
    this._tasks.update(tasks =>
      tasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }

  public createTask(taskData: Omit<Task, 'id' | 'createdAt'>): Observable<Task> {
    const newTask: Task = {
      ...taskData,
      id: this._generateId(),
      createdAt: new Date()
    };

    
    return of(newTask).pipe(
      delay(500)
    );
  }

  public addTask(task: Task): void {
    this._tasks.update(tasks => [...tasks, task]);
  }

  public deleteTask(taskId: string): void {
    this._tasks.update(tasks => tasks.filter(task => task.id !== taskId));
  }

  public getTasks(): Task[] {
    return this._tasks();
  }

  public setPriorityFilter(priority: TaskPriority | 'all'): void {
    this._priorityFilter.set(priority);
  }

  public clearAllTasks(): void {
    this._tasks.set([]);
    this._storageService.clearTasks();
  }

  public resetToDefaultTasks(): void {
    const defaultTasks = this._getDefaultTasks();
    this._tasks.set(defaultTasks);
  }

  
  private _generateId(): string {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private _loadInitialTasks(): Task[] {
    const storedTasks = this._storageService.loadTasks<Task>();
    
    if (storedTasks && storedTasks.length > 0) {
      
      return storedTasks.map(task => ({
        ...task,
        dueDate: new Date(task.dueDate),
        createdAt: new Date(task.createdAt)
      }));
    }

    return this._getDefaultTasks();
  }

  private _filterByPriority(tasks: Task[]): Task[] {
    const filter = this._priorityFilter();
    if (filter === 'all') {
      return tasks;
    }
    return tasks.filter(task => task.priority === filter);
  }

  private _getDefaultTasks(): Task[] {
    return [
      {
        id: '1',
        title: 'Design new landing page',
        description: 'Create mockups for the new landing page design',
        status: TaskStatus.TODO,
        priority: TaskPriority.HIGH,
        dueDate: new Date(2025, 10, 15),
        createdAt: new Date(2025, 10, 5)
      },
      {
        id: '2',
        title: 'Implement authentication',
        description: 'Add JWT authentication to the API',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        dueDate: new Date(2025, 10, 12),
        createdAt: new Date(2025, 10, 3)
      },
      {
        id: '3',
        title: 'Write unit tests',
        description: 'Add unit tests for the task service',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(2025, 10, 20),
        createdAt: new Date(2025, 10, 6)
      },
      {
        id: '4',
        title: 'Code review PR #123',
        description: 'Review pull request for new feature',
        status: TaskStatus.REVIEW,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(2025, 10, 11),
        createdAt: new Date(2025, 10, 8)
      },
      {
        id: '5',
        title: 'Update documentation',
        description: 'Update API documentation with new endpoints',
        status: TaskStatus.DONE,
        priority: TaskPriority.LOW,
        dueDate: new Date(2025, 10, 8),
        createdAt: new Date(2025, 10, 1)
      },
      {
        id: '6',
        title: 'Fix bug in payment module',
        description: 'Resolve the issue with payment processing',
        status: TaskStatus.TODO,
        priority: TaskPriority.HIGH,
        dueDate: new Date(2025, 10, 9),
        createdAt: new Date(2025, 10, 7)
      },
      {
        id: '7',
        title: 'Optimize database queries',
        description: 'Improve performance of slow queries',
        status: TaskStatus.REVIEW,
        priority: TaskPriority.MEDIUM,
        dueDate: new Date(2025, 10, 18),
        createdAt: new Date(2025, 10, 4)
      }
    ];
  }
}