import { Injectable, computed, signal } from '@angular/core';
import { Producto } from './producto.model';

// Misma clave que usa la versión original, para que los datos guardados
// tengan el mismo formato y se puedan reutilizar.
const CLAVE_ALMACEN = 'lista-compra:productos';

// Servicio con una única instancia para toda la aplicación.
// Aquí vive el estado; los componentes solo lo leen y piden cambios.
@Injectable({ providedIn: 'root' })
export class ProductosService {
  // Estado privado: solo este servicio puede reemplazar el arreglo.
  // Se inicializa leyendo lo que haya en localStorage.
  private readonly _productos = signal<Producto[]>(this.cargar());

  // Vista pública de solo lectura: los componentes observan, pero no mutan.
  readonly productos = this._productos.asReadonly();

  // Valores derivados: se recalculan solos cuando cambia el estado.
  readonly total = computed(() => this._productos().length);

  readonly completados = computed(
    () => this._productos().filter((producto) => producto.completado).length,
  );

  readonly pendientes = computed(() => this.total() - this.completados());

  // Crea un producto nuevo y lo añade al final.
  agregar(nombre: string): void {
    const producto: Producto = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      completado: false,
    };

    // Creamos un arreglo nuevo en lugar de hacer push:
    // así el signal detecta el cambio y no mutamos el estado anterior.
    this.actualizar([...this._productos(), producto]);
  }

  // Cambia el estado de comprado de un producto concreto.
  alternar(id: string): void {
    this.actualizar(
      this._productos().map((producto) =>
        producto.id === id ? { ...producto, completado: !producto.completado } : producto,
      ),
    );
  }

  // Quita el producto cuyo id coincida.
  eliminar(id: string): void {
    this.actualizar(this._productos().filter((producto) => producto.id !== id));
  }

  // Ordena alfabéticamente. Recibe la dirección y ordena una copia
  // para no mutar el arreglo que contiene el signal.
  ordenar(ascendente: boolean): void {
    const factor = ascendente ? 1 : -1;

    const ordenados = [...this._productos()].sort(
      (a, b) => factor * a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }),
    );

    this.actualizar(ordenados);
  }

  // Punto único de escritura: actualiza el estado y persiste.
  // Evita olvidarse de guardar en alguna operación.
  private actualizar(productos: Producto[]): void {
    this._productos.set(productos);
    this.guardar(productos);
  }

  // Lee y valida el JSON guardado. Si está corrupto, empieza vacío.
  private cargar(): Producto[] {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACEN) ?? '[]');

      return Array.isArray(datos) ? datos : [];
    } catch (error) {
      console.warn('No se pudo leer la lista guardada:', error);
      return [];
    }
  }

  // Serializa el arreglo completo. Si falla, la app sigue en memoria.
  private guardar(productos: Producto[]): void {
    try {
      localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(productos));
    } catch (error) {
      console.warn('No se pudo guardar la lista:', error);
    }
  }
}
