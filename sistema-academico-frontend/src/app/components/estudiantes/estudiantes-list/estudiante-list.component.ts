import { Component, OnInit } from '@angular/core';
import { Estudiante } from '../../../models/estudiante.model';
import { EstudianteService } from '../../../services/estudiante.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-estudiante-list',
  imports: [],
  templateUrl: './estudiante-list.component.html',
  styleUrls: ['./estudiantes-list.css']
})
export class EstudianteListComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  loading = false;
  error = '';

  constructor(
    private estudianteService: EstudianteService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.estudianteService.getAll().subscribe(est =>{
      this.estudiantes = est;
      this.loading = false;
    });
  }

  eliminar(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar estudiante?')) return;
    this.estudianteService.delete(id).subscribe(() => this.load());
  }

  nuevo() {
    this.router.navigate(['/estudiantes/nuevo']);
  }

  editar(id?: number) {
    if (!id) return;
    this.router.navigate(['/estudiantes/editar', id]);
  }
}
