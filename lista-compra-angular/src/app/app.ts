import { Component, computed, inject, signal } from '@angular/core';
import { ProductoItem } from './producto-item/producto-item';
import { ProductosService } from './productos/productos.service';

// Componente raíz: contiene el formulario y la lista de productos.
@Component({
  selector: 'app-root',
  imports: [ProductoItem],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // inject() pide a Angular la instancia única del servicio.
  // No hay que crearlo con new: Angular lo comparte en toda la app.
  private readonly productosService = inject(ProductosService);

  // Lista de productos como signal de solo lectura.
  // El componente la lee; solo el servicio puede modificarla.
  readonly productos = this.productosService.productos;

  // Texto del contador con singular y plural correctos.
  readonly textoPendientes = computed(() => {
    const cantidad = this.productosService.pendientes();
    return cantidad === 1 ? '1 pendiente' : cantidad + ' pendientes';
  });

  // Texto que el usuario está escribiendo en el campo.
  readonly nombre = signal('');

  // Mensaje de error visible y anunciado por el lector de pantalla.
  readonly mensajeError = signal('');

  // Dirección del próximo orden: true = A-Z, false = Z-A.
  // No indica cómo está ordenada ahora la lista: indica qué hará el botón.
  readonly siguienteOrdenAscendente = signal(true);

  // Valida y agrega el producto. Se ejecuta con el botón y con Enter,
  // porque ambos disparan el evento submit del formulario.
  agregar(evento: Event): void {
    // Evita el envío nativo del formulario, que recargaría la página.
    evento.preventDefault();

    const nombre = this.nombre().trim();

    // El trim() rechaza un texto de solo espacios,
    // igual que en la versión original.
    if (nombre === '') {
      this.mensajeError.set('Escribe un nombre antes de agregar el producto.');
      return;
    }

    // Defensa extra: maxlength ya limita la entrada en el navegador,
    // pero esta comprobación cubre valores que lleguen de otra forma.
    if (nombre.length > 80) {
      this.mensajeError.set('El nombre no puede superar los 80 caracteres.');
      return;
    }

    this.mensajeError.set('');

    // El servicio crea el id, guarda en localStorage y actualiza el estado.
    this.productosService.agregar(nombre);

    // Limpia el campo para escribir el siguiente producto.
    this.nombre.set('');
  }

  // Actualiza el nombre y oculta el error en cuanto el contenido es válido.
  alEscribir(evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.nombre.set(valor);

    if (this.mensajeError() && valor.trim() !== '') {
      this.mensajeError.set('');
    }
  }

  // Ordena la lista y alterna la dirección para el próximo clic.
  // El texto del botón muestra la acción que se hará al pulsarlo.
  ordenar(): void {
    this.productosService.ordenar(this.siguienteOrdenAscendente());
    this.siguienteOrdenAscendente.update((ascendente) => !ascendente);
  }

  // Marca o desmarca un producto. Lo pide ProductoItem con un output.
  alternarProducto(id: string): void {
    this.productosService.alternar(id);
  }

  // Elimina el producto. El servicio actualiza el estado y localStorage.
  eliminarProducto(id: string): void {
    this.productosService.eliminar(id);
  }
}
