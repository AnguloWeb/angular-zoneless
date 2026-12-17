import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { iniciarChat } from './chat-widget';
import { crearProductos, Producto, zl } from './bench';

/** Fila con signals y OnPush: igual en las dos versiones. */
@Component({
  selector: 'app-fila',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span>{{ producto().nombre }}</span
    ><span>{{ precioFinal() }}</span>`,
  host: { class: 'fila' },
})
export class Fila {
  readonly producto = input.required<Producto>();
  readonly precioFinal = computed(() => {
    const p = this.producto();
    return (p.precio * (1 - p.descuento) * p.cantidad).toFixed(2);
  });
}

/** Componente «a la antigua» (tercer caso): Eager y un método en el template. */
@Component({
  selector: 'app-resumen',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<b data-qa="resumen">Total: {{ calcularTotal() }}</b>`,
})
export class Resumen {
  readonly productos = input.required<Producto[]>();

  calcularTotal(): string {
    zl.evaluaciones++;
    return this.productos()
      .reduce((suma, p) => suma + p.precio * (1 - p.descuento) * p.cantidad, 0)
      .toFixed(2);
  }
}

const TEMPLATE = `
  <header>
    <button data-qa="agregar" (click)="agregar()">Agregar</button>
    <b data-qa="total">Total: {{ total() }}</b>
    @if (eager) {
      <app-resumen [productos]="productos()" />
    }
  </header>
  <section class="lista">
    @for (p of productos(); track p.id) {
      <app-fila [producto]="p" />
    }
  </section>
`;

abstract class PanelBase {
  abstract readonly eager: boolean;
  readonly productos = signal(crearProductos(200));
  readonly total = computed(() =>
    this.productos()
      .reduce((suma, p) => suma + p.precio * (1 - p.descuento) * p.cantidad, 0)
      .toFixed(2),
  );

  constructor() {
    // El widget se inicia desde código de Angular (como pasa al integrar una librería en un componente).
    inject(DestroyRef).onDestroy(iniciarChat());
  }

  agregar(): void {
    this.productos.update((ps) =>
      ps.map((p, i) => (i === 5 ? { ...p, cantidad: p.cantidad + 1 } : p)),
    );
  }
}

@Component({
  selector: 'app-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Fila, Resumen],
  template: TEMPLATE,
})
export class Panel extends PanelBase {
  readonly eager = false;
}

@Component({
  selector: 'app-panel-eager',
  // Tercer caso, «como una app de antes»: la rama hasta el método es Eager (un Eager bajo un OnPush no marcado se salta).
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [Fila, Resumen],
  template: TEMPLATE,
})
export class PanelEager extends PanelBase {
  readonly eager = true;
}
