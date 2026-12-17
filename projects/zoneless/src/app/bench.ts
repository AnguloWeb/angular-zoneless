/**
 * Contadores que lee el benchmark (Playwright): ciclos de detección de cambios (afterEveryRender) y cuántas veces se
 * ejecutó el método del template del componente Eager.
 */
export type ZonelessBench = { ciclos: number; evaluaciones: number };
export const zl = ((globalThis as unknown as { __zl?: ZonelessBench }).__zl ??= {
  ciclos: 0,
  evaluaciones: 0,
});

export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  descuento: number;
  cantidad: number;
};
export const crearProductos = (n: number): Producto[] =>
  Array.from({ length: n }, (_, i) => ({
    id: i,
    nombre: `Producto ${i + 1}`,
    precio: 10 + ((i * 37) % 90),
    descuento: ((i * 13) % 30) / 100,
    cantidad: 1,
  }));
