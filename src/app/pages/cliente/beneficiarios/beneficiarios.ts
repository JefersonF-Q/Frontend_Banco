
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Beneficiario } from '../../../services/beneficiario';

@Component({
  selector: 'app-beneficiarios',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './beneficiarios.html',
  styleUrl: './beneficiarios.css'
})
export class Beneficiarios implements OnInit {

  idCliente = 0;
  beneficiarios: any[] = [];
  mensaje = '';
  error = '';
  cargando = true;
  mostrarConfirmacion = false;
idBeneficiarioEliminar = 0;

  constructor(
    private route: ActivatedRoute,
    private beneficiarioService: Beneficiario,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));
    this.listar();
  }

  listar(): void {
    this.cargando = true;

    this.beneficiarioService.listar(this.idCliente).subscribe({
      next: (respuesta) => {
        this.beneficiarios = respuesta;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.error || 'No se pudieron cargar los beneficiarios';
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  eliminar(id: number): void {
  this.idBeneficiarioEliminar = id;
  this.mostrarConfirmacion = true;
}

cancelarEliminacion(): void {
  this.mostrarConfirmacion = false;
  this.idBeneficiarioEliminar = 0;
}

confirmarEliminacion(): void {
  this.beneficiarioService.eliminar(this.idBeneficiarioEliminar).subscribe({
    next: (respuesta) => {
      this.mensaje = respuesta.mensaje;
      this.error = '';
      this.mostrarConfirmacion = false;
      this.idBeneficiarioEliminar = 0;
      this.listar();
      this.cdr.detectChanges();
    },
    error: (err) => {
      this.error = err.error?.error || 'No se pudo eliminar el beneficiario';
      this.mostrarConfirmacion = false;
      this.idBeneficiarioEliminar = 0;
      this.cdr.detectChanges();
    }
  });
}
}
