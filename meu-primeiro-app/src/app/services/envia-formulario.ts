import { Service } from '@angular/core';

@Service()
export class EnviaFormulario { // Usado para compartilhar a lógica entre todos
    
  enviaInformacaoParaBack(info: string) { // Método, vai receber o evento
    console.log("Enviando para o backend")
  }
}
