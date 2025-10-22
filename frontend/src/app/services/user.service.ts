import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../interfaces/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private AppUrl: string;
  private ApiUrl: string;
  
  constructor(private http: HttpClient) { 
      this.AppUrl = environment.endpoint;
        this.ApiUrl = 'api/user/register';
  }

  registerU(user: User): Observable<any>{
    return this.http.post(`${this.AppUrl}${this.ApiUrl}`, user)
  }

  login(user: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.AppUrl}api/user/login`, user);
  }
}
