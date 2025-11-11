import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskPriority } from '../../../core/enums/task-priority.enum';

@Component({
  selector: 'priority-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './priority-filter.component.html',
  styleUrls: ['./priority-filter.component.scss']
})
export class PriorityFilterComponent {
  @Input() public selectedPriority: TaskPriority | 'all' = 'all';
  @Output() public priorityFilterChange = new EventEmitter<TaskPriority | 'all'>();

  public readonly TaskPriority = TaskPriority;

  public onFilterChange(priority: TaskPriority | 'all'): void {
    this._emitFilterChange(priority);
  }

  private _emitFilterChange(priority: TaskPriority | 'all'): void {
    this.priorityFilterChange.emit(priority);
  }
}