import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Topbar } from "./core/components/topbar/topbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Topbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontendtickets');
  estaLogueado(): boolean {
    return !!sessionStorage.getItem('token');
  }
}
