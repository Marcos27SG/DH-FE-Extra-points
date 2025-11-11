// src/app/core/services/storage.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly _storageKey = 'task-manager-tasks';

  public saveTasks<T>(tasks: T[]): void {
    try {
      const serialized = JSON.stringify(tasks);
      localStorage.setItem(this._storageKey, serialized);
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  public loadTasks<T>(): T[] | null {
    try {
      const serialized = localStorage.getItem(this._storageKey);
      if (serialized === null) {
        return null;
      }
      return JSON.parse(serialized);
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      return null;
    }
  }

  public clearTasks(): void {
    try {
      localStorage.removeItem(this._storageKey);
    } catch (error) {
      console.error('Error clearing tasks from localStorage:', error);
    }
  }

  public saveTheme(theme: string): void {
    try {
      localStorage.setItem('task-manager-theme', theme);
    } catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  }

  public loadTheme(): string | null {
    try {
      return localStorage.getItem('task-manager-theme');
    } catch (error) {
      console.error('Error loading theme from localStorage:', error);
      return null;
    }
  }
}