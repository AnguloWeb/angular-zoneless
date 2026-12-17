import { mergeApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

/** Con zone.js: misma app, zone.js en polyfills (angular.json) y provideZoneChangeDetection. Es lo único que cambia. */
bootstrapApplication(
  App,
  mergeApplicationConfig(appConfig, {
    providers: [provideZoneChangeDetection({ eventCoalescing: true })],
  }),
).catch((err) => console.error(err));
