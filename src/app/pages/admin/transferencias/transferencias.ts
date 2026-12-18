import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Admin } from '../../../services/admin';

@Component({
  selector: 'app-transferencias-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './transferencias.html',
  styleUrl: './transferencias.css'
})
export class TransferenciasAdmin implements OnInit {

  transferencias: any[] = [];

  estado = '';
  cliente = '';
  desde = '';
  hasta = '';

  cargando = false;
  error = '';

  constructor(
    private adminService: Admin,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarTransferencias();
  }

  listarTransferencias(): void {
    this.cargando = true;
    this.error = '';

    this.adminService.listarTransferencias(
      this.estado,
      this.cliente,
      this.desde,
      this.hasta
    ).subscribe({
      next: (data) => {
        this.transferencias = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR TRANSFERENCIAS:', err);
        this.error = err.error?.error || 'No se pudieron cargar las transferencias.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  limpiarFiltros(): void {
    this.estado = '';
    this.cliente = '';
    this.desde = '';
    this.hasta = '';
    this.listarTransferencias();
  }
}