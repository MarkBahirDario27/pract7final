import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inicio',
  imports: [FormsModule],
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio {
  titulo: string = 'Página de Inicio'; 

  cambiarTitulo(): void {
    this.titulo = '¡Bienvenidos a Angular!'; 
  }
}