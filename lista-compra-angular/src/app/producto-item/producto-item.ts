import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Producto } from '../productos/producto.model';

// Una fila de la lista. El host es el <li> que escribe App,
// así el HTML sigue siendo válido: <ul><li>...</li></ul>.
@Component({
  selector: 'li[app-producto-item]',
  templateUrl: './producto-item.html',
  styleUrl: './producto-item.css',
})
export class ProductoItem {
  // Producto que recibe del componente padre. Es obligatorio.
  readonly producto = input.required<Producto>();

  // Avisos hacia el padre: qué producto marcar o eliminar.
  readonly alternar = output<string>();
  readonly eliminar = output<string>();

  // Referencia al checkbox para poder enfocarlo tras eliminar otra fila.
  private readonly checkbox = viewChild.required<ElementRef<HTMLInputElement>>('checkbox');

  // App llama a este método cuando esta fila debe recibir el foco.
  enfocar(): void {
    this.checkbox().nativeElement.focus();
  }
}
