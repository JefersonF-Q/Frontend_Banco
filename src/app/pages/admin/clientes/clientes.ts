import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-clientes-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class ClientesAdmin implements OnInit {

  clientes: any[] = [];
  buscar = '';
  cargando = false;
  error = '';

  constructor(
    private clienteService: Cliente,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarClientes();
  }

  listarClientes(): void {
    this.cargando = true;
    this.error = '';

    this.clienteService.listarClientesAdmin(this.buscar).subscribe({
      next: (data) => {
        this.clientes = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR AL LISTAR CLIENTES:', err);
        this.error = err.error?.error || 'No se pudieron cargar los clientes.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  limpiarBusqueda(): void {
    this.buscar = '';
    this.listarClientes();
  }
}