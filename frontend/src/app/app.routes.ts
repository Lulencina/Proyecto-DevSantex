import { NgModule } from '@angular/core';
import { Routes , RouterModule} from '@angular/router';

import { InicioSesionComponent } from './components/inicio-sesion/inicio-sesion.component';
import { RegistroComponent } from './components/registro/registro.component';
import { ListadoJugadoresComponent } from './components/listado-jugadores/listado-jugadores.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { DetallesJugadorComponent } from './components/detalles-jugador/detalles-jugador.component';
import { CrearJugadorComponent } from './components/crear-jugador/crear-jugador.component';
import { EditarJugadorComponent } from './components/editar-jugador/editar-jugador.component';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: "full"},
    { path: 'inicio', component: InicioSesionComponent},
    { path: 'registro', component: RegistroComponent},
    { path: 'listado', component: ListadoJugadoresComponent},
    { path: 'detalle/:id', component: DetallesJugadorComponent },
    { path: 'crearJugador', component: CrearJugadorComponent },
    { path: 'editarJugador/:id', component: EditarJugadorComponent },
    { path: 'errorPage', component: ErrorPageComponent},
    { path: '**', redirectTo: 'error', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }