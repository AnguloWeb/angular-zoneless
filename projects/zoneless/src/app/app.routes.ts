import { Routes } from '@angular/router';
import { Panel, PanelEager } from './panel';

export const routes: Routes = [
  { path: '', component: Panel },
  { path: 'eager', component: PanelEager },
];
