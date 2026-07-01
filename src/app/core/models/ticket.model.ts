import { Categoria } from "./catalogos/categoria.model";
import { EstadoTicket } from "./catalogos/estado-ticket.model";
import { Prioridad } from "./catalogos/prioridad.model";
import { Usuario } from "./usuario.model";

export interface Ticket {
    idTicket: number;
    titulo: string;
    descripcion: string;
    prioridad: Prioridad;
    fechaCreación: string;
    fechaModiciación: string;
    fechaCierre: string | null;
    categoria: Categoria;
    estadoTicket: EstadoTicket;
    usuarioCreador: Usuario;
    usuarioAsignado: Usuario;
}