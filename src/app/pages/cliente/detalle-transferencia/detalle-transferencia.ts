import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-detalle-transferencia',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-transferencia.html',
  styleUrl: './detalle-transferencia.css'
})
export class DetalleTransferencia implements OnInit {

  idTransferencia = 0;
  idCliente = 0;

  transferencia: any = null;
  enviada = false;

  error = '';
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private clienteService: Cliente,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idTransferencia = Number(
      this.route.snapshot.paramMap.get('idTransferencia')
    );

    this.idCliente = Number(
      this.route.snapshot.paramMap.get('idCliente')
    );

    this.clienteService.obtenerDetalleTransferencia(
      this.idTransferencia,
      this.idCliente
    ).subscribe({
      next: (respuesta) => {
        this.transferencia = respuesta.transferencia;
        this.enviada = respuesta.enviada;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo cargar el comprobante';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  esExitosa(): boolean {
    return this.transferencia?.estado === 'Exitosas' ||
           this.transferencia?.estado === 'Éxito';
  }

  obtenerUrlPDF(): string {
  return `http://localhost:8090/api/reportes/comprobante/${this.idTransferencia}/cliente/${this.idCliente}?modo=descargar`;
}
}