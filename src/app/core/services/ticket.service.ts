import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Ticket } from '../models/ticket.model';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { Result } from '../models/result.model';
export interface CrearTicketPayload {
  titulo: string | null | undefined;
  descripcion: string | null | undefined;
  idCategoria: number;
  idPrioridad: number;
  idEstado: number;
  idUsuarioCreador: number;
}
@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly http = inject(HttpClient);

  obtenerTickets(): Observable<Ticket[]> {
    return this.http
      .get<Result<Ticket>>(`${environment.urlTicket}`)
      .pipe(map((result) => result.objects ?? []));
  }

  obtenerTicketsPorId(idUsuario: number): Observable<Ticket[]> {
    return this.http
      .get<Result<Ticket>>(`${environment.urlTicketCreador}/` + idUsuario)
      .pipe(map((result) => result.objects ?? []));
  }
  crearTicket(payload: CrearTicketPayload): Observable<Ticket> {
    return this.http.post<Result<Ticket>>(`${environment.urlTicket}/agregar`, payload).pipe(
      map((result) => {
        if (!result.object) throw new Error(result.errorMessage || 'Error al crear ticket');
        return result.object;
      }),
    );
  }
}
