import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavBarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {

  mostrarNavbar = true;

  constructor(private router: Router) {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event:any)=>{
      // aqui voy a ocultar mi navbar en la pagina de inicio, registro y error
    
      this.mostrarNavbar = !(event.urlAfterRedirects === '/inicio' || event.urlAfterRedirects === '/' ||
      event.urlAfterRedirects === '/registro' || event.urlAfterRedirects.startsWith('/error'));

    });
  }
}