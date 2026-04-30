import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CrearFacturaRequest, FacturaListado } from '../models/factura.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FacturaService {
  private apiUrl = `${environment.apiUrl}/facturas`;

  constructor(private http: HttpClient) {}


  crearFactura(data: CrearFacturaRequest): Observable<{ idFactura: number }> {
    return this.http.post<{ idFactura: number }>(this.apiUrl, data);
  }

  listarFacturas(): Observable<FacturaListado[]> {
    return this.http.get<FacturaListado[]>(this.apiUrl);
  }

  detalleFactura(idFactura: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${idFactura}`);
  }

  enviarEmail(idFactura: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${idFactura}/enviar-email`, {});
  }
}