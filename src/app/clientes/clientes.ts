import { Component } from '@angular/core';
import { Clientes } from '../services/clientes';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class ClientesComponent {

  clientes: any[] = [];
  cliente: any = { id: 0, nombre: '' };

  constructor(private servicio: Clientes) {
    this.obtenerClientes();
  }

  obtenerClientes() {
    this.servicio.getClientes().subscribe((data: any) => {
      this.clientes = data;
    });
  }

  guardar() {
    this.servicio.addCliente(this.cliente).subscribe(() => {
      this.obtenerClientes();
      this.cliente = { id: 0, nombre: '' };
      this.modoEdicion = false;
    });
  }

  eliminar(id: number) {
    this.servicio.deleteCliente(id).subscribe(() => {
      this.obtenerClientes();
    });
  }

  editar(c: any) {
    this.cliente = { ...c };
    this.modoEdicion = true;
  }
  actualizar() {
    this.servicio.updateCliente(this.cliente.id, this.cliente).subscribe(() => {
      this.obtenerClientes();
      this.cliente = { id: 0, nombre: '' };
      this.modoEdicion = false;
    });
  }
  modoEdicion: boolean = false;
}
