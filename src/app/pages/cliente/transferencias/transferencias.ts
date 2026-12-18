import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cliente } from '../../../services/cliente';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-transferencias',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './transferencias.html',
  styleUrl: './transferencias.css'
  
})
export class Transferencias implements OnInit {

  idCliente = 0;
  transferencias: any[] = [];
  estadoSeleccionado = '';
  error = '';
  cargando = false;

  constructor(
    private route: ActivatedRoute,
    private clienteService: Cliente,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));
    this.listar();
  }

  listar(): void {
    this.cargando = true;
    this.error = '';

    this.clienteService.listarTransferencias(
      this.idCliente,
      this.estadoSeleccionado
    ).subscribe({
      next: (respuesta) => {
        this.transferencias = respuesta;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudieron cargar las transferencias';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  filtrar(): void {
    this.listar();
  }

  limpiar(): void {
    this.estadoSeleccionado = '';
    this.listar();
  }
}