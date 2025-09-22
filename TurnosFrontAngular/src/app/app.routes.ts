import { Routes } from '@angular/router';

import { AgendarTurnoComponent } from "./agendar-turno/agendar-turno";
import { GeneracionTurnos } from "./generacion-turnos/generacion-turnos";

export const routes: Routes = [
	{ path: '', component: GeneracionTurnos },
	{ path: 'agendar-turno', component: AgendarTurnoComponent },
];
