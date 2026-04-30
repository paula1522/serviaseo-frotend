import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { BotonComponent } from './shared/components/boton/boton.component';
import { CardComponent } from './shared/components/card/card.component';
import { TablaComponent } from './shared/components/tabla/tabla.component';
import { MensajeComponent } from './shared/components/mensaje/mensaje.component';
import { VerificarClienteComponent } from './pages/verificar-cliente/verificar-cliente.component';
import { CrearFacturaComponent } from './pages/crear-factura/crear-factura.component';
import { ListarFacturasComponent } from './pages/listar-facturas/listar-facturas.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    BotonComponent,
    CardComponent,
    TablaComponent,
    MensajeComponent,
    VerificarClienteComponent,
    CrearFacturaComponent,
    ListarFacturasComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
