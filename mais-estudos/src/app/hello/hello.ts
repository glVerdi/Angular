import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello', // Nome da tag html que nos permite utilizar este componente em outro componentes
  styleUrl: './hello.css', // Referencia o arquivo css
  templateUrl: './hello.html', // Referencia o arquivo html
})
export class Hello {
  protected title ='Welcome to Modern Angular!' // Pode ser acessado por qualquer outra classe que está extending a classe hello
  protected isDisable = false
  protected onClick() {
    console.log("Button clicked")
    this.isDisable = !this.isDisable
  }
}
