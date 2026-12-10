import { Component, inject } from '@angular/core';
import { Storage } from '../../services/storage';
import { JsonPlaceholder } from '../../services/json-placeholder';

@Component({
  imports: [],
  selector: 'app-content',
  styleUrl: './content.css',
  templateUrl: './content.html',
})
export class Content {
  postsList = []
  readonly _storageService = inject(Storage) // Propriedade (_StorageService) que vai guardar a instancia da classe Storage (service), para consumir ele. O readonly tu não vai modificar o _storageService, só vai alocar a instancia e só
  readonly _jsonPlaceHolderService = inject(JsonPlaceholder)

  ngOnInit() {
    this._jsonPlaceHolderService.getPosts().subscribe(
      (response) => {
        console.log('Response: ', response)
      } // Requisição com sucesso, executa esse
    )
  }
}
