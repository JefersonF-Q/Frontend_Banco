
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Beneficiario } from '../../../services/beneficiario';

@Component({
  selector: 'app-nuevo-beneficiario',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './nuevo-beneficiario.html',
  styleUrl: './nuevo-beneficiario.css'
})
export class NuevoBeneficiario implements OnInit {

  idCliente = 0;
  numeroCuenta = '';
  alias = '';
  error = '';
  cargando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private beneficiarioService: Beneficiario,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));
  }

  registrar(): void {
    this.error = '';

    if (!this.numeroCuenta.trim() || !this.alias.trim()) {
      this.error = 'Completa todos los campos.';
      return;
    }

    this.cargando = true;

    const datos = {
      idCliente: this.idCliente,
      numeroCuenta: this.numeroCuenta.trim(),
      alias: this.alias.trim()
    };

    this.beneficiarioService.registrar(datos).subscribe({
      next: () => {
        this.router.navigate(['/cliente/beneficiarios', this.idCliente]);
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudo registrar el beneficiario.';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
