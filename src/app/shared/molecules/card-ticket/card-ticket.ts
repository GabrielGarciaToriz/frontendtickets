import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface CardTicketData {
  idTicket: number;
  titulo: string;
  descripcion: string;
  prioridad: string;
  categoria: string;
  estado: string;
  fechaCreacion: string;
  usuarioCreador: string;
  usuarioAsignado: string;
  inicialesAsignado: string;
}

@Component({
  selector: 'card-ticket',
  imports: [CommonModule],
  templateUrl: './card-ticket.html',
})
export class CardTicket {
  @Input({ required: true }) ticket!: CardTicketData;
  get estadoClasses(): string {
    switch (this.ticket.estado) {
      case 'ABIERTO':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'EN_PROGRESO':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'RESUELTO':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'CERRADO':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  }
  get prioridadClasses(): string {
    switch (this.ticket.prioridad) {
      case 'ALTA':
        return 'bg-red-100 text-red-800 border-red-200';  
      case 'MEDIA':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'BAJA':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'CRITICA':
        return 'bg-red-100 text-red-800 border-red-500';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  }
}
