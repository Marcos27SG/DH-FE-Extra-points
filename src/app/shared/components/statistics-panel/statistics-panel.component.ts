import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskStatistics } from '../../../core/models/task-statistics.model';

@Component({
  selector: 'statistics-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics-panel.component.html',
  styleUrls: ['./statistics-panel.component.scss']
})
export class StatisticsPanelComponent {
  @Input() public statistics: TaskStatistics | null = null;
}