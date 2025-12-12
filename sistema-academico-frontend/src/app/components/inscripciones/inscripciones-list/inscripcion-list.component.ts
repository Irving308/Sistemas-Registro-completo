import { Component, OnInit } from '@angular/core';
import { Inscripcion } from '../../../models/inscripcion.model';
import { InscripcionService } from '../../../services/inscripcion.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-inscripcion-list',
  imports: [CommonModule], 
  templateUrl: './inscripcion-list.component.html',
  styleUrls: ['./inscripciones-list.css'],
  standalone: true 
})
export class InscripcionListComponent implements OnInit {
  inscripciones: Inscripcion[] = [];
  loading = false;
  error = '';

  constructor(
    private inscripcionService: InscripcionService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.inscripcionService.getAll().subscribe({
      next: (i) => { 
        this.inscripciones = i;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar inscripciones: ' + err.message;
        this.loading = false;
      }
    });
  }

  eliminar(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar inscripción?')) return;
    this.inscripcionService.delete(id).subscribe(() => this.load()); 
  }

  nuevo() {
    this.router.navigate(['/inscripciones/nuevo']); 
  }

  editar(id?: number) {
    if (!id) return;
    this.router.navigate(['/inscripciones/editar', id]); 
  }
}