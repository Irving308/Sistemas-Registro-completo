import { Injectable } from '@angular/core';
import { ApiBaseService } from './api-base.service';
import { Inscripcion } from '../models/inscripcion.model';
import { Observable, tap } from 'rxjs'; // Importar 'tap'

@Injectable({ providedIn: 'root' })
export class InscripcionService extends ApiBaseService {
  private url = `${this.base}/api/inscripciones`;

  getAll(): Observable<Inscripcion[]> {
    return this.http.get<Inscripcion[]>(this.url).pipe(
      tap(data => console.log('Datos de inscripciones recibidos:', data)) // Añadir tap y console.log
    );
  }

  getById(id: number) {
    return this.http.get<Inscripcion>(`${this.url}/${id}`);
  }

  create(i: Inscripcion) {
    return this.http.post<Inscripcion>(this.url, i);
  }

  update(id: number, i: Inscripcion) {
    return this.http.put<Inscripcion>(`${this.url}/${id}`, i);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}