import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Curso } from '../models/curso.model';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private apiUrl = 'http://localhost:8080/api/cursos';

  constructor(private http: HttpClient) {
    console.log('CursoService inicializado');
    console.log('API URL:', this.apiUrl);
  }

  getAll(): Observable<Curso[]> {
    console.log('CursoService.getAll(): Solicitando todos los cursos');
    console.log('URL de petición:', this.apiUrl);
    
    return this.http.get<Curso[]>(this.apiUrl).pipe(
      tap({
        next: (cursos) => {
          console.log('CursoService.getAll(): Respuesta exitosa');
          console.log('Cursos recibidos:', cursos);
          console.log('Número de cursos:', cursos.length);
          console.table(cursos); 
        },
        error: (error) => {
          console.error('CursoService.getAll(): Error en la petición');
          console.error('Error:', error);
          console.error('Status:', error.status);
          console.error('Mensaje:', error.message);
          console.error('Error completo:', JSON.stringify(error));
        },
        complete: () => {
          console.log('CursoService.getAll(): Petición completada');
        }
      })
    );
  }

  getById(id: number): Observable<Curso> {
    console.log(`CursoService.getById(${id}): Solicitando curso por ID`);
    const url = `${this.apiUrl}/${id}`;
    console.log('URL de petición:', url);
    
    return this.http.get<Curso>(url).pipe(
      tap({
        next: (curso) => {
          console.log(`CursoService.getById(${id}): Respuesta exitosa`);
          console.log('Curso recibido:', curso);
        },
        error: (error) => {
          console.error(`CursoService.getById(${id}): Error`);
          console.error('Error:', error);
        }
      })
    );
  }

  create(curso: Curso): Observable<Curso> {
    console.log('CursoService.create(): Creando nuevo curso');
    console.log('Datos del curso a crear:', curso);
    console.log('URL de petición:', this.apiUrl);
    
    return this.http.post<Curso>(this.apiUrl, curso).pipe(
      tap({
        next: (cursoCreado) => {
          console.log('CursoService.create(): Curso creado exitosamente');
          console.log('Curso creado:', cursoCreado);
        },
        error: (error) => {
          console.error('CursoService.create(): Error al crear curso');
          console.error('Error:', error);
        }
      })
    );
  }

  update(id: number, curso: Curso): Observable<Curso> {
    console.log(`CursoService.update(${id}): Actualizando curso`);
    console.log('Datos a actualizar:', curso);
    const url = `${this.apiUrl}/${id}`;
    console.log('URL de petición:', url);
    
    return this.http.put<Curso>(url, curso).pipe(
      tap({
        next: (cursoActualizado) => {
          console.log(`CursoService.update(${id}): Curso actualizado exitosamente`);
          console.log('Curso actualizado:', cursoActualizado);
        },
        error: (error) => {
          console.error(`CursoService.update(${id}): Error al actualizar`);
          console.error('Error:', error);
        }
      })
    );
  }

  delete(id: number): Observable<void> {
    console.log(`CursoService.delete(${id}): Eliminando curso`);
    const url = `${this.apiUrl}/${id}`;
    console.log('URL de petición:', url);
    
    return this.http.delete<void>(url).pipe(
      tap({
        next: () => {
          console.log(`CursoService.delete(${id}): Curso eliminado exitosamente`);
        },
        error: (error) => {
          console.error(`CursoService.delete(${id}): Error al eliminar`);
          console.error('Error:', error);
          console.error('Status:', error.status);
        },
        complete: () => {
          console.log(`CursoService.delete(${id}): Operación de eliminación completada`);
        }
      })
    );
  }
}