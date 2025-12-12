import { Component, OnInit } from '@angular/core';
import { Nota } from '../../../models/nota.model';
import { NotaService } from '../../../services/nota.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-nota-list',
  imports: [CommonModule], 
  templateUrl: './nota-list.component.html',
  styleUrls: ['./notas-list.css'],
  standalone: true 
})
export class NotaListComponent implements OnInit {
  notas: Nota[] = [];
  loading = false;
  error = '';

  constructor(
    private notaService: NotaService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.notaService.getAll().subscribe({
      next: (n) => {
        this.notas = n;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar notas: ' + err.message;
        this.loading = false;
      }
    });
  }

  eliminar(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar nota?')) return;
    this.notaService.delete(id).subscribe(() => this.load());
  }

  nuevo() {
    this.router.navigate(['/notas/nuevo']);
  }

  editar(id?: number) {
    if (!id) return;
    this.router.navigate(['/notas/editar', id]);
  }
}