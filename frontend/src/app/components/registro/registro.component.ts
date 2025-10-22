import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { User } from '../../interfaces/user';
import { UserService } from '../../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent implements OnInit { 

  name: string = '';
  lastname: string = '';
  email: string = '';
  credential: string = '';
  password: string = '';
  repeatPassword: string = '';

  constructor(private router: Router, 
              private toast: ToastrService,
              private _userServices: UserService
            ) {}

  ngOnInit(): void { }

  addUser(){
    if( this.name == '' || this.lastname == '' || this.email == '' || this.credential == '' ||
        this.password == '' || this.repeatPassword == '' ){
          this.toast.error('Todos los campos son obligatorios.', 'Error');
          return;
        }
        if(this.password != this.repeatPassword){
           this.toast.warning('Las contraseñas no coinciden', 'Cuidado');
           return;
        }else{
          
        }

        // Crear usuario

        const user: User ={
          name: this.name,
          lastname: this.lastname,
          email: this.email,
          password: this.password,
          credential: this.credential,
        }

        this._userServices.registerU(user).subscribe(data =>{
          this.toast.success(`Usuario ${this.name} ${this.lastname} creado exitosamente.`),
          setTimeout(() =>{
            this.router.navigate(['/inicio']); 
          }, 1000)
        }, (event: HttpErrorResponse) =>{
          if(event.error.msg){
            this.toast.error(event.error.msg, 'Error')
          }else{
            this.toast.error('Existe un error en el servidor', 'Error')
          }
        })
      } 
}