import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'task-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-search.component.html',
  styleUrls: ['./task-search.component.scss']
})
export class TaskSearchComponent {
  @Output() public taskSearchQueryChange = new EventEmitter<string>();

  public readonly searchTerm = signal<string>('');
  private readonly _searchSubject = new Subject<string>();

  constructor() {
    this._initializeSearch();
  }

  ngOnDestroy(): void {
    this._finalize();
  }

  public onSearchInput(value: string): void {
    this.searchTerm.set(value);
    this._searchSubject.next(value);
  }

  private _initializeSearch(): void {
    this._searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(query => this._emitQueryChange(query));
  }

  private _emitQueryChange(query: string): void {
    this.taskSearchQueryChange.emit(query);
  }

  private _finalize(): void {
    this._searchSubject.complete();
  }
}
