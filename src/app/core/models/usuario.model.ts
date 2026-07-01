import { Rol } from './catalogos/rol.model'
export interface Usuario {
    idUsuario: number;
    publicId: string;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    correo: string;
    password?: string;
    activo: boolean;
    rol: Rol
}