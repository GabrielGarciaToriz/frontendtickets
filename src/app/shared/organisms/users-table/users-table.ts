import { Component } from '@angular/core';
import { Usuario } from '../../../core/models/usuario.model';
import { UserService } from '../../../core/services/user.service';
import { AsyncPipe } from '@angular/common';
import { map, Observable } from 'rxjs';
import { Result } from '../../../core/models/result.model';
import { CardUser, CardUserData } from '../../molecules/card-user/card-user';

@Component({
  selector: 'app-users-table',
  imports: [AsyncPipe, CardUser],
  templateUrl: './users-table.html',
})
export class UsersTable {
  usuarios$: Observable<CardUserData[]>

  constructor(private readonly usuarioService: UserService) {
    this.usuarios$ = this.usuarioService.obtenerUsuarios().pipe(
      map((usuarios: Usuario[]) => usuarios.map((u) => this.mapToCardUser(u)))
    );
  }

  private mapToCardUser(usuario: Usuario): CardUserData {
    return {
      idInterno: usuario.idUsuario,
      publicId: usuario.publicId,
      nombre: usuario.nombre,
      apellidoPaterno: usuario.apellidoPaterno,
      apellidoMaterno: usuario.apellidoMaterno,
      correo: usuario.correo,
      rol: usuario.rol?.rol ?? 'Sin Rol',
      iniciales: this.obtenerIniciales(usuario.nombre, usuario.apellidoPaterno),
      activo: usuario.activo
    }
  }

  private obtenerIniciales(nombre: string, apellido: string) {
    const name = nombre.charAt(0) ?? '';
    const lastName = apellido.charAt(0) ?? '';
    return (name + lastName).toUpperCase();
  }

}
