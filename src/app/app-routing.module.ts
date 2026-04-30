import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VerificarClienteComponent } from './pages/verificar-cliente/verificar-cliente.component';
import { CrearFacturaComponent } from './pages/crear-factura/crear-factura.component';
import { ListarFacturasComponent } from './pages/listar-facturas/listar-facturas.component';

const routes: Routes = [
  { path: '', redirectTo: '/facturas', pathMatch: 'full' },
  { path: 'verificar-cliente', component: VerificarClienteComponent },
  { path: 'crear-factura', component: CrearFacturaComponent },
  { path: 'facturas', component: ListarFacturasComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }