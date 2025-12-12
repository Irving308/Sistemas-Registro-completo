import { Injectable } from '@angular/core';
import { ApiBaseService } from './api-base.service';
import { Estudiante } from '../models/estudiante.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EstudianteService extends ApiBaseService {
  private url = `${this.base}/estudiantes`;

  getAll(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.url);
  }
  getById(id: number) {
    return this.http.get<Estudiante>(`${this.url}/${id}`);
  }
  create(e: Estudiante) {
    return this.http.post<Estudiante>(this.url, e);
  }
  update(id: number, e: Estudiante) {
    return this.http.put<Estudiante>(`${this.url}/${id}`, e);
  }
  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
