import { Component, DestroyRef, inject, signal } from '@angular/core';

/** El mismo reloj con un signal: cada set avisa a Angular. */
@Component({
  selector: 'app-reloj',
  template: `
    <p class="hora" data-qa="hora">
      {{ hora().toLocaleTimeString('es') }}
    </p>
  `,
})
export class Reloj {
  readonly hora = signal(new Date());

  constructor() {
    const intervalo = setInterval(() => this.hora.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(intervalo));
  }
}
