import { Component } from '@angular/core';
import { Notificaciones, NotificacionesAntiguas } from './notificaciones';
import { Reloj } from './reloj';
import { RelojAntiguo } from './reloj-antiguo';

/** Demo sin zone.js: a la izquierda, el código a la antigua; a la derecha, con signals. */
@Component({
  selector: 'app-root',
  imports: [RelojAntiguo, Reloj, NotificacionesAntiguas, Notificaciones],
  templateUrl: './pagina.html',
  styleUrl: './pagina.css',
})
export class Pagina {}
