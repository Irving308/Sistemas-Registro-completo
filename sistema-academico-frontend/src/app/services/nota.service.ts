import { Injectable } from '@angular/core';
import { ApiBaseService } from './api-base.service';
import { Nota } from '../models/nota.model';
import { Observable, tap } from 'rxjs'; 

@Injectable({ providedIn: 'root' })
export class NotaService extends ApiBaseService {
  private url = `${this.base}/notas`;

  getAll(): Observable<Nota[]> { 
    return this.http.get<Nota[]>(this.url).pipe(
      tap(data => console.log('Datos de notas recibidos:', data)) 
    ); 
  }
  
  getById(id: number) { 
    return this.http.get<Nota>(`${this.url}/${id}`); 
  }
  
  create(n: Nota) { 
    return this.http.post<Nota>(this.url, n); 
  }
  
  update(id: number, n: Nota) { 
    return this.http.put<Nota>(`${this.url}/${id}`, n); 
  }
  
  delete(id: number) { 
    return this.http.delete(`${this.url}/${id}`); 
  }
}