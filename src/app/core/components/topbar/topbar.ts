import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './topbar.html',
})
export class Topbar implements OnInit {
  nombreCompleto = '';
  rol = '';
  esAdmin = false;

  links = [
    { label: 'Mis tickets', icon: 'bi bi-ticket-perforated', route: '/me' },
    { label: 'Todos los tickets', icon: 'bi bi-list-ul', route: '/tickets', soloAdmin: true },
    { label: 'Usuarios', icon: 'bi bi-people', route: '/usuarios', soloAdmin: true },
    { label: 'Registro', icon: 'bi bi-person-plus', route: '/register', soloAdmin: true },
  ];

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.nombreCompleto = this.authService.obtenerNombre() ?? 'Usuario';
    this.rol = this.authService.obtenerRol() ?? '';
    this.esAdmin = this.rol === 'ROLE_ADMINISTRADOR';
  }

  get linksVisibles() {
    return this.links.filter((l) => !l.soloAdmin || this.esAdmin);
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}