import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  isLoading = signal(false);

  start() {
    this.isLoading.set(true);
  }

  stop() {
    this.isLoading.set(false);
  }

  set(value: boolean) {
    this.isLoading.set(value);
  }
}


