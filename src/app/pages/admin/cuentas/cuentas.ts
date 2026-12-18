import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Admin } from '../../../services/admin';

@Component({
  selector: 'app-cuentas-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cuentas.html',
  styleUrl: './cuentas.css'
})
export class CuentasAdmin implements OnInit {

  cuentas: any[] = [];
  cargando = true;
  error = '';
  mensaje = '';

  constructor(
    private adminService: Admin,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarCuentas();
  }

  listarCuentas(): void {
    this.cargando = true;
    this.error = '';

    this.adminService.listarCuentas().subscribe({
      next: (data) => {
        console.log('CUENTAS RECIBIDAS:', data);

        this.cuentas = data;
        this.cargando = false;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR CUENTAS:', err);

        this.error = err.error?.error || 'No se pudieron cargar las cuentas.';
        this.cargando = false;

        this.cdr.detectChanges();
      }
    });
  }

  cambiarEstado(cuenta: any): void {
    const nuevoEstado = cuenta.estado === 'Activa' ? 'Bloqueada' : 'Activa';

    this.adminService.cambiarEstadoCuenta(cuenta.idcuenta, nuevoEstado).subscribe({
      next: (respuesta) => {
        this.mensaje = respuesta.mensaje || 'Estado actualizado correctamente.';
        this.listarCuentas();
        this.cdr.detectChanges();
      },
      error: (err) => {
  console.error('ERROR AL CAMBIAR ESTADO:', err);
  this.error = err.error?.error || 'No se pudo actualizar el estado.';
  this.cdr.detectChanges();
}
    });
  }
}