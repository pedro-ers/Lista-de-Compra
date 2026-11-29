import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoItem } from './producto-item/producto-item';
import { ProductosService } from './productos/productos.service';

// Componente raíz: contiene el formulario y la lista de productos.
@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, ProductoItem],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // inject() pide a Angular la instancia única del servicio.
  // No hay que crearlo con new: Angular lo comparte en toda la app.
  private readonly productosService = inject(ProductosService);

  // Inyector necesario para usar afterNextRender fuera del constructor.
  private readonly injector = inject(Injector);

  // Lista de productos como signal de solo lectura.
  // El componente la lee; solo el servicio puede modificarla.
  readonly productos = this.productosService.productos;

  // Cantidad de productos pendientes (los que no están completados).
  readonly pendientes = this.productosService.pendientes;

  // Texto del contador con singular y plural correctos.
  readonly textoPendientes = computed(() => {
    const cantidad = this.pendientes();
    return cantidad === 1 ? '1 pendiente' : cantidad + ' pendientes';
  });

  // Referencias a los componentes hijos de la lista.
  // Permiten enfocar una fila concreta después de eliminar otra.
  private readonly items = viewChildren(ProductoItem);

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

  // Dirección del próximo orden: true = A-Z, false = Z-A.
  readonly ordenAscendente = signal(true);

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

    // Defensa extra: maxlength ya limita la entrada en el navegador,
    // pero Validators.maxLength también cubre valores que lleguen de otra forma.
    if (nombre.length > 80) {
      this.mensajeError.set('El nombre no puede superar los 80 caracteres.');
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

  // Ordena la lista y alterna la dirección para el próximo clic.
  // El texto del botón muestra la acción que se hará al pulsarlo.
  ordenar(): void {
    this.productosService.ordenar(this.ordenAscendente());
    this.ordenAscendente.update((ascendente) => !ascendente);
  }

  // Marca o desmarca un producto. Lo pide ProductoItem con un output.
  alternarProducto(id: string): void {
    this.productosService.alternar(id);
  }

  // Elimina el producto y coloca el foco en una fila predecible.
  eliminarProducto(id: string): void {
    // Guardamos la posición antes de borrar: después ya no existe.
    const indiceEliminado = this.productos().findIndex((producto) => producto.id === id);

    this.productosService.eliminar(id);

    // afterNextRender espera a que Angular ya haya pintado la lista nueva.
    // Sin esa espera, el <li> de destino todavía no existiría.
    afterNextRender(() => this.enfocarTrasEliminar(indiceEliminado), {
      injector: this.injector,
    });
  }

  // Siguiente producto; si era el último, el anterior;
  // si la lista queda vacía, el campo de texto.
  private enfocarTrasEliminar(indiceEliminado: number): void {
    const items = this.items();

    if (items.length === 0) {
      this.inputProducto()?.nativeElement.focus();
      return;
    }

    // El producto siguiente ocupa ahora el índice del borrado;
    // si borramos el último, el índice se ajusta al anterior.
    const indiceDestino = Math.min(indiceEliminado, items.length - 1);
    items[indiceDestino].enfocar();
  }
}
