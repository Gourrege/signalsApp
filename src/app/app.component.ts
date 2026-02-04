import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CounterService } from './service/counter.service';
import { Child1Component } from "./child1/child1.component";
import { Child2Component } from "./child2/child2.component";

@Component({
  selector: 'app-root',
  imports: [CommonModule, Child1Component, Child2Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'signalsApp';

  constructor(public counter: CounterService) {}

  increment() {this.counter.increment();}
  decrement() {this.counter.decrement();}
}
