import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = 'http://localhost:8090/api/auth';

  constructor(private http: HttpClient) {}

  iniciarSesion(correo: string, clave: string): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/login`,
      { correo, clave },
      { withCredentials: true }
    );
  }

  cerrarSesion(): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/logout`,
      {},
      { withCredentials: true }
    );
  }
}