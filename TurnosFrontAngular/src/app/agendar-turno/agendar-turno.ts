import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agendar-turno',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agendar-turno.html',
  styleUrls: ['./agendar-turno.css']
})
export class AgendarTurnoComponent {
  cedula: string = '';
  usuario: any = null;
  turnosDisponibles: any[] = [];
  turnoSeleccionado: any = null;
  mensaje: string = '';

  buscarUsuario() {
    // TODO: Llamar al backend para buscar usuario por cédula
  }

  cargarTurnos() {
    // TODO: Llamar al backend para obtener turnos disponibles
  }

  seleccionarTurno(turno: any) {
    this.turnoSeleccionado = turno;
  }

  solicitarTurno() {
    // TODO: Guardar el turno en el backend si el usuario existe
  }
}
