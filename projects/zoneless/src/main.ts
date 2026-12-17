import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

/** Sin zone.js: zoneless es el default desde Angular 21 (no hay polyfills en angular.json). */
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
