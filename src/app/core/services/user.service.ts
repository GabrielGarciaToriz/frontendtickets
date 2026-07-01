import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development'
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Result } from '../models/result.model';
import { Usuario } from '../models/usuario.model';
@Injectable({ providedIn: 'root' })

export class UserService {
    private readonly http = inject(HttpClient)

    obtenerUsuarios(): Observable<Usuario[]> {
        return this.http.get<Result<Usuario>>(`${environment.urlUsuario}`).pipe(map((result) => result.objects ?? []));
    }

    obtenerUsuariosPorIdUsuario(idUsuario: number): Observable<Usuario | null> {
        return this.http.get<Result<Usuario>>(`${environment.urlUsuario}/${idUsuario}`).pipe(
            map((result) => result.object ?? null)
        );
    }
}