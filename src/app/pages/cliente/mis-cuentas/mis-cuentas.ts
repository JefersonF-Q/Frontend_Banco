import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-mis-cuentas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mis-cuentas.html',
  styleUrl: './mis-cuentas.css'
})
export class MisCuentas implements OnInit {

  cuentas: any[] = [];
  idCliente = 0;
  maxCuentas = 3;
  puedeAbrir = false;
  error = '';
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    private clienteService: Cliente,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));

    this.clienteService.listarCuentas(this.idCliente).subscribe({
      next: (respuesta) => {
        this.cuentas = respuesta.cuentas;
        this.maxCuentas = respuesta.maxCuentas;
        this.puedeAbrir = respuesta.puedeAbrir;

        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudieron cargar las cuentas';
        this.cdr.detectChanges();
      }
    });
  }
}