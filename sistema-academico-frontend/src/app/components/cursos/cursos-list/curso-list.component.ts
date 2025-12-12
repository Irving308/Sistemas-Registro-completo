import { Component, OnInit } from '@angular/core';
import { Curso } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-curso-list',
  imports: [CommonModule], 
  templateUrl: './curso-list.component.html',
  styleUrls: ['./cursos-list.css'],
  standalone: true 
})
export class CursoListComponent implements OnInit {
  cursos: Curso[] = [];
  loading = false;
  error = '';

  constructor(
    private cursoService: CursoService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.cursoService.getAll().subscribe({
      next: (c) => {
        this.cursos = c;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar cursos: ' + err.message;
        this.loading = false;
      }
    });
  }

  eliminar(id?: number) {
    if (!id) return;
    // Mensaje de confirmación del curso original, más detallado que la nota
    if (!confirm('¿Eliminar curso? Se eliminarán también horarios, notas e inscripciones asociadas.')) return;
    
    this.cursoService.delete(id).subscribe(() => this.load());
  }

  nuevo() {
    this.router.navigate(['/cursos/nuevo']);
  }

  editar(id?: number) {
    if (!id) return;
    this.router.navigate(['/cursos/editar', id]);
  }
}