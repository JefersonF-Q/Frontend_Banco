import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Movimiento } from '../../../services/movimiento';

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movimientos.html',
  styleUrl: './movimientos.css'
})
export class Movimientos implements OnInit {

  idCliente!: number;
  movimientos: any[] = [];
  cargando = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movimientoService: Movimiento,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id || isNaN(Number(id))) {
      this.error = true;
      this.cargando = false;
      return;
    }

    this.idCliente = Number(id);
    this.listarMovimientos();
  }

  listarMovimientos(): void {
    this.cargando = true;
    this.error = false;
    this.movimientos = [];

    this.movimientoService.historialPorCliente(this.idCliente)
      .subscribe({
        next: (respuesta) => {
          console.log('Respuesta de movimientos:', respuesta);

          this.movimientos = Array.isArray(respuesta) ? respuesta : [];

          this.cargando = false;
          this.cdr.detectChanges();

          console.log('Movimientos cargados:', this.movimientos.length);
          console.log('Cargando:', this.cargando);
        },
        error: (err) => {
          console.error('Error al cargar movimientos:', err);

          this.error = true;
          this.cargando = false;
          this.cdr.detectChanges();
        }
      });
  }

  volver(): void {
    this.router.navigate(['/cliente/home', this.idCliente]);
  }
}