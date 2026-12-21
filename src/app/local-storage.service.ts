import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  setItem<T>(key: string, volue: T): void {
    localStorage.setItem(key, JSON.stringify(volue));
  }
  getItem<T>(key: string): T | null {
    const saved: string | null = localStorage.getItem(key);
    if(!saved) {
      return null;
    }
    return JSON.parse(saved);
  }
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }
  clear(): void {
    localStorage.clear();
  }
}
