import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

type Notificacion = { id: number; texto: string };

/** A la antigua: asigna la respuesta a una propiedad normal dentro del subscribe. */
@Component({
  selector: 'app-notificaciones-antiguas',
  template: `<p class="contador" data-qa="contador-antiguo">
    {{ total }}
  </p>`,
})
export class NotificacionesAntiguas {
  total = 0;

  constructor() {
    inject(HttpClient)
      .get<Notificacion[]>('api/notificaciones.json')
      .subscribe((lista) => (this.total = lista.length));
  }
}

/** Con toSignal: la respuesta llega a un signal, que avisa a Angular. */
@Component({
  selector: 'app-notificaciones',
  template: `<p class="contador" data-qa="contador">{{ total() }}</p>`,
})
export class Notificaciones {
  readonly total = toSignal(
    inject(HttpClient)
      .get<Notificacion[]>('api/notificaciones.json')
      .pipe(map((lista) => lista.length)),
    { initialValue: 0 },
  );
}
