import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from '@angular/router';
import { PlayerService } from '../../services/player.service';
import { Player } from '../../interfaces/player';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-crear-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './crear-jugador.component.html',
  styleUrls: ['./crear-jugador.component.css']
})
export class CrearJugadorComponent {

  player: Partial<Player> = {
    long_name: '',
    player_face_url: '',
    player_positions: '',
    club_name: '',
    age: 18,
    nationality_name: '',
    fifa_version: 0,
    overall: 0,
    potential: 0,
    value_eur: 0,
    pace: 0,
    shooting: 0,
    passing: 0,
    dribbling: 0,
    defending: 0,
    physic: 0,
    player_traits: ''
  };

  loading = false;

  stats: (keyof Pick<Player, 'pace' | 'shooting' | 'passing' | 'dribbling' | 'defending' | 'physic' | 'overall' | 'potential'>)[] = [
    'pace', 'shooting', 'passing', 'dribbling', 'defending', 'physic', 'overall', 'potential'
  ];

  constructor(
    private playerService: PlayerService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  crearJugador(): void {
    this.loading = true;

    const playerToSend: Player = {
      long_name: this.player.long_name?.trim() || '',
      player_face_url: 'https://cdn-icons-png.flaticon.com/512/847/847969.png',
      player_positions: this.player.player_positions?.trim() || '',
      club_name: this.player.club_name?.trim() || '',
      age: Number(this.player.age) || 18,
      nationality_name: this.player.nationality_name?.trim() || '',
      fifa_version: Number(this.player.fifa_version) || 0,
      overall: Number(this.player.overall) || 0,
      potential: Number(this.player.potential) || 0,
      value_eur: Number(this.player.value_eur) || 0,
      pace: Number(this.player.pace) || 0,
      shooting: Number(this.player.shooting) || 0,
      passing: Number(this.player.passing) || 0,
      dribbling: Number(this.player.dribbling) || 0,
      defending: Number(this.player.defending) || 0,
      physic: Number(this.player.physic) || 0,
      player_traits: this.player.player_traits?.trim() || ''
    };

    this.playerService.createPlayer(playerToSend).subscribe({
      next: () => {
        this.loading = false;
        this.toastr.success('Jugador creado exitosamente.', 'Éxito')
        this.router.navigate(['/listado']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Error al crear jugador:', error);
        this.toastr.error('Hubo un error al crear el jugador. Revisa la consola del servidor.');
      }
    });
  }
}
