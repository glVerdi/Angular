import { Routes } from '@angular/router';
import { Header } from './components/header/header';
import { Content } from './components/content/content';

export const routes: Routes = [ // Colocar todas as rotas da aplicação
   { path: 'header', component: Header }, // Quando colocar na url /header, vai carregar o componente header
  { path: 'content', component: Content } // Quando colocar na url /content, vai carregar o componente content
];
