import { Routes } from '@angular/router';
import { Home } from './components/home/home';

export const routes: Routes = [
    { // No caminho vazio da tela inicial - http://localhost:4200/ - exibir o componente que está no html do home
        path: "",
        component: Home
    },
    { // No caminho home - http://localhost:4200/home - exibir o componente que está no html do home
        path: "home",
        component: Home
    }
];
