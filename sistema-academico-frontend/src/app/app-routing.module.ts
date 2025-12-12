import { Routes } from '@angular/router';

import { EstudianteListComponent } from './components/estudiantes/estudiantes-list/estudiante-list.component';
import { EstudianteFormComponent } from './components/estudiantes/estudiante-form/estudiante-form.component';

import { CursoListComponent } from './components/cursos/cursos-list/curso-list.component';
import { CursoFormComponent } from './components/cursos/curso-form/curso-form.component';

import { InscripcionListComponent } from './components/inscripciones/inscripciones-list/inscripcion-list.component';
import { InscripcionFormComponent } from './components/inscripciones/inscripcion-form/inscripcion-form.component';

import { NotaListComponent } from './components/notas/notas-list/nota-list.component';
import { NotaFormComponent } from './components/notas/nota-form/nota-form.component';

import { ProfesorListComponent } from './components/profesores/profesores-list/profesor-list.component';
import { ProfesorFormComponent } from './components/profesores/profesor-form/profesor-form.component';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'estudiantes', 
    pathMatch: 'full' 
  },
  {
    path: 'estudiantes',
    children: [
      { path: '', component: EstudianteListComponent },
      { path: 'nuevo', component: EstudianteFormComponent },
      { path: 'editar/:id', component: EstudianteFormComponent },
    ],
  },
  {
    path: 'cursos',
    children: [
      { path: '', component: CursoListComponent },
      { path: 'nuevo', component: CursoFormComponent },
      { path: 'editar/:id', component: CursoFormComponent },
    ],
  },
  {
    path: 'inscripciones',
    children: [
      { path: '', component: InscripcionListComponent },
      { path: 'nuevo', component: InscripcionFormComponent },
      { path: 'editar/:id', component: InscripcionFormComponent },
    ],
  },
  {
    path: 'notas',
    children: [
      { path: '', component: NotaListComponent },
      { path: 'nuevo', component: NotaFormComponent },
      { path: 'editar/:id', component: NotaFormComponent },
    ],
  },

  {
    path: 'profesores',
    children: [
      { path: '', component: ProfesorListComponent },
      { path: 'nuevo', component: ProfesorFormComponent },
      { path: 'editar/:id', component: ProfesorFormComponent },
    ],
  },

  { path: '**', redirectTo: 'estudiantes' },
];
