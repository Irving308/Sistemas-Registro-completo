import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InscripcionService } from '../../../services/inscripcion.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Inscripcion } from '../../../models/inscripcion.model';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-inscripcion-form',
  imports: [FormsModule, CommonModule], 
  templateUrl: './inscripcion-form.component.html',
  styleUrls: ['./inscripcion-form.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true 
})
export class InscripcionFormComponent implements OnInit {
  inscripcion: Inscripcion = {
    cursoId: 0, 
    estudianteId: 0,
    fechaInscripcion: new Date().toISOString().split('T')[0] 
  };
  
  isEditMode = false;

  constructor(
    private servicio: InscripcionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      this.isEditMode = true;
      const id = +idParam; 
      
      this.servicio.getById(id).subscribe({
        next: (i) => {
          this.inscripcion = i;
          if (typeof i.fechaInscripcion === 'string') {
              this.inscripcion.fechaInscripcion = i.fechaInscripcion.split('T')[0];
          }
        },
        error: (err) => console.error('Error al cargar inscripción para edición:', err)
      });
    }
  }

  submit() {
    if (this.inscripcion.cursoId === 0 || this.inscripcion.estudianteId === 0 || !this.inscripcion.fechaInscripcion) {
      alert('Los campos de curso, estudiante y fecha de inscripción son obligatorios.');
      return;
    }
    if (this.isEditMode && this.inscripcion.id) {
        this.servicio.update(this.inscripcion.id, this.inscripcion).subscribe({
            next: () => this.router.navigate(['/inscripciones']),
            error: (err) => console.error('Error al actualizar inscripción:', err)
        });
    } else {
        this.servicio.create(this.inscripcion).subscribe({
            next: () => this.router.navigate(['/inscripciones']),
            error: (err) => console.error('Error al crear inscripción:', err)
        });
    }
  }
}