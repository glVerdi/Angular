import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html',
})
export class Counter {
  count: number = 0
  increment(): void {
    this.count += this.count < 10 ? 1 : 0
  }
  decrement(): void {
    this.count -= this.count ? 1 : 0
  }
}
