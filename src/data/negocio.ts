// ─────────────────────────────────────────────────────────────
// Datos del negocio. Todo lo que dice [PENDIENTE] hay que llenarlo
// con la información real de tu papá antes de publicar.
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: 'Ing. Francisco Meza Armenta',
  titulo: 'Ingeniero civil · Director y responsable de obra',
  // Frase corta que aparece en la portada.
  lema: 'Más de 25 años dirigiendo obras con control de costo, tiempo y calidad.',
  // Párrafo "Sobre mí". 2 a 4 oraciones.
  presentacion:
    'Ingeniero civil por la Universidad Autónoma de Sinaloa (2000) y maestro en Administración de la Construcción. ' +
    'He sido superintendente, director de construcción y asesor de planeación en obras hospitalarias, industriales, ' +
    'comerciales y de infraestructura, coordinando equipos multidisciplinarios y representando a la empresa ante ' +
    'clientes, dependencias, supervisión externa y proveedores.',
  cedula: '[PENDIENTE: número de cédula profesional]',
  registros: [
    'Ingeniero Civil, Universidad Autónoma de Sinaloa (1995–2000)',
    'Maestría en Administración de la Construcción, Instituto Tecnológico de la Construcción (2011–2012)',
    // [PENDIENTE: registro de Director Responsable de Obra / perito, colegio de ingenieros]
  ],
  ciudadBase: 'Culiacán',
  estado: 'Sinaloa',
  zonas: ['Culiacán', '[PENDIENTE: otros municipios]'],
  // Solo dígitos, con lada de país. Ej.: 5216671234567
  whatsapp: '520000000000',
  telefonoVisible: '[PENDIENTE: 667 000 0000]',
  correo: 'ing.fcomeza@gmail.com',
  horario: 'Lunes a viernes, 8:00 a 18:00',
  mensajeWhatsApp:
    'Hola, vi su página y me interesa cotizar la responsiva / supervisión de una obra.',
};

export const servicios = [
  {
    titulo: 'Dirección y superintendencia de obra',
    texto: 'Coordinación de contratistas y equipos en campo, de la planeación a la entrega.',
  },
  {
    titulo: 'Control de costo, tiempo y calidad',
    texto: 'Seguimiento de presupuesto, avance y especificaciones para que la obra cumpla lo pactado.',
  },
  {
    titulo: 'Planeación y ruta crítica',
    texto: 'Programas de obra, secuencia de actividades y control de tiempos.',
  },
  {
    titulo: 'Responsiva y trámites de obra',
    texto: 'Firma como responsable ante el municipio, bitácora, licencias y terminación de obra.',
  },
  // [PENDIENTE: confirmar con tu papá que estos son los servicios que ofrece hoy]
];

export const testimonios: { texto: string; autor: string; empresa?: string }[] = [
  // Solo con permiso de la persona. Deja la lista vacía para ocultar la sección.
  // { texto: 'Muy puntual con la bitácora y las visitas.', autor: 'Nombre', empresa: 'Constructora X' },
];

export const whatsappUrl = (mensaje = negocio.mensajeWhatsApp) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
