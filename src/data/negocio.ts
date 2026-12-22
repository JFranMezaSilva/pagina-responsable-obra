// ─────────────────────────────────────────────────────────────
// Datos del negocio. Todo lo que dice [PENDIENTE] hay que llenarlo
// con la información real de tu papá antes de publicar.
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: 'Ing. [PENDIENTE: nombre completo]',
  titulo: 'Responsable de obra e ingeniero civil',
  // Frase corta que aparece en la portada.
  lema: 'Supervisión y dirección de obra con respaldo profesional en Sinaloa.',
  // Párrafo "Sobre mí". 2 a 4 oraciones.
  presentacion:
    '[PENDIENTE: años de experiencia, tipo de obras que ha llevado y qué lo distingue].',
  cedula: '[PENDIENTE: número de cédula profesional]',
  registros: [
    // Ej.: 'Director Responsable de Obra, registro municipal Culiacán No. ___'
    '[PENDIENTE: registros, colegio de ingenieros, etc.]',
  ],
  ciudadBase: 'Culiacán',
  estado: 'Sinaloa',
  zonas: ['Culiacán', '[PENDIENTE: otros municipios]'],
  // Solo dígitos, con lada de país. Ej.: 5216671234567
  whatsapp: '520000000000',
  telefonoVisible: '[PENDIENTE: 667 000 0000]',
  correo: '[PENDIENTE: correo@ejemplo.com]',
  horario: 'Lunes a viernes, 8:00 a 18:00',
  mensajeWhatsApp:
    'Hola, vi su página y me interesa cotizar la responsiva / supervisión de una obra.',
};

export const servicios = [
  {
    titulo: 'Responsiva de obra',
    texto: 'Firma como responsable ante el municipio para licencias de construcción.',
  },
  {
    titulo: 'Supervisión y dirección de obra',
    texto: 'Visitas periódicas, control de calidad y cumplimiento del proyecto.',
  },
  {
    titulo: 'Bitácora y reportes',
    texto: 'Registro formal del avance, incidencias y acuerdos de la obra.',
  },
  {
    titulo: 'Trámites y licencias',
    texto: 'Acompañamiento en permisos, terminación de obra y regularizaciones.',
  },
  // [PENDIENTE: ajustar a los servicios reales de tu papá]
];

export const testimonios: { texto: string; autor: string; empresa?: string }[] = [
  // Solo con permiso de la persona. Deja la lista vacía para ocultar la sección.
  // { texto: 'Muy puntual con la bitácora y las visitas.', autor: 'Nombre', empresa: 'Constructora X' },
];

export const whatsappUrl = (mensaje = negocio.mensajeWhatsApp) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
