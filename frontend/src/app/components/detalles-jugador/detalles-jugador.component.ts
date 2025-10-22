import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../services/player.service';
import { Player } from '../../interfaces/player';

import { Chart, ChartConfiguration, RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

Chart.register(RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

@Component({
  selector: 'app-detalles-jugador',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalles-jugador.component.html',
  styleUrls: ['./detalles-jugador.component.css']
})
export class DetallesJugadorComponent implements OnInit, AfterViewInit {
  player: Player = {} as Player;
  loading: boolean = true;
  chart!: Chart;

  @ViewChild('skillsChart', { static: false }) skillsChartRef!: ElementRef<HTMLCanvasElement>;

  actions: { name: string, handler: () => void }[] = [];

  constructor(
    private route: ActivatedRoute,
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;
    if (id !== null) {
      this.obtenerJugador(id);
    } else {
      console.error('No se recibió un ID válido en la ruta');
    }
  }

  ngAfterViewInit(): void {}

  obtenerJugador(id: number): void {
    this.loading = true;
    this.playerService.getPlayer(id).subscribe({
      next: (data) => {
        this.player = data;
        this.loading = false;
        this.cdr.detectChanges(); 
        this.crearGrafico();
      },
      error: (err) => {
        console.error('Error al obtener jugador:', err);
        this.loading = false;
      }
    });
  }

  crearGrafico() {
  if (!this.player || !this.skillsChartRef) return;

  const labels = ['Pace', 'Shooting', 'Passing', 'Dribbling', 'Defending', 'Physic'];

  const stats = [
      this.player.pace!,
      this.player.shooting!,
      this.player.passing!,
      this.player.dribbling!,
      this.player.defending!,
      this.player.physic!
];

  
  const getColor = (value: number) => {
    if (value >= 80) return '#166534';
    if (value >= 50) return '#25A244';
    return '#CFF5CF';
  };

  const data = {
    labels,
    datasets: [
      {
        label: this.player.long_name,
        data: stats,
        borderColor: '#25A244',                   
        backgroundColor: 'rgba(37, 162, 68, 0.25)', 
        pointBackgroundColor: stats.map(getColor),
        pointBorderColor: '#FFFBE6',
        pointHoverBackgroundColor: '#FFFBE6',
        pointHoverBorderColor: stats.map(getColor),
        borderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: true, 
        tension: 0.3
      }
    ]
  };

  const config: ChartConfiguration<'radar'> = {
    type: 'radar',
    data,
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Estadísticas Técnicas',
          color: '#1B7A3E',
          font: { size: 18, weight: 'bold' as const },
        },
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: '#25A244',
          titleColor: '#FFFBE6',
          bodyColor: '#FFFBE6',
          callbacks: {
            label: (context) => `${context.label}: ${context.raw}`
          }
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { color: '#777', stepSize: 10, backdropColor: 'transparent' },
          grid: { color: 'rgba(0,0,0,0.1)' },
          angleLines: { color: 'rgba(0,0,0,0.1)' },
          pointLabels: { color: '#1B7A3E', font: { size: 14, weight: 'bold' as const } }
        }
      }
    }
  };

  if (this.chart) this.chart.destroy();
  this.chart = new Chart(this.skillsChartRef.nativeElement, config);
}

}
