import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { Player } from '../../interfaces/player';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-editar-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './editar-jugador.component.html',
  styleUrls: ['./editar-jugador.component.css']
})
export class EditarJugadorComponent implements OnInit {

  player: Player | null = null;
  loading = true;
  saving = false;

  stats: (keyof Pick<Player, 'pace' | 'shooting' | 'passing' | 'dribbling' | 'defending' | 'physic' | 'overall' | 'potential'>)[] = [
    'pace', 'shooting', 'passing', 'dribbling', 'defending', 'physic', 'overall', 'potential'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private playerService: PlayerService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.obtenerJugador(id);
    } else {
      this.toastr.error('ID de jugador no válido');
      this.router.navigate(['/listado']);
    }
  }

  obtenerJugador(id: number): void {
    this.playerService.getPlayer(id).subscribe({
      next: (data) => {
        this.player = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al obtener jugador:', error);
        this.toastr.error('Hubo un error al obtener el jugador.');
        this.loading = false;
      }
    });
  }

  guardarCambios(): void {
    if (!this.player) return;
    this.saving = true;

    this.playerService.updatePlayer(this.player.id!, this.player).subscribe({
      next: () => {
        this.toastr.success('Jugador actualizado correctamente');
        this.router.navigate(['/listado']);
      },
      error: (error) => {
        console.error('Error al actualizar jugador:', error);
        this.toastr.error('Hubo un error al guardar los cambios');
        this.saving = false;
      }
    });
  }
  getStatValue(stat: string): number {
    return (this.player as any) [stat] || 0;
  }
  setStatValue(stat: string, value: number): void {
    if (this.player) { (this.player as any)[stat] = value; }
  }
}
