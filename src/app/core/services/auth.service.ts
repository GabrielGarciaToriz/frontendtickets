import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { map, Observable, tap } from "rxjs";
import { Result } from "../models/result.model";
import { environment } from "../../../environments/environment.development";

export interface JwtPayload {
    sub: string;
    rol: string;
    publicId: string;
    idUsuario: number;
    nombreCompleto: string;
    exp: number;
}

interface AuthResponse {
    token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly http = inject(HttpClient)
    private readonly router = inject(Router)

    private readonly TOKEN_KEY = 'token';

    sesionActiva = signal<boolean>(this.hayToken())

    login(correo: string, password: string): Observable<void> {
        return this.http
            .post<Result<AuthResponse>>(`${environment.urlAuth}`, { correo, password })
            .pipe(
                map((result) => {
                    if (!result.object?.token) throw new Error(result.errorMessage || 'Error al iniciar sesión');
                    return result.object.token;
                }),
                tap((token) => {
                    sessionStorage.setItem(this.TOKEN_KEY, token);
                    this.sesionActiva.set(true);
                }),
                map(() => void 0)
            );
    }

    logout(): void {
        sessionStorage.removeItem(this.TOKEN_KEY);
        this.sesionActiva.set(false);
        this.router.navigate(['/login']);
    }

    obtenerToken(): string | null {
        return sessionStorage.getItem(this.TOKEN_KEY)
    }

    hayToken(): boolean {
        return !!sessionStorage.getItem(this.TOKEN_KEY)
    }

    obtenerPayload(): JwtPayload | null {
        const token = this.obtenerToken();
        if (!token) return null;
        try {
            return this.decodePayload(token);
        } catch {
            return null;
        }
    }

    obtenerRol(): string {
        return this.obtenerPayload()?.rol ?? '';
    }

    obtenerNombre(): string {
        return this.obtenerPayload()?.nombreCompleto ?? '';
    }
    obtenerIdUsuario(): number | null {
        return this.obtenerPayload()?.idUsuario ?? null;
    }

    obtenerPublicId(): string {
        return this.obtenerPayload()?.publicId ?? '';
    }

    estaAutenticado(): boolean {
        const payload = this.obtenerPayload();
        if (!payload) return false;
        return payload.exp * 1000 > Date.now();
    }

    private decodePayload(token: string): JwtPayload {
        const base64 = token.split('.')[1];
        const base64Fixed = base64.replace(/-/g, '+').replace(/_/g, '/');
        const jsonBytes = Uint8Array.from(atob(base64Fixed), (c) => c.charCodeAt(0));
        const json = new TextDecoder('utf-8').decode(jsonBytes);
        return JSON.parse(json) as JwtPayload;
    }
}