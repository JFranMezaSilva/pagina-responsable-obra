// Una entrada por obra. Para agregar fotos: guárdalas en src/assets/obras/
// e impórtalas arriba, así Astro las optimiza (tamaño y formato) solo.
import type { ImageMetadata } from 'astro';

export type Ilustracion = 'hospital' | 'almacen' | 'planta' | 'carretera';

export type Obra = {
  titulo: string;
  tipo: string; // Casa habitación, local comercial, bodega, etc.
  ciudad: string;
  anio: string;
  rol: string; // Ej.: Responsable de obra, supervisor
  ilustracion: Ilustracion; // Dibujo que se muestra mientras no haya foto
  foto?: ImageMetadata;
  descripcion?: string;
};

export const obras: Obra[] = [
  {
    titulo: 'Ampliación y remodelación del Hospital de Alta Especialidad “Dr. Manuel Cárdenas” ISSSTE',
    tipo: 'Hospitalaria · Obra pública',
    ciudad: '[PENDIENTE: confirmar ciudad]',
    anio: '2013–2017',
    rol: 'Superintendente de obra',
    ilustracion: 'hospital',
    descripcion:
      'Imagenología, hospitalización, quirófanos, recuperación y esterilización, con el hospital en funcionamiento.',
  },
  {
    titulo: 'Centro de distribución de carne con calidad de exportación',
    tipo: 'Industrial · Alimentaria',
    ciudad: '[PENDIENTE: confirmar ciudad]',
    anio: '[PENDIENTE: año]',
    rol: 'Superintendente de obra',
    ilustracion: 'almacen',
    descripcion: 'Superficie de 7,000 m².',
  },
  {
    titulo: 'Remodelación del área de producción de un rastro ganadero',
    tipo: 'Industrial · Alimentaria',
    ciudad: '[PENDIENTE: confirmar ciudad]',
    anio: '[PENDIENTE: año]',
    rol: 'Superintendente de obra',
    ilustracion: 'planta',
    descripcion: 'Trabajos realizados con la planta en plena operación.',
  },
  {
    titulo: 'Libramiento de Hermosillo',
    tipo: 'Infraestructura carretera',
    ciudad: 'Hermosillo, Sonora',
    anio: '2017–2018',
    rol: 'Asesor de planeación, programación y ruta crítica',
    ilustracion: 'carretera',
  },
];
