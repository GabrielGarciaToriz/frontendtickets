import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface CardUserData {
  idInterno: number;
  publicId: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correo: string;
  rol: string;
  iniciales: string;
  activo: boolean;
}
@Component({
  standalone: true,
  selector: 'card-user',
  imports: [CommonModule],
  templateUrl: './card-user.html',
})

export class CardUser {
  @Input({ required: true }) user!: CardUserData;
}
