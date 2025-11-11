import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { TaskStatus } from '../../../core/enums/task-status.enum';
import { TaskPriority } from '../../../core/enums/task-priority.enum';

@Component({
  selector: 'task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input() public task!: Task;
  @Output() public taskCardClick = new EventEmitter<Task>();
  @Output() public taskCardToggleDone = new EventEmitter<Task>();

  public readonly TaskStatus = TaskStatus;
  public onCardClick(): void {
    this._emitCardClick();
  }

  public onToggleDone(event: Event): void {
    event.stopPropagation();
    this._emitToggleDone();
  }

  public getPriorityClass(): string {
    return `task-card--${this.task.priority}`;
  }

  public isOverdue(): boolean {
    return new Date(this.task.dueDate) < new Date() && this.task.status !== TaskStatus.DONE;
  }

  public formatDate(date: Date): string {
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}`;
  }

  private _emitCardClick(): void {
    this.taskCardClick.emit(this.task);
  }

  private _emitToggleDone(): void {
    this.taskCardToggleDone.emit(this.task);
  }
}