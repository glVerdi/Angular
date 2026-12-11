import { Component, inject } from '@angular/core';
import { Storage } from '../../services/storage';
import { IPost, JsonPlaceholder } from '../../services/json-placeholder';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [FormsModule, ReactiveFormsModule],
  selector: 'app-content',
  styleUrl: './content.css',
  templateUrl: './content.html',
})
export class Content {
  // Formulário react forms
  usuarioForm = new FormGroup({
    name: new FormControl('', [Validators.required])
  })

  enviarFormulario() {
    console.log('Formulário: ', this.usuarioForm)
  }

/*  Formulários templates driven form

  nomeUsuario = ''

  enviarFormulario(userForm: any) {
    console.log('Finalizado: ', this.nomeUsuario, userForm)
  } */

/*   postsList: IPost[] = []
  // readonly _storageService = inject(Storage) // Propriedade (_StorageService) que vai guardar a instancia da classe Storage (service), para consumir ele. O readonly tu não vai modificar o _storageService, só vai alocar a instancia e só
  readonly _jsonPlaceHolderService = inject(JsonPlaceholder) // Injeção de dependencia do service

  ngOnInit() { // Executado assim que o componente é criado
    this._jsonPlaceHolderService.getPosts().subscribe( // Faz a requisição http
      (response) => { // Requisição com sucesso, executa esse
        console.log('Response: ', response)
        this.postsList = response
      }
    )
  } */
}
