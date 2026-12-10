import { Service } from '@angular/core';

@Service()
export class Storage {
  usuarioAtual = 'Gabriel'

  atualizarUsuario() {
    this.usuarioAtual = 'Maria'
  }
}
