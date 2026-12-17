# Zoneless en Angular

El código del video **Zoneless en Angular** del canal: la app de los relojes y la misma app medida con zone.js y sin él.

▶ Video: https://www.youtube.com/watch?v=z42IoVJ114s

Angular 22, componentes standalone y código formateado con Prettier.

## Qué hay aquí

| App | Qué es |
|---|---|
| `relojes` | La app que se ve en el video: el reloj y las notificaciones en su versión antigua (propiedades normales, que dependen de zone.js) y con signals, y lo que deja de actualizarse sin zone.js |
| `sinzone` | La app de la medición, zoneless (`projects/zoneless/src/main.ts`) |
| `conzone` | La misma app con zone.js (`main.zone.ts`, `provideZoneChangeDetection({ eventCoalescing: true })`) |

En `/` hay un widget de chat iniciado desde un componente que revisa cada 100 ms sin tocar datos: con zone.js, cada
revisión dispara un ciclo de detección de cambios; sin zone.js, ninguno. En `/eager`, lo mismo con un componente
`Eager` que llama a `calcularTotal()` en su template.

## Cómo correrlo

Necesitas Node.js 24.15 o más nuevo (el que pide Angular CLI 22.3).

```bash
npm install
npx ng serve relojes        # http://localhost:4200
npx ng build relojes        # build de producción en dist/relojes
```

## Licencia

MIT. Úsalo, cópialo y adáptalo para tus proyectos.
