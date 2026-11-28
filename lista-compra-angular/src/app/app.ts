import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductosService } from './productos/productos.service';

// Componente raíz: contiene el formulario y, en la siguiente etapa, la lista.
@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // inject() pide a Angular la instancia única del servicio.
  // No hay que crearlo con new: Angular lo comparte en toda la app.
  private readonly productosService = inject(ProductosService);

  // Referencia al input del template (marcado con #inputProducto).
  // Sirve para devolverle el foco después de agregar un producto.
  private readonly inputProducto = viewChild<ElementRef<HTMLInputElement>>('inputProducto');

  // Formulario reactivo con un único control: el nombre del producto.
  // nonNullable evita que el valor pueda ser null.
  readonly formulario = new FormGroup({
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
  });

  // Mensaje de error visible y anunciado por el lector de pantalla.
  readonly mensajeError = signal('');

  // Valida y agrega el producto. Se ejecuta con el botón y con Enter,
  // porque ambos disparan el evento submit del formulario.
  agregar(): void {
    const nombre = this.formulario.controls.nombre.value.trim();

    // Validators.required no rechaza un texto de solo espacios;
    // el trim() sí, igual que en la versión original.
    if (nombre === '') {
      this.mensajeError.set('Escribe un nombre antes de agregar el producto.');
      // Igual que la versión original: el foco vuelve al campo con error.
      this.inputProducto()?.nativeElement.focus();
      return;
    }

    this.mensajeError.set('');

    // El servicio crea el id, guarda en localStorage y actualiza el estado.
    this.productosService.agregar(nombre);

    // Limpia el campo y devuelve el foco para escribir el siguiente producto.
    this.formulario.reset();
    this.inputProducto()?.nativeElement.focus();
  }

  // Oculta el error en cuanto el usuario escribe contenido válido.
  alEscribir(): void {
    if (this.mensajeError() && this.formulario.controls.nombre.value.trim() !== '') {
      this.mensajeError.set('');
    }
  }
}
