import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { EnviaFormulario } from '../../services/envia-formulario';

@Component({
  imports: [], //Colocar os módulos feitos por terceiros, o que o componente vai usar
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private enviaFormularioService = inject(EnviaFormulario) // Compartilha a lógica
  // Estados
  name = "Gabriel"
  idButton = "hjsdhajdh"
  deveMostrarTitulo = false
  listItems = ["Um", "Dois", "Três"]

  @Input("name") teste!: string // Passar informação de um componente para o outro, o filho recebe a informação do pai
  @Output() emitindoValorName = new EventEmitter<string>(); // Passa a informação do filho para o pai

  //atualaizaBooleana(valor: boolean) {
  //  this.meuBooleano = valor
  //}

  submit(){ // Compartilha a lógica
    this.emitindoValorName.emit(this.name)
    this.enviaFormularioService.enviaInformacaoParaBack("Enviando informação")
  }

}
