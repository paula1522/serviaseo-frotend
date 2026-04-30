import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TipoLimpieza } from '../models/tipo-limpieza.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TipoLimpiezaService {
  private apiUrl = `${environment.apiUrl}/tipos-limpieza`;

  constructor(private http: HttpClient) {}

  listarTipos(): Observable<TipoLimpieza[]> {
    return this.http.get<TipoLimpieza[]>(this.apiUrl);
  }
}