import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';

/** El reloj «a la antigua»: una propiedad normal que cambia en un setInterval. */
@Component({
  selector: 'app-reloj-antiguo',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <p class="hora" data-qa="hora-antigua">
      {{ hora.toLocaleTimeString('es') }}
    </p>
    <button data-qa="marcar" (click)="favorito = !favorito">
      {{ favorito ? '★' : '☆' }} Favorito
    </button>
  `,
})
export class RelojAntiguo implements OnInit, OnDestroy {
  hora = new Date();
  favorito = false;
  private intervalo?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.intervalo = setInterval(() => (this.hora = new Date()), 1000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalo);
  }
}
