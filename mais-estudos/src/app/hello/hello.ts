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
  // signals: usar para estados locasi ou compartilhados
  // computed signals: usar quando um dado depende de outro(s)
  // effects: usar apenas para efeitos colaterais fora da renderização normal

  protected count = signal(0) // Valor inicial = 0

  protected doubleCount = computed(() => this.count() * 2) // Não acesso o signal diretamente. Depende do sinal count, quando o count atualiza o doubleCount atualizla automaticamente. Retorna um valor

  private  readonly countLog = effect(() => { // não fazemos referencia ao template
    console.log("Count chaged: ", this.count())
  })

  protected increaseCounter() { // Sabe exatamente onde o valor irá aparecer no template
    //count += 1
    this.count.update(value => value + 1) // Update o valor do signal, baseado no seu valor atual
  }

  protected decreaseCounter() { // Sabe exatamente onde o valor irá aparecer no template
    // count -= 1
    this.count.update(value => value - 1) // Update o valor do signal, baseado no seu valor atual
  }

  protected resetCounter() { // Sabe exatamente onde o valor irá aparecer no template
    this.count.set(0) // Irá colocar um valor diretamente no signal
  }
}
