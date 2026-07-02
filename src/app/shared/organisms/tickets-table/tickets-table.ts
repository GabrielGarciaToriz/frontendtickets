import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { CardTicket, CardTicketData } from '../../molecules/card-ticket/card-ticket';
import { map, Observable } from 'rxjs';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-tickets-table',
  imports: [AsyncPipe, CardTicket],
  templateUrl: './tickets-table.html',
})
export class TicketsTable {
  tickets$: Observable<CardTicketData[]>;
  constructor(private readonly ticketService: TicketService) {
    this.tickets$ = this.ticketService
      .obtenerTickets()
      .pipe(map((tickets: Ticket[]) => tickets.map((t) => this.mapToCardTicket(t))));
  }

  private mapToCardTicket(ticket: Ticket): CardTicketData {
    return {
      idTicket: ticket.idTicket,
      titulo: ticket.titulo,
      descripcion: ticket.descripcion,
      prioridad: ticket.prioridad?.prioridad ?? 'SIN PRIORIDAD',
      categoria: ticket.categoria?.categoria ?? 'SIN CATEGORIA',
      estado: ticket.estadoTicket?.estado ?? 'SIN ESTADO',
      fechaCreacion: this.formatearFecha(ticket.fechaCreación),
      usuarioCreador:
        `${ticket.usuarioCreador?.nombre ?? ''} ${ticket.usuarioCreador?.apellidoPaterno ?? ''}`.trim(),
      usuarioAsignado:
        `${ticket.usuarioAsignado?.nombre ?? ''} ${ticket.usuarioAsignado?.apellidoPaterno ?? ''}`.trim(),
      inicialesAsignado: this.obtenerIniciales(
        ticket.usuarioAsignado?.nombre,
        ticket.usuarioAsignado?.apellidoPaterno,
      ),
    };
  }
  private obtenerIniciales(nombre?: string, apellido?: string): string {
    const n = nombre?.charAt(0) ?? '';
    const a = apellido?.charAt(0) ?? '';
    return (n + a).toUpperCase();
  }
  private formatearFecha(fechaIso: string): string {
    if (!fechaIso) return '';
    const fecha = new Date(fechaIso);
    return fecha.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
