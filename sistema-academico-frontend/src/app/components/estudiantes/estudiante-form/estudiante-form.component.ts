import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EstudianteService } from '../../../services/estudiante.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Estudiante } from '../../../models/estudiante.model';

@Component({
  selector: 'app-estudiante-form',
  imports: [FormsModule],
  templateUrl: './estudiante-form.component.html',
  styleUrls: ['./estudiante-form.css'],
  encapsulation: ViewEncapsulation.None
})
export class EstudianteFormComponent implements OnInit {
  estudiante: Estudiante = {
    id: 0,
    nombre: '',
    apellido: '',
    email: '',
    fechaNacimiento: new Date()
  };

  constructor(
    private servicio: EstudianteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {

  }

  submit() {
    if (!this.estudiante.nombre || !this.estudiante.apellido || !this.estudiante.email) {
      return;
    }
    this.servicio.create(this.estudiante).subscribe({
      next: () => this.router.navigate(['/estudiantes']),
    })
  }
}
