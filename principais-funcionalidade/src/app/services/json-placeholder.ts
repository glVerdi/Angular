import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class JsonPlaceholder {
  private readonly _hhtpClient = inject(HttpClient)

  getPosts() {
    return this._hhtpClient.get('https://jsonplaceholder.typicode.com/posts')
  }
}
