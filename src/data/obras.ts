// Una entrada por obra. Para agregar fotos: guárdalas en src/assets/obras/
// e impórtalas arriba, así Astro las optimiza (tamaño y formato) solo.
import type { ImageMetadata } from 'astro';
import placeholder from '../assets/obra-placeholder.svg';

export type Obra = {
  titulo: string;
  tipo: string; // Casa habitación, local comercial, bodega, etc.
  ciudad: string;
  anio: number;
  rol: string; // Ej.: Responsable de obra, supervisor
  foto: ImageMetadata;
  descripcion?: string;
};

export const obras: Obra[] = [
  {
    titulo: '[PENDIENTE] Casa habitación dos niveles',
    tipo: 'Casa habitación',
    ciudad: 'Culiacán',
    anio: 2025,
    rol: 'Responsable de obra',
    foto: placeholder,
  },
  {
    titulo: '[PENDIENTE] Local comercial',
    tipo: 'Comercial',
    ciudad: 'Culiacán',
    anio: 2024,
    rol: 'Supervisión de obra',
    foto: placeholder,
  },
  {
    titulo: '[PENDIENTE] Bodega industrial',
    tipo: 'Industrial',
    ciudad: 'Navolato',
    anio: 2024,
    rol: 'Dirección de obra',
    foto: placeholder,
  },
];
