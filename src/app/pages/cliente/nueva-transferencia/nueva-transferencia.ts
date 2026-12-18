import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-nueva-transferencia',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './nueva-transferencia.html',
  styleUrl: './nueva-transferencia.css'
})
export class NuevaTransferencia implements OnInit {

  idCliente = 0;
  cuentas: any[] = [];

  idCuentaOrigen = '';
  numeroCuentaDestino = '';
  monto = '';

  error = '';
  cargando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clienteService: Cliente,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));

    this.clienteService.obtenerDatosNuevaTransferencia(this.idCliente).subscribe({
      next: (respuesta) => {
        this.cuentas = respuesta.cuentas;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudieron cargar tus cuentas';
        this.cdr.detectChanges();
      }
    });
  }

  confirmar(): void {
    if (this.cargando) return;

    this.error = '';
    this.cargando = true;

    const datos = {
      idCuentaOrigen: this.idCuentaOrigen,
      numeroCuentaDestino: this.numeroCuentaDestino.trim(),
      monto: this.monto
    };

    this.clienteService.realizarTransferencia(this.idCliente, datos).subscribe({
      next: (respuesta) => {
        const transferencia = respuesta.transferencia;

        this.router.navigate([
          '/cliente/transferencias/detalle',
          transferencia.idtransferencia,
          'cliente',
          this.idCliente
        ]);
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo realizar la transferencia';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }
}