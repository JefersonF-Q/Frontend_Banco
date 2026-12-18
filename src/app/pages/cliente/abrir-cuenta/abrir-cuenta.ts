import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-abrir-cuenta',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './abrir-cuenta.html',
  styleUrl: './abrir-cuenta.css'
})
export class AbrirCuenta implements OnInit {

  idCliente = 0;
  titular: any = null;
  totalCuentas = 0;
  maxCuentas = 3;
  token = '';

  aceptaTerminos = false;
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

    this.clienteService.revisarApertura(this.idCliente).subscribe({
      next: (respuesta) => {
        this.titular = respuesta.titular;
        this.totalCuentas = respuesta.totalCuentas;
        this.maxCuentas = respuesta.maxCuentas;
        this.token = respuesta.token;

        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo revisar la apertura de la cuenta';
        this.cdr.detectChanges();
      }
    });
  }

  confirmar(): void {
    if (!this.aceptaTerminos || this.cargando) {
      return;
    }

    this.error = '';
    this.cargando = true;

    this.clienteService.confirmarApertura(
      this.idCliente,
      this.token,
      this.aceptaTerminos
    ).subscribe({
      next: (respuesta) => {
        this.router.navigate(
          ['/cliente/cuentas/abierta', this.idCliente],
          { state: { cuenta: respuesta.cuenta } }
        );
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo abrir la cuenta';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }
}