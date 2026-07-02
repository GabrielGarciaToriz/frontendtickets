import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { CatalogoService } from '../../../core/services/catalogo.service';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';

import { InputField } from '../../atoms/input-field/input-field';
import { SelectField, SelectOption } from '../../atoms/select-field/select-field';
import { LabelText } from '../../atoms/label-text/label-text';
import { SubmitButton } from '../../atoms/submit-button/submit-button';

const ID_ESTADO_INICIAL = 1;

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputField, SelectField, LabelText, SubmitButton],
  templateUrl: './ticket-form.html',
})
export class TicketForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  readonly router = inject(Router);
  private readonly catalogoService = inject(CatalogoService);
  private readonly ticketService = inject(TicketService);
  private readonly authService = inject(AuthService);

  loading = signal(false);
  cargandoCatalogos = signal(true);

  opcionesPrioridad = signal<SelectOption[]>([]);
  opcionesCategoria = signal<SelectOption[]>([]);

  ticketForm = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    descripcion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
    idCategoria: ['', Validators.required],
    idPrioridad: ['', Validators.required],
  });

  ngOnInit(): void {
    forkJoin({
      prioridades: this.catalogoService.obtenerPrioridad(),
      categorias: this.catalogoService.obtenerCategoria(),
    }).subscribe({
      next: ({ prioridades, categorias }) => {
        this.opcionesPrioridad.set(
          prioridades.map((p) => ({ value: p.idPrioridad, label: p.prioridad })),
        );
        this.opcionesCategoria.set(
          categorias.map((c) => ({ value: c.idCategoria, label: c.categoria })),
        );
        this.cargandoCatalogos.set(false);
      },
      error: () => this.cargandoCatalogos.set(false),
    });
  }

  campoInvalido(campo: string): boolean {
    const control = this.ticketForm.get(campo);
    return !!(control?.invalid && control?.touched);
  }

  mensajeError(campo: string): string {
    const control = this.ticketForm.get(campo);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'Este campo es obligatorio';
    if (control.errors['minlength'])
      return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    if (control.errors['maxlength'])
      return `Máximo ${control.errors['maxlength'].requiredLength} caracteres`;
    return '';
  }

  onSubmit(): void {
    if (this.ticketForm.invalid) {
      this.ticketForm.markAllAsTouched();
      return;
    }

    const idUsuario = this.authService.obtenerIdUsuario();
    if (idUsuario == null) {
      this.router.navigate(['/login']);
      return;
    }

    this.loading.set(true);
    const { titulo, descripcion, idCategoria, idPrioridad } = this.ticketForm.value;

    const payload = {
      titulo,
      descripcion,
      idCategoria: Number(idCategoria),
      idPrioridad: Number(idPrioridad),
      idEstado: ID_ESTADO_INICIAL,
      idUsuarioCreador: idUsuario,
    };
    console.log(payload);

    this.ticketService.crearTicket(payload).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/me']);
      },
      error: () => this.loading.set(false),
    });
  }
}
