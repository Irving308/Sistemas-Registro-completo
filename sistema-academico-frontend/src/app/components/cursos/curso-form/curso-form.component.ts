import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../../services/curso.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Curso } from '../../../models/curso.model';
import { Profesor } from '../../../models/profesor.model'; 

@Component({
  selector: 'app-curso-form',
  styleUrls: ['./curso-form.css'],
  imports: [FormsModule],
  templateUrl: './curso-form.component.html',
  encapsulation: ViewEncapsulation.None,
  standalone: true 
})
export class CursoFormComponent implements OnInit {
  curso: Curso = {
    id: 0,
    profesorId: 0,
    nombre: '',
    descripcion: ''
  };

  profesores: Profesor[] = []; 

  constructor(
    private servicio: CursoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
  }

  submit() {
    if (!this.curso.nombre || !this.curso.descripcion || this.curso.profesorId === 0) {
      alert('Todos los campos son obligatorios.');
      return;
    }
    this.servicio.create(this.curso).subscribe({
      next: () => this.router.navigate(['/cursos']),
      error: (err) => console.error('Error al crear curso:', err)
    })
  }
}