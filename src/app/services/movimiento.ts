import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Movimiento {

  private apiUrl = 'http://localhost:8090/api/movimientos';

  constructor(private http: HttpClient) {}

  historialPorCliente(idCliente: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/cliente/${idCliente}`,
      { withCredentials: true }
    );
  }

  historialDeCuenta(idCuenta: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/cuenta/${idCuenta}`,
      { withCredentials: true }
    );
  }

  porTransferencia(idTransferencia: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/transferencia/${idTransferencia}`,
      { withCredentials: true }
    );
  }
}