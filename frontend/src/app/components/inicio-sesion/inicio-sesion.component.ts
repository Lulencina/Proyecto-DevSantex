import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-inicio-sesion',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './inicio-sesion.component.html',
  styleUrls: ['./inicio-sesion.component.css'],
})
export class InicioSesionComponent {
  constructor(private router:Router,
              private toast : ToastrService,
              private _userService: UserService
  ){}

    email: string = '';
    password: string = '';

    login() {
    if (this.email.trim() === '' || this.password.trim() === '') {
      this.toast.error('Todos los campos son obligatorios.', 'Error');
      return;
    }

    const user = { email: this.email, password: this.password };

    this._userService.login(user).subscribe({
      next: (res) => {
        this.toast.success('Inicio de sesión exitoso.', 'Bienvenido');

        
        localStorage.setItem('token', res.token);
        localStorage.setItem('email', this.email);

        setTimeout(() => {
          this.router.navigate(['/listado']);
        }, 1000);
      },
      error: (err: HttpErrorResponse) => {
        if (err.error?.msg) {
          this.toast.error(err.error.msg, 'Error');
        } else {
          this.toast.error('Error en el servidor.', 'Error');
        }
      },
    });
  }
}
 