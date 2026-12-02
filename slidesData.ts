export interface SlideMeta {
  id: number;
  shortTitle: string;
}

export const SLIDES_META: SlideMeta[] = [
  { id: 1, shortTitle: 'Portada' },
  { id: 2, shortTitle: 'Tu Facilitadora' },
  { id: 3, shortTitle: 'Mapa de herramientas' },
  { id: 4, shortTitle: 'Anatomía del Prompt' },
  { id: 5, shortTitle: 'Demo NotebookLM' },
  { id: 6, shortTitle: 'Plantilla de simulador' },
  { id: 7, shortTitle: 'Práctica en vivo' },
  { id: 8, shortTitle: 'Cierre y próximos pasos' },
];

export const TALK_BLOCKS = [
  '1. Herramientas clave',
  '2. Demo NotebookLM',
  '3. Práctica en vivo: Google AI Studio',
];

export const FACILITATOR_POINTS = [
  'Licenciada en Biología (Magna Cum Laude) y Doctora en Ciencias, mención Biología Celular (Mención Excelencia, UCV).',
  "Profesora e Investigadora de la Cátedra de Bioquímica, Escuela de Medicina 'Luis Razetti' (UCV), con 20 años de experiencia docente.",
  'Formación en IA: Introducción a la IA Generativa, Comunicación Científica con IA y Diplomado en Marketing Digital en Redes Sociales con IA (ULA), además de capacitación en Google Cloud Gen AI.',
  'Investigadora en innovación educativa con IA: proyectos de tutoría virtual, BioquiBot, Gamma.app y NotebookLM aplicados a la enseñanza.',
  "Creadora de 'Aprende IA con Deyanira' · @aprendeiacondeyanira",
];

export interface AiToolItem {
  id: string;
  name: string;
  tagline: string;
  whatIs: string;
  classroomUse: string;
  accent: 'violet' | 'cyan';
  url?: string;
}

export const AI_TOOLS: AiToolItem[] = [
  {
    id: 'gemini',
    name: 'Gemini',
    tagline: 'Asistencia conversacional multimodal',
    whatIs:
      'Asistente conversacional multimodal capaz de comprender texto, imágenes, documentos y código en una misma conversación.',
    classroomUse:
      'Planificar clases, redactar rúbricas de evaluación, diseñar actividades diferenciadas y estructurar prompts pedagógicos efectivos.',
    accent: 'violet',
    url: 'https://gemini.google.com',
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    tagline: 'Cuaderno basado en tus fuentes',
    whatIs:
      'Cuaderno de investigación basado exclusivamente en tus fuentes (PDF, guías, artículos) para evitar alucinaciones externas.',
    classroomUse:
      'Generar guías de estudio, bancos de preguntas de repaso, mapas conceptuales y resúmenes en audio tipo podcast para tus estudiantes.',
    accent: 'cyan',
    url: 'https://notebooklm.google.com',
  },
  {
    id: 'gamma-canva',
    name: 'Gamma / Canva',
    tagline: 'Diseño visual y presentaciones',
    whatIs:
      'Plataformas de creación visual impulsadas por IA que transforman esquemas e ideas en piezas gráficas y diapositivas estructuradas.',
    classroomUse:
      'Creación rápida de presentaciones visuales, infografías didácticas y materiales gráficos listos para proyectar a partir de un esquema.',
    accent: 'violet',
  },
  {
    id: 'ai-studio',
    name: 'Google AI Studio',
    tagline: 'Creación de recursos interactivos',
    whatIs:
      'Entorno de Google para prototipar con modelos avanzados y construir aplicaciones web funcionales desde el navegador.',
    classroomUse:
      'Construir simuladores, laboratorios virtuales y apps educativas interactivas a la medida de tu asignatura sin necesidad de programar desde cero.',
    accent: 'cyan',
    url: 'https://aistudio.google.com',
  },
];

export interface PromptBlockItem {
  tag: string;
  label: string;
  content: string;
  accent: 'violet' | 'cyan';
}

