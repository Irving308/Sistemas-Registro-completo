import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotaService } from '../../../services/nota.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Nota } from '../../../models/nota.model';

@Component({
  selector: 'app-nota-form',
  imports: [FormsModule],
  templateUrl: './nota-form.component.html',
  styleUrls: ['./nota-form.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true 
})
export class NotaFormComponent implements OnInit {
  nota: Nota = {
    id: 0,
    cursoId: 0,          
    estudianteId: 0,     
    nota: 0.0,
    tipoEvaluacion: ''   
  };

  constructor(
    private servicio: NotaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    
  }

  submit() {
    if (this.nota.cursoId === 0 || this.nota.estudianteId === 0 || !this.nota.tipoEvaluacion) {
      alert('Los campos de curso, estudiante y tipo de evaluación son obligatorios.');
      return;
    }
    
    if (this.nota.nota < 0) { 
      alert('La nota no puede ser negativa.');
      return;
    }

    this.servicio.create(this.nota).subscribe({
      next: () => this.router.navigate(['/notas']),
      error: (err) => console.error('Error al crear nota:', err)
    })
  }
}