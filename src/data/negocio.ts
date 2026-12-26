// ─────────────────────────────────────────────────────────────
// Datos del negocio. Todo lo que dice [PENDIENTE] hay que llenarlo
// con la información real de tu papá antes de publicar.
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: 'Ing. Francisco Meza Armenta',
  titulo: 'Consultoría y asesoría en construcción',
  // Frase para Google y para compartir la página.
  lema: 'Consultoría y asesoría en construcción con más de 25 años de experiencia en obra.',
  // Párrafo de la portada.
  experiencia:
    'Más de 25 años en obras hospitalarias, industriales, comerciales y de infraestructura. ' +
    'Desde Culiacán, para toda la República.',
  // Párrafo "Sobre mí". 2 a 4 oraciones.
  presentacion:
    'Ingeniero civil por la Universidad Autónoma de Sinaloa (2000) y maestro en Administración de la Construcción. ' +
    'He sido superintendente, director de construcción y asesor de planeación en obras hospitalarias, industriales, ' +
    'comerciales y de infraestructura, coordinando equipos multidisciplinarios y representando a la empresa ante ' +
    'clientes, dependencias, supervisión externa y proveedores.',
  cedula: '[PENDIENTE: número de cédula profesional]',
  // Para el aviso de privacidad. Usar domicilio de oficina o fiscal, nunca el particular.
  domicilioAviso: '[PENDIENTE: domicilio de trabajo para el aviso de privacidad]',
  // Del más antiguo al más reciente.
  trayectoria: [
    { periodo: '1995–2000', titulo: 'Ingeniería Civil', lugar: 'Universidad Autónoma de Sinaloa' },
    { periodo: '2011–2012', titulo: 'Maestría en Administración de la Construcción', lugar: 'Instituto Tecnológico de la Construcción' },
    { periodo: '2013–2017', titulo: 'Superintendente de obra', lugar: 'Hospital de Alta Especialidad “Dr. Manuel Cárdenas”, ISSSTE' },
    { periodo: '2017–2018', titulo: 'Asesor de planeación, programación y ruta crítica', lugar: 'Libramiento de Hermosillo' },
    // [PENDIENTE: registro de Director Responsable de Obra / perito, colegio de ingenieros]
  ],
  ciudadBase: 'Culiacán',
  estado: 'Sinaloa',
  zonas: ['Toda la República Mexicana'],
  // Solo dígitos, con lada de país. Ej.: 5216671234567
  whatsapp: '520000000000',
  telefonoVisible: '[PENDIENTE: 667 000 0000]',
  correo: 'ing.fcomeza@gmail.com',
  horario: 'Lunes a viernes, 8:00 a 18:00',
  mensajeWhatsApp:
    'Hola, vi su página y me interesa una asesoría para mi obra.',
};

// Etapas de una obra. Cada servicio indica en cuáles aplica; en las demás sale bajo “También ofrezco”.
export const etapas = [
  { id: 'antes', nombre: 'Antes de construir' },
  { id: 'durante', nombre: 'En construcción' },
  { id: 'cierre', nombre: 'Por terminar' },
] as const;
type Etapa = (typeof etapas)[number]['id'];

// El primero es el servicio principal y se muestra destacado.
export const servicios: { titulo: string; texto: string; etapas: Etapa[] }[] = [
  {
    titulo: 'Consultoría y asesoría en construcción',
    texto:
      'Acompañamiento experto para decidir bien antes y durante la obra: viabilidad, presupuesto, ' +
      'contratación, procesos constructivos y solución de problemas en campo.',
    etapas: ['antes', 'durante', 'cierre'],
  },
  {
    titulo: 'Planeación y ruta crítica',
    texto: 'Programas de obra, secuencia de actividades y control de tiempos.',
    etapas: ['antes'],
  },
  {
    titulo: 'Control de costo, tiempo y calidad',
    texto: 'Seguimiento de presupuesto, avance y especificaciones para que la obra cumpla lo pactado.',
    etapas: ['durante', 'cierre'],
  },
  {
    titulo: 'Dirección y supervisión de obra',
    texto: 'Coordinación de contratistas y equipos en campo, de la planeación a la entrega.',
    etapas: ['durante', 'cierre'],
  },
  {
    titulo: 'Contacto con mano de obra',
    texto: 'Te pongo en contacto con contratistas y cuadrillas de confianza según lo que necesita tu obra.',
    etapas: ['antes', 'durante'],
  },
  {
    titulo: 'Responsiva y trámites de obra',
    texto: 'Firma como responsable ante el municipio, bitácora, licencias y terminación de obra.',
    etapas: ['antes', 'durante', 'cierre'],
  },
];

export const testimonios: { texto: string; autor: string; empresa?: string }[] = [
  // Solo con permiso de la persona. Deja la lista vacía para ocultar la sección.
  // { texto: 'Muy puntual con la bitácora y las visitas.', autor: 'Nombre', empresa: 'Constructora X' },
];

export const whatsappUrl = (mensaje = negocio.mensajeWhatsApp) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

// Sin la llave de Web3Forms el formulario no entrega mensajes, así que no se muestra.
export const llaveFormulario: string | undefined = import.meta.env.PUBLIC_WEB3FORMS_KEY || undefined;

// Devuelve el dato, o undefined si sigue marcado como [PENDIENTE], para no mostrarlo en la página.
export const dato = (valor: string) => (valor.includes('[PENDIENTE') ? undefined : valor);

// El número de relleno (52 seguido de ceros) no cuenta como WhatsApp real.
export const tieneWhatsApp = !/^520*$/.test(negocio.whatsapp);

// Botones de contacto: abren WhatsApp y, mientras no haya número, llevan a la sección de contacto.
export const enlaceContacto = (mensaje?: string) => ({
  esWhatsApp: tieneWhatsApp,
  attrs: tieneWhatsApp
    ? { href: whatsappUrl(mensaje), target: '_blank', rel: 'noopener' }
    : { href: '/#contacto' },
});
