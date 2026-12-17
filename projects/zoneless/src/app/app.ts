import {
  afterEveryRender,
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { zl } from './bench';

// Raíz Eager (sin bindings propios): así el tercer caso puede tener una rama Eager completa, como una app de antes.
// Con OnPush en la raíz, un componente Eager debajo de un padre OnPush no marcado se salta y no mediría nada.
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  constructor() {
    // Un ciclo de detección de cambios = un render de la aplicación.
    afterEveryRender(() => zl.ciclos++);
    afterNextRender(() => performance.mark('primer-render'));
  }
}
