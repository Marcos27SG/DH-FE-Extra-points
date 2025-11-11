import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDropList, CdkDrag, CdkDragDrop } from '@angular/cdk/drag-drop';
import { Task } from '../../../core/models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'kanban-column',
  standalone: true,
  imports: [CommonModule, CdkDropList, CdkDrag, TaskCardComponent],
  templateUrl: './kanban-column.component.html',
  styleUrls: ['./kanban-column.component.scss']
})
export class KanbanColumnComponent {
  @Input() public title: string = '';
  @Input() public tasks: Task[] = [];
  @Input() public columnId: string = '';
  @Input() public cdkDropListConnectedTo: string[] = []; 
  @Output() public kanbanColumnTaskDrop = new EventEmitter<CdkDragDrop<Task[]>>();
  @Output() public kanbanColumnTaskClick = new EventEmitter<Task>();
  @Output() public kanbanColumnAddTask = new EventEmitter<void>();

  public onTaskDrop(event: CdkDragDrop<Task[]>): void {
    this._emitTaskDrop(event);
  }

  public onTaskClick(task: Task): void {
    this._emitTaskClick(task);
  }

  public onAddTask(): void {
    this._emitAddTask();
  }

  private _emitTaskDrop(event: CdkDragDrop<Task[]>): void {
    this.kanbanColumnTaskDrop.emit(event);
  }

  private _emitTaskClick(task: Task): void {
    this.kanbanColumnTaskClick.emit(task);
  }

  private _emitAddTask(): void {
    this.kanbanColumnAddTask.emit();
  }
}