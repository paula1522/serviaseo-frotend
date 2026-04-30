import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private apiUrl = `${environment.apiUrl}/clientes`;

  constructor(private http: HttpClient) {}

verificar(numeroDocumento: string): Observable<Cliente> {
  return this.http.post<Cliente>(`${this.apiUrl}/verificar`, { numeroDocumento });
}
  registrar(cliente: Cliente): Observable<{ idCliente: number }> {
    return this.http.post<{ idCliente: number }>(`${this.apiUrl}/registrar`, cliente);
  }
}