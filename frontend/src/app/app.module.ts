// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app.routes';
import { AppComponent } from './app.component';

// Módulos
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Componentes
import { InicioSesionComponent } from './components/inicio-sesion/inicio-sesion.component';
import { ListadoJugadoresComponent } from './components/listado-jugadores/listado-jugadores.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { RegistroComponent } from './components/registro/registro.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';

// Animaciones del toastr

import { ToastrModule } from 'ngx-toastr';


@NgModule({
  declarations: [
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule, 
    ToastrModule.forRoot({ 
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),

    AppComponent,
    InicioSesionComponent,
    ListadoJugadoresComponent,
    NavBarComponent,
    RegistroComponent,
    ErrorPageComponent
  ],
  providers: [],
  bootstrap: []
})
export class AppModule { }