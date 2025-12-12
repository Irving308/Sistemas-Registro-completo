import { Injectable } from '@angular/core';
import { ApiBaseService } from './api-base.service';
import { Profesor } from '../models/profesor.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProfesorService extends ApiBaseService {
  private url = `${this.base}/profesores`;

  getAll(): Observable<Profesor[]> {
    return this.http.get<Profesor[]>(this.url);
  }
  getById(id: number) { return this.http.get<Profesor>(`${this.url}/${id}`); }
  create(p: Profesor) { return this.http.post<Profesor>(this.url, p); }
  update(id: number, p: Profesor) { return this.http.put<Profesor>(`${this.url}/${id}`, p); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
