import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfesorService } from '../../../services/profesor.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Profesor } from '../../../models/profesor.model';

@Component({
  selector: 'app-profesor-form',
  imports: [FormsModule],
  templateUrl: './profesor-form.component.html',
  styleUrls: ['./profesor-form.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true 
})
export class ProfesorFormComponent implements OnInit {
  profesor: Profesor = {
    id: 0,
    nombre: '',
    apellido: '',
    email: ''
  };

  constructor(
    private servicio: ProfesorService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Lógica para cargar el profesor si se está editando (opcional)
  }

  submit() {
    if (!this.profesor.nombre || !this.profesor.apellido || !this.profesor.email) {
      alert('Todos los campos son obligatorios.');
      return;
    }
    this.servicio.create(this.profesor).subscribe({
      next: () => this.router.navigate(['/profesores']),
      error: (err) => console.error('Error al crear profesor:', err)
    })
  }
}