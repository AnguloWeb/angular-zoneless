import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Pagina } from './app/pagina';

// Sin zone.js: no hay polyfills y zoneless es el modo por defecto desde Angular 21.
bootstrapApplication(Pagina, {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
  ],
}).catch((err) => console.error(err));
