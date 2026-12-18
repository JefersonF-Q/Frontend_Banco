
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Beneficiario } from '../../../services/beneficiario';

@Component({
  selector: 'app-editar-beneficiario',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './editar-beneficiario.html',
  styleUrl: './editar-beneficiario.css'
})
export class EditarBeneficiario implements OnInit {

  idBeneficiario = 0;
  idCliente = 0;
  numeroCuenta = '';
  alias = '';
  error = '';
  cargando = true;
  guardando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private beneficiarioService: Beneficiario,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idBeneficiario = Number(
      this.route.snapshot.paramMap.get('idBeneficiario')
    );

    this.buscar();
  }

  buscar(): void {
    this.beneficiarioService.buscar(this.idBeneficiario).subscribe({
      next: (respuesta) => {
        this.idCliente = respuesta.cliente.idcliente;
        this.alias = respuesta.alias;
        this.numeroCuenta = respuesta.cuenta.numero_cuenta;

        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se pudo cargar el beneficiario.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  actualizar(): void {
    this.error = '';

    if (!this.alias.trim()) {
      this.error = 'Ingresa un alias.';
      return;
    }

    this.guardando = true;

    this.beneficiarioService.actualizar(
      this.idBeneficiario,
      this.alias.trim()
    ).subscribe({
      next: () => {
        this.router.navigate([
          '/cliente/beneficiarios',
          this.idCliente
        ]);
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo actualizar el alias.';
        this.guardando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
