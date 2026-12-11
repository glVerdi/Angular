import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Storage } from '../../services/storage';

@Component({
  imports: [FormsModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  @Input() titulo: string = ''
  @Output() textoEmit = new EventEmitter<string>()

  emitirValor() {
    this.textoEmit.emit('Texto do componente filho')
  }

  readonly _storageService = inject(Storage) // Propriedade (_StorageService) que vai guardar a instancia da classe Storage (service), para consumir ele. O readonly tu não vai modificar o _storageService, só vai alocar a instancia e só

  atualizar() {
    this._storageService.atualizarUsuario()
  }


  tituloHeader = 'Gabriel'
/*   valorInput = 'Valor Inicial'
  aplicarClasse = false
  estiloCor = 'orange'
  tipoUsuario: 'feliz' | 'legal' = 'feliz'

  usuarios = [
    {
      id: 0,
      nome: 'Gabriel 😎'
    },
    {
      id: 1,
      nome: 'Maria 😊'
    }
  ]

  atualizarTitulo() {
    this.estiloCor = 'red'
    this.aplicarClasse = !this.aplicarClasse
    console.log(this.valorInput)
  }*/
}
