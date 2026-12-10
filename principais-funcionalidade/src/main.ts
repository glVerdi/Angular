import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig) // Faz o start, o bootstrap da aplicação
  .catch((err) => console.error(err));
