import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './components/home/home';

@Component({
  imports: [RouterOutlet, Home], // O componete app irá utilizar o componente home
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('meu-primeiro-app');
  
  submit(event: any) {
    console.log(event)
  }

  logar(event: string) {
    console.log(event)
  }
}
