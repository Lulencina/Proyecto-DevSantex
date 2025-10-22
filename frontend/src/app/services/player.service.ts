import { Injectable } from "@angular/core";
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { Player } from "../interfaces/player";

@Injectable({
    providedIn: 'root'
})
export class PlayerService {
    private myAppUrl: string;
    private myApiUrl: string;

    constructor(private http: HttpClient) {
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/players/';
    }

    getListPlayers(): Observable<Player[]> {
        return this.http.get<Player[]>(`${this.myAppUrl}${this.myApiUrl}`);
    }

    deletePlayer(id: number): Observable<any> {
        const token = localStorage.getItem('token');
        let headers = new HttpHeaders();
        if (token) { headers = headers.set('Authorization', `Bearer ${token}`); }
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`, { headers });
    }

    createPlayer(player: Partial<Player>): Observable<Player> {
        const token = localStorage.getItem('token');
        let headers = new HttpHeaders();
        if (token) {
            headers = headers.set('Authorization', `Bearer ${token}`);
        }

        return this.http.post<Player>(`${this.myAppUrl}${this.myApiUrl}`, player, { headers });
    }

    getPlayer(id: number): Observable<Player> {
        const token = localStorage.getItem('token');
        const headers = {
            'Authorization': `Bearer ${token}`
        };
        return this.http.get<Player>(`${this.myAppUrl}${this.myApiUrl}${id}`, { headers });
    }
    updatePlayer(id: number, player: Player): Observable<Player> {
        const token = localStorage.getItem('token');
        const headers = {
    'Authorization': `Bearer ${token}`
  };
        return this.http.put<Player>(`${this.myAppUrl}${this.myApiUrl}${id}`, player, {headers});

    }
}