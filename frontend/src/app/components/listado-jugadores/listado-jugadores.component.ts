import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { Player } from '../../interfaces/player';
import { ToastrService } from 'ngx-toastr';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';



@Component({
  selector: 'app-listado-jugadores',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './listado-jugadores.component.html',
  styleUrls: ['./listado-jugadores.component.css']
})

export class ListadoJugadoresComponent implements OnInit {
  listPlayers: Player[] = [];
  filteredPlayers: Player[] = [];
  searchTerm: string = '';
  selectedNationality: string = '';
  selectedClub: string = '';

  nationalities: string[] = [];
  clubs: string[] = [];

  currentPage: number = 1;
  pageSize: number = 10;

  constructor(private _playerService: PlayerService,
              private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.getListPlayers();
  }

  getListPlayers(): void {
    this._playerService.getListPlayers().subscribe({
      next: (data) => {
        this.listPlayers = data;
        this.filteredPlayers = [...this.listPlayers];
        this.nationalities = Array.from(new Set(this.listPlayers.map(p => p.nationality_name))).sort();
        this.clubs = Array.from(new Set(this.listPlayers.map(p => p.club_name))).sort();
      },
      error: (err) => console.error('Error al obtener jugadores:', err)
    });
  }

  filterPlayers():void {
    const term = this.searchTerm.toLowerCase();

      this.filteredPlayers = this.listPlayers.filter(p => {
      const matchesName = p.long_name.toLowerCase().includes(term);
      const matchesNationality = this.selectedNationality ? p.nationality_name === this.selectedNationality : true;
      const matchesClub = this.selectedClub ? p.club_name === this.selectedClub : true;
      return matchesName && matchesNationality && matchesClub;
    });
    this.currentPage = 1;

  }

  pagedPlayers(): Player[] {
    const startIndex = (this.currentPage - 1 ) *this.pageSize;
    return this.filteredPlayers.slice(startIndex, startIndex + this.pageSize);
  }

  totalPages(): number {
    return Math.ceil(this.filteredPlayers.length / this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages()) this.currentPage++;
  }
  prevPage():void {
    if (this.currentPage > 1) this.currentPage--;
  }
  downloadFiltered(): void {
    if (!this.filteredPlayers || this.filteredPlayers.length === 0) {
      alert('No hay jugadores para descargar');
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(this.filteredPlayers);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Jugadores');

    const excelBuffer : any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });

    saveAs(blob, 'jugadores_filtrados.xlsx');
  }
  
  eliminarJugador(id:number): void {
    if (!confirm('Estás seguro de que deseas eliminar este jugador?')) return;

    this._playerService.deletePlayer(id).subscribe({
      next: () => {
        this.toastr.success('Jugador eliminado correctamente');

        this.listPlayers = this.listPlayers.filter(p => p.id !== id);
        this.filterPlayers();
      },
      error: (error) => {
        console.error('Error al eliminar jugador', error);
        this.toastr.error('No se pudo eliminar el jugador')
      }
    })
  }
}
