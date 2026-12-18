import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cuenta-abierta',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cuenta-abierta.html',
  styleUrl: './cuenta-abierta.css'
})
export class CuentaAbierta implements OnInit {

  idCliente = 0;
  cuenta: any = null;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.idCliente = Number(this.route.snapshot.paramMap.get('id'));

    const estado: any = this.location.getState();
    this.cuenta = estado?.cuenta || null;

    if (!this.cuenta) {
      this.router.navigate(['/cliente/cuentas', this.idCliente]);
    }
  }
}