import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello', // Qual será a tag html que vai ser usado para representar este componente
  styleUrl: './hello.css', // Caminho dos arquivos de estilização
  templateUrl: './hello.html', // É informado o caminho do arquivo que irá conter o conteúdo visual do componente
})
export class Hello {
  @Input() name: string = 'Gabriel' // Estou inputando o dado name padrão, caso nenhum for passado, usado no atributo da classe que vai armazenar este valor

  clicked() { // Foi criado o método clicked que está sendo chamado em hello.html
    window.alert("Opa, você nos clicou")
  }
}
