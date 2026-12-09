import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hello } from './hello/hello';
import { Counter } from './counter/counter';

@Component({
  imports: [RouterOutlet, Hello, Counter], // Tenho que fazer o import do componente em que estou alterando e quero que apareça
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('teste');
}
