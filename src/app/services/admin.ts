import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Admin {

  private apiUrl = 'http://localhost:8090/api';

  constructor(private http: HttpClient) {}

  listarCuentas(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/cuentas/admin/todas`,
      { withCredentials: true }
    );
  }

  cambiarEstadoCuenta(idCuenta: number, nuevoEstado: string): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/cuentas/admin/estado/${idCuenta}`,
      { nuevoEstado },
      { withCredentials: true }
    );
  }

 listarTransferencias(
  estado: string = '',
  cliente: string = '',
  desde: string = '',
  hasta: string = ''
): Observable<any> {
  let params = new HttpParams();

  if (estado.trim()) params = params.set('estado', estado.trim());
  if (cliente.trim()) params = params.set('cliente', cliente.trim());
  if (desde.trim()) params = params.set('desde', desde.trim());
  if (hasta.trim()) params = params.set('hasta', hasta.trim());

  return this.http.get<any>(
    `${this.apiUrl}/transferencias/admin/todas`,
    {
      params,
      withCredentials: true
    }
  );
}

  listarTransferenciasFallidas(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/transferencias/admin/fallidas`,
      { withCredentials: true }
    );
  }
}