import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Supereroe } from '../models/supereroe.model';

@Injectable({
  providedIn: 'root'
})
export class SupereroiService {

  private baseUrl = 'http://localhost:3000/supereroi';

  constructor(private http: HttpClient) { }

  getSupereroi(): Observable<Supereroe[]> {
    return this.http.get<Supereroe[]>(this.baseUrl);
  }

  getSupereroe(id: number): Observable<Supereroe> {
    return this.http.get<Supereroe>(`${this.baseUrl}/${id}`);
  }

  addSupereroe(supereroe: Supereroe): Observable<Supereroe> {
    return this.http.post<Supereroe>(this.baseUrl, supereroe);
  }

}
