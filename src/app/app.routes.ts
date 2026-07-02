import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login',    loadComponent: () => import('./shared/organisms/login-form/login-form').then(m => m.LoginForm) },
  { path: 'register', loadComponent: () => import('./shared/organisms/profile-form/profile-form').then(m => m.ProfileForm) },
  { path: 'tickets',  canActivate: [authGuard], loadComponent: () => import('./shared/organisms/tickets-table/tickets-table').then(m => m.TicketsTable) },
  { path: 'tickets/asignados', canActivate: [authGuard], loadComponent: () => import('./shared/organisms/tickets-table/tickets-table').then(m => m.TicketsTable) },
  { path: 'ticket-form', canActivate: [authGuard], loadComponent: () => import('./shared/organisms/ticket-form/ticket-form').then(m => m.TicketForm) },
  { path: 'usuarios', canActivate: [authGuard], loadComponent: () => import('./shared/organisms/users-table/users-table').then(m => m.UsersTable) },
  { path: 'table',    canActivate: [authGuard], loadComponent: () => import('./shared/organisms/users-table/users-table').then(m => m.UsersTable) },
  { path: 'me', canActivate: [authGuard], loadComponent: () => import('./pages/user-page/user-page').then((m) => m.UserPage)},
  { path: '**',       redirectTo: 'me' },
];