import { Component, OnInit } from '@angular/core';
import { Profesor } from '../../../models/profesor.model';
import { ProfesorService } from '../../../services/profesor.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-profesor-list',
  imports: [CommonModule], 
  templateUrl: './profesor-list.component.html',
  styleUrls: ['./profesores-list.css'],
  standalone: true 
})
export class ProfesorListComponent implements OnInit {
  profesores: Profesor[] = [];
  loading = false;
  error = '';

  constructor(
    private profesorService: ProfesorService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.profesorService.getAll().subscribe({
      next: (prof) => {
        this.profesores = prof;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar profesores: ' + err.message;
        this.loading = false;
        console.error(err);
      }
    });
  }

  eliminar(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar profesor?')) return;
    this.profesorService.delete(id).subscribe(() => this.load());
  }

  nuevo() {
    this.router.navigate(['/profesores/nuevo']);
  }

  editar(id?: number) {
    if (!id) return;
    this.router.navigate(['/profesores/editar', id]);
  }
}