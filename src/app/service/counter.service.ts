import { Injectable, signal, computed} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CounterService {

  // writable signal
  private readonly count = signal(0);

  // computed signal
  readonly doubleCount = computed(() => this.count() * 2);

  increment(): void {
    this.count.update(v => v + 1);
  }

  decrement(): void {
    this.count.update(v => Math.max(0, v - 1));
  }

  getCount() {
    return this.count; // consumers read it like getCount()()
  }
}
