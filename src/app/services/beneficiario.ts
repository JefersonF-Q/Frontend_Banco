import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Beneficiario {

  private apiUrl = 'http://localhost:8090/api/beneficiarios';

  constructor(private http: HttpClient) {}

  listar(idCliente: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/cliente/${idCliente}`,
      { withCredentials: true }
    );
  }

  buscar(id: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/${id}`,
      { withCredentials: true }
    );
  }

  registrar(datos: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      datos,
      { withCredentials: true }
    );
  }

  actualizar(id: number, alias: string): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      { alias },
      { withCredentials: true }
    );
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`,
      { withCredentials: true }
    );
  }
}