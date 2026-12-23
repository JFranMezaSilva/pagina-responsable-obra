// Método de la ruta crítica (CPM). Duraciones en semanas.
export type Actividad = { id: string; nombre: string; duracion: number; previas: string[] };

// En orden: cada actividad va después de sus previas.
export const actividades: Actividad[] = [
  { id: 'cimentacion', nombre: 'Cimentación', duracion: 3, previas: [] },
  { id: 'estructura', nombre: 'Estructura', duracion: 4, previas: ['cimentacion'] },
  { id: 'muros', nombre: 'Muros', duracion: 3, previas: ['estructura'] },
  { id: 'instalaciones', nombre: 'Instalaciones', duracion: 2, previas: ['estructura'] },
  { id: 'acabados', nombre: 'Acabados', duracion: 3, previas: ['muros', 'instalaciones'] },
  { id: 'exterior', nombre: 'Obra exterior', duracion: 2, previas: ['estructura'] },
];

export function calcular(atrasadas: Set<string>) {
  const dur = (a: Actividad) => a.duracion + (atrasadas.has(a.id) ? 1 : 0);
  const fin = new Map<string, number>();
  for (const a of actividades) fin.set(a.id, Math.max(0, ...a.previas.map((p) => fin.get(p)!)) + dur(a));
  const entrega = Math.max(...fin.values());

  // Hacia atrás: lo más tarde que puede terminar cada una sin mover la entrega.
  const limite = new Map(actividades.map((a) => [a.id, entrega]));
  for (const a of [...actividades].reverse())
    for (const p of a.previas) limite.set(p, Math.min(limite.get(p)!, limite.get(a.id)! - dur(a)));

  const filas = actividades.map((a) => ({
    ...a, inicio: fin.get(a.id)! - dur(a), duracion: dur(a), critica: limite.get(a.id) === fin.get(a.id),
  }));
  return { entrega, filas };
}
