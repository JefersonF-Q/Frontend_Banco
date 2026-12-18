import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Home } from './pages/cliente/home/home';
import { Inicio } from './pages/inicio/inicio';
import { Registro } from './pages/auth/registro/registro';
import { MisCuentas } from './pages/cliente/mis-cuentas/mis-cuentas';
import { AbrirCuenta } from './pages/cliente/abrir-cuenta/abrir-cuenta';
import { CuentaAbierta } from './pages/cliente/cuenta-abierta/cuenta-abierta';
import { Transferencias } from './pages/cliente/transferencias/transferencias';
import { NuevaTransferencia } from './pages/cliente/nueva-transferencia/nueva-transferencia';
import { DetalleTransferencia } from './pages/cliente/detalle-transferencia/detalle-transferencia';
import { Beneficiarios } from './pages/cliente/beneficiarios/beneficiarios';
import { NuevoBeneficiario } from './pages/cliente/nuevo-beneficiario/nuevo-beneficiario';
import { EditarBeneficiario } from './pages/cliente/editar-beneficiario/editar-beneficiario';
import { Movimientos } from './pages/cliente/movimientos/movimientos';
import { AdminHome } from './pages/admin/home/home';
import { CuentasAdmin } from './pages/admin/cuentas/cuentas';
import { TransferenciasAdmin } from './pages/admin/transferencias/transferencias';
import { ClientesAdmin } from './pages/admin/clientes/clientes';
export const routes: Routes = [
  {
    path: '',
    component: Inicio
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'cliente/home/:id',
    component: Home
  },
  {
  path: 'registro',
  component: Registro
  },
  { path: 'cliente/cuentas/:id',
     component: MisCuentas 
  },
  { path: 'cliente/cuentas/abrir/:id',
    component: AbrirCuenta 
  },
  {  
     path: 'cliente/cuentas/abierta/:id',
    component: CuentaAbierta 
  },
  {
     path: 'cliente/transferencias/:id',
     component: Transferencias 
   },
   {
     path: 'cliente/transferencias/nueva/:id',
      component: NuevaTransferencia 
    },
   {
     path: 'cliente/transferencias/detalle/:idTransferencia/cliente/:idCliente',
      component: DetalleTransferencia 
    },
    { 
        path: 'cliente/beneficiarios/:id',
         component: Beneficiarios 
    },
    { 
        path: 'cliente/beneficiarios/nuevo/:id',
         component: NuevoBeneficiario 
    },
    { 
        path: 'cliente/beneficiarios/editar/:idBeneficiario',
         component: EditarBeneficiario 
    },
    {
         path: 'cliente/movimientos/:id',
        component: Movimientos
    },
    { path: 'admin/home', component: AdminHome },
    { path: 'admin/cuentas', component: CuentasAdmin },
    { path: 'admin/transferencias', component: TransferenciasAdmin },
    { path: 'admin/clientes', component: ClientesAdmin }
]