export const PROMPT_ANATOMY_BLOCKS: PromptBlockItem[] = [
  {
    tag: '[ROL]',
    label: 'Quién actúa',
    content: 'Actúa como profesor universitario de Química.',
    accent: 'cyan',
  },
  {
    tag: '[CONTEXTO]',
    label: 'A quién va dirigido',
    content: 'Mis estudiantes son de primer año de carrera.',
    accent: 'violet',
  },
  {
    tag: '[TAREA]',
    label: 'Qué debe hacer',
    content: 'Diseña una actividad práctica de laboratorio virtual.',
    accent: 'cyan',
  },
  {
    tag: '[FORMATO]',
    label: 'Cómo entregarlo',
    content: 'Entrega una lista de pasos con materiales y objetivo.',
    accent: 'violet',
  },
  {
    tag: '[RESTRICCIÓN]',
    label: 'Límites y condiciones',
    content: 'Debe durar 45 min y no requerir equipos complejos.',
    accent: 'cyan',
  },
];

export const FULL_ANATOMY_PROMPT = PROMPT_ANATOMY_BLOCKS.map(
  (b) => `${b.tag}: ${b.content}`
).join('\n');

export const NOTEBOOKLM_STEPS = [
  {
    step: '01',
    title: 'Subir una fuente cerrada',
    description:
      'Sube un PDF o guía de clase como fuente cerrada para que las respuestas se basen únicamente en tu material verificado.',
  },
  {
    step: '02',
    title: 'Generar guía y preguntas',
    description:
      'Pide una guía de estudio estructurada y preguntas de repaso con respuestas basadas exclusivamente en ese documento.',
  },
  {
    step: '03',
    title: 'Crear resumen en audio',
    description:
      'Genera un resumen en audio tipo podcast en pocos clics para que tus estudiantes repasen el tema en cualquier momento.',
  },
];

export const SIMULATOR_TEMPLATE_PROMPT = `Actúa como diseñador de recursos educativos interactivos.
Crea un simulador en un ÚNICO archivo HTML (con el CSS y el JavaScript incluidos en el mismo archivo, sin librerías externas) sobre el tema:
[ESCRIBE TU TEMA AQUÍ — por ejemplo: "la oferta y la demanda", "el ciclo del agua" o "la ley de Ohm"]
Requisitos:
- El estudiante debe poder interactuar con controles (deslizadores, botones o campos) y ver el resultado cambiar en tiempo real.
- Muestra una explicación breve del concepto y retroalimentación visual clara (un gráfico, una animación o números que cambian).
- Diseño limpio y accesible: texto grande, buen contraste y botones amplios.
- Incluye instrucciones cortas en pantalla para el estudiante.
Devuélveme el archivo HTML completo, listo para guardar y abrir.`;

export const PROKARYOTE_TRANSLATION_PROMPT = `Actúa como profesor universitario de Bioquímica y Biología Molecular y desarrollador de simuladores educativos interactivos. Crea una aplicación web interactiva que funcione como un simulador paso a paso del mecanismo de TRADUCCIÓN EN PROCARIOTES, con controles para avanzar, retroceder, reproducir/pausar y reiniciar. Representa visualmente el ribosoma procariota (subunidades 30S y 50S, sitios A, P y E), el mRNA (secuencia Shine-Dalgarno, codón de inicio AUG y codón de terminación UAA, UAG o UGA), los tRNA con anticodones y aminoácidos (fMet-tRNAfMet) y la cadena polipeptídica naciente, organizando el proceso en:
1. INICIACIÓN: Reconocimiento del mRNA (Shine-Dalgarno), formación del complejo de iniciación 70S y papel de los factores IF1, IF2-GTP e IF3.
2. ELONGACIÓN: Formación de enlaces peptídicos (peptidil transferasa 23S rRNA), translocación 5' -> 3' y papel de los factores EF-Tu, EF-Ts y EF-G.
3. TERMINACIÓN: Reconocimiento de codones de terminación (UAA, UAG, UGA) y papel de los factores RF1, RF2, RRF y EF-G para liberar el polipéptido y desensamblar el ribosoma.
Incluye al final una autoevaluación rápida para estudiantes.`;
