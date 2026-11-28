import { TestBed } from '@angular/core/testing';
import { ProductosService } from './productos.service';

// Pruebas del servicio: comprueban el estado y la persistencia
// sin depender de ningún componente ni de la interfaz.
describe('ProductosService', () => {
  let servicio: ProductosService;

  beforeEach(() => {
    // Cada prueba empieza con el almacenamiento limpio.
    localStorage.clear();
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(ProductosService);
  });

  it('arranca con la lista vacía', () => {
    expect(servicio.productos()).toEqual([]);
    expect(servicio.total()).toBe(0);
    expect(servicio.pendientes()).toBe(0);
  });

  it('agrega un producto, recorta espacios y lo persiste', () => {
    servicio.agregar('  Leche  ');

    expect(servicio.productos().length).toBe(1);
    expect(servicio.productos()[0].nombre).toBe('Leche');
    expect(servicio.productos()[0].completado).toBe(false);
    expect(servicio.pendientes()).toBe(1);

    const guardado = JSON.parse(localStorage.getItem('lista-compra:productos') ?? '[]');
    expect(guardado.length).toBe(1);
    expect(guardado[0].nombre).toBe('Leche');
  });

  it('alterna entre pendiente y completado', () => {
    servicio.agregar('Pan');
    const id = servicio.productos()[0].id;

    servicio.alternar(id);
    expect(servicio.completados()).toBe(1);
    expect(servicio.pendientes()).toBe(0);

    servicio.alternar(id);
    expect(servicio.completados()).toBe(0);
    expect(servicio.pendientes()).toBe(1);
  });

  it('elimina solo el producto indicado', () => {
    servicio.agregar('Huevos');
    servicio.agregar('Arroz');
    const id = servicio.productos()[0].id;

    servicio.eliminar(id);

    expect(servicio.productos().length).toBe(1);
    expect(servicio.productos()[0].nombre).toBe('Arroz');
  });

  it('ordena en ambos sentidos sin perder productos', () => {
    servicio.agregar('Zanahoria');
    servicio.agregar('Arroz');

    servicio.ordenar(true);
    expect(servicio.productos().map((producto) => producto.nombre)).toEqual(['Arroz', 'Zanahoria']);

    servicio.ordenar(false);
    expect(servicio.productos().map((producto) => producto.nombre)).toEqual(['Zanahoria', 'Arroz']);
  });

  it('recupera los productos guardados al crear el servicio', () => {
    localStorage.setItem(
      'lista-compra:productos',
      JSON.stringify([{ id: '1', nombre: 'Café', completado: true }]),
    );

    // Recrear el inyector simula recargar la página.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const nuevoServicio = TestBed.inject(ProductosService);

    expect(nuevoServicio.productos().length).toBe(1);
    expect(nuevoServicio.completados()).toBe(1);
  });
});
