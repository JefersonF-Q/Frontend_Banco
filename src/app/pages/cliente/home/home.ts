import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { Cliente } from '../../../services/cliente';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  cliente: any = null;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private clienteService: Cliente,
    private auth: Auth,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      if (!id) {
        this.error = 'ID de cliente no válido';
        this.cdr.detectChanges();
        return;
      }

      this.clienteService.obtenerCliente(id).subscribe({
        next: (respuesta) => {
          this.cliente = respuesta;
          this.error = '';
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = err.error?.error || 'No se pudo cargar tu información';
          this.cdr.detectChanges();
        }
      });
    });
  }

  cerrarSesion(): void {
    this.auth.cerrarSesion().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}