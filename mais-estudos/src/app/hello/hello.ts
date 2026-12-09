import { Component, signal, computed, effect } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello', // Nome da tag html que nos permite utilizar este componente em outro componentes
  styleUrl: './hello.css', // Referencia o arquivo css
  templateUrl: './hello.html', // Referencia o arquivo html
})
export class Hello { // protected só será referenciado no template
  protected title ='Welcome to Modern Angular!' // Pode ser acessado por qualquer outra classe que está extending a classe hello

  protected isDisable = false

  protected onClick() {
    console.log("Button clicked")
    this.isDisable = !this.isDisable
  }

  protected count = signal(0) // Valor inicial = 0

  protected doubleCount = computed(() => this.count() * 2) // Não acesso o signal diretamente. Depende do sinal count, quando o count atualiza o doubleCount atualizla automaticamente

  private  readonly countLog = effect(() => { // não fazemos referencia ao template
    console.log("Count chaged: ", this.count())
  })

  protected increaseCounter() {
    //count += 1
    this.count.update(value => value + 1) // Update o valor do signal, baseado no seu valor atual
  }

  protected decreaseCounter() {
    // count -= 1
    this.count.update(value => value - 1) // Update o valor do signal, baseado no seu valor atual
  }

  protected resetCounter() {
    this.count.set(0) // Irá colocar um valor diretamente no signal
  }
}
