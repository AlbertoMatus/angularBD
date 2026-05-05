import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Clientes {

  // CAMBIO AQUÍ: Cuando Render te dé tu URL (ej. https://tu-api.onrender.com), 
  // borra el localhost y pega tu nueva URL.
  // IMPORTANTE: No pongas una "/" al final.
  API = 'https://replicacionbd.onrender.com';

  constructor(private http: HttpClient) { }

  getClientes() {
    return this.http.get(`${this.API}/clientes`);
  }

  addCliente(cliente: any) {
    return this.http.post(`${this.API}/guardar`, cliente);
  }

  updateCliente(id: number, cliente: any) {
    return this.http.put(`${this.API}/clientes/${id}`, cliente);
  }

  deleteCliente(id: number) {
    return this.http.delete(`${this.API}/clientes/${id}`);
  }
}