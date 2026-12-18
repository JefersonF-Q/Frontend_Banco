import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Cliente } from '../../../services/cliente';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {

  nombres = '';
  apellidos = '';
  dni = '';
  correo = '';
  clave = '';

  error = '';
  mensaje = '';

  constructor(
    private cliente: Cliente,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  registrar(): void {
    this.error = '';
    this.mensaje = '';

    if (!/^\d{8}$/.test(this.dni.trim())) {
      this.error = 'El DNI debe tener 8 dígitos';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.correo.trim())) {
      this.error = 'Ingresa un correo electrónico válido';
      return;
    }

    if (!this.clave.trim()) {
      this.error = 'Ingresa una contraseña';
      return;
    }

    const datos = {
      nombres: this.nombres.trim(),
      apellidos: this.apellidos.trim(),
      dni: this.dni.trim(),
      correo: this.correo.trim(),
      clave: this.clave
    };

    this.cliente.registrarCliente(datos).subscribe({
      next: (respuesta) => {
        this.router.navigate(['/login'], {
          state: {
            mensajeRegistro: respuesta?.mensaje || 'Cliente registrado correctamente'
          }
        });
      },
      error: (err) => {
        console.error('Respuesta 400 del backend:', err);

        if (typeof err?.error === 'string') {
          this.error = err.error;
        } else {
          this.error = err?.error?.error || err?.error?.message || 'Error al registrar el cliente';
        }

        this.cdr.detectChanges();
      }
    });
  }
}