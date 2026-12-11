// Está dentro do index.html
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Header } from './components/header/header';
import { Content } from './components/content/content';

@Component({
  imports: [RouterOutlet, RouterLink, Header, Content], // Importar as classes dos componentes (os arquivos .ts) em que faz a referencia
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  appTitulo = 'Título do Header'

  receberValor(texto: string) { // Valor recebido co componente filho
    console.log('Valor recebido: ' + texto)
  }
}
