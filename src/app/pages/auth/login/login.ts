import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  correo: string = '';
  clave: string = '';

  error: string = '';
  mensaje: string = '';
  mensajeRegistro: string = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  iniciarSesion(): void {

    this.error = '';
    this.mensaje = '';
    this.mensajeRegistro = history.state?.mensajeRegistro || '';
    

    this.auth.iniciarSesion(this.correo, this.clave).subscribe({

      next: (respuesta) => {

        this.mensaje = respuesta.mensaje;

        console.log('Inicio de sesión:', respuesta);

        this.router.navigateByUrl(respuesta.destino);

      },

      error: (err) => {

        this.error = err.error?.error || 'Error al iniciar sesión';

      }

    });

  }

}