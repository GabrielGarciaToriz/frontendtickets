import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { environment } from "../../../environments/environment.development";
import { Result } from "../models/result.model";
import { Prioridad } from "../models/catalogos/prioridad.model";
import { Categoria } from "../models/catalogos/categoria.model";
import { Rol } from "../models/catalogos/rol.model";
import { EstadoTicket } from "../models/catalogos/estado-ticket.model";

@Injectable({ providedIn: 'root' })
export class CatalogoService {
    private readonly http = inject(HttpClient)
    obtenerPrioridad(): Observable<Prioridad[]> {
        return this.http.get<Result<Prioridad>>(`${environment.urlPrioridad}`).pipe(map((result => result.objects ?? [])))
    }
    obtenerCategoria(): Observable<Categoria[]> {
        return this.http.get<Result<Categoria>>(`${environment.urlCategoria}`).pipe(map((result) => result.objects ?? []))
    }
    obtenerRol(): Observable<Rol[]> {
        return this.http.get<Result<Rol>>(`${environment.urlRoles}`).pipe(map((result) => result.objects ?? []))
    }
    obtenerEstadoTicket(): Observable<EstadoTicket[]> {
        return this.http.get<Result<EstadoTicket>>(`${environment.urlEstadoTicket}`).pipe(map((result) => result.objects ?? []))
    }
}