import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cliente {

  private apiUrl = 'http://localhost:8090/api/clientes';

  constructor(private http: HttpClient) {}

  registrarCliente(datos: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/registro`,
      datos
    );
  }
  obtenerCliente(id: number) {
  return this.http.get<any>(`http://localhost:8090/api/clientes/${id}`, {
    withCredentials: true
  });
  }
    listarCuentas(id: number): Observable<any> {
    return this.http.get<any>(
        `http://localhost:8090/api/cuentas/cliente/${id}`,
        { withCredentials: true }
    );
    }
    revisarApertura(id: number): Observable<any> {
    return this.http.get<any>(
        `${this.apiUrl.replace('/clientes', '/cuentas')}/abrir/${id}`,
        { withCredentials: true }
    );
    }
    confirmarApertura(id: number, token: string, aceptaTerminos: boolean): Observable<any> {
    return this.http.post<any>(
        `http://localhost:8090/api/cuentas/abrir/${id}`,
        { token, aceptaTerminos },
        { withCredentials: true }
    );
    }
    obtenerCuentaAbierta(idCuenta: number, idCliente: number): Observable<any> {
    return this.http.get<any>(
        `http://localhost:8090/api/cuentas/abierta/${idCuenta}/cliente/${idCliente}`,
        { withCredentials: true }
    );
    }
    listarTransferencias(id: number, estado: string = ''): Observable<any> {
    const url = `http://localhost:8090/api/transferencias/cliente/${id}`;
    return this.http.get<any>(
        estado ? `${url}?estado=${encodeURIComponent(estado)}` : url,
        { withCredentials: true }
    );
    }
    obtenerDatosNuevaTransferencia(id: number): Observable<any> {
    return this.http.get<any>(
        `http://localhost:8090/api/transferencias/nueva/${id}`,
        { withCredentials: true }
    );
    }
    realizarTransferencia(id: number, datos: any): Observable<any> {
    return this.http.post<any>(
        `http://localhost:8090/api/transferencias/realizar/${id}`,
        datos,
        { withCredentials: true }
    );
    }
    obtenerDetalleTransferencia(idTransferencia: number, idCliente: number): Observable<any> {
    return this.http.get<any>(
        `http://localhost:8090/api/transferencias/${idTransferencia}/cliente/${idCliente}`,
        { withCredentials: true }
    );
    }

listarClientesAdmin(buscar: string = '') {
  const params: any = {};
  if (buscar && buscar.trim()) {
    params.buscar = buscar.trim();
  }

  return this.http.get<any[]>('http://localhost:8090/api/clientes/admin', {
    params,
    withCredentials: true
  });
}
}