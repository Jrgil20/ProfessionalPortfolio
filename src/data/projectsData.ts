export type Technology = {
  name: string;
  color: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  technologies: Technology[];
  role: string;
  duration: string;
  liveUrl?: string;
  repoUrl?: string;
  features: string[];
  category: 'academic' | 'personal' | 'professional';
};

export const categories = ['All', 'Academic', 'Personal', 'Professional'];

export const projectsData: Project[] = [
  {
    id: 'zivo',
    title: 'Zivo — Order Tracking Platform',
    description: 'Backend en producción para Ortega Dry Cleaners (EE. UU.): rastreo de órdenes y notificaciones transaccionales por SMS/WhatsApp.',
    longDescription: 'Plataforma desplegada y operando en producción para una tintorería en Estados Unidos. Arquitectura sobre Supabase Edge Functions con TypeScript, PostgreSQL con Row-Level Security por cliente, tokens criptográficos para el lookup de órdenes, webhooks idempotentes y mensajería Twilio con cumplimiento A2P. El sistema notifica automáticamente los cambios de estado de cada orden sin intervención manual del negocio.',
    imageUrl: '',
    technologies: [
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Supabase', color: '#3ECF8E' },
      { name: 'PostgreSQL', color: '#4169E1' },
      { name: 'Twilio', color: '#F22F46' }
    ],
    role: 'Lead Backend & Cloud Engineer',
    duration: 'Sep 2026 – Actualidad',
    liveUrl: 'https://ortegadrycleaners.com',
    features: [
      'Edge Functions en TypeScript con despliegue continuo',
      'Row-Level Security por cliente en PostgreSQL',
      'Webhooks idempotentes para eventos de mensajería',
      'Lookup de órdenes con tokens criptográficos',
      'Cumplimiento A2P para SMS transaccional en EE. UU.'
    ],
    category: 'professional'
  },
  {
    id: 'edge-clean-copilot',
    title: 'Edge Clean Copilot 1.5B',
    description: 'SLM de código afinado con LoRA y cuantizado a 4 bits, acoplado a un validador AST que impone Clean Architecture sin conexión.',
    longDescription: 'Proyecto de investigación aplicada: fine-tuning QLoRA de Qwen2.5-Coder-1.5B en una NVIDIA DGX Spark, cuantización GGUF Q4_K_M para inferencia local con Ollama/llama.cpp y un validador estático AST que rechaza imports y dependencias que violen las capas de Clean Architecture. El modelo propone; el parser decide. Publicado en Hugging Face como jrgil/edge-clean-copilot-1.5b-gguf.',
    imageUrl: '',
    technologies: [
      { name: 'Python', color: '#3776AB' },
      { name: 'LoRA / QLoRA', color: '#FF6F00' },
      { name: 'GGUF', color: '#8E44AD' },
      { name: 'AST', color: '#2ECC71' }
    ],
    role: 'Autor / Investigador',
    duration: 'Oct 2026 – Actualidad',
    repoUrl: 'https://huggingface.co/jrgil/edge-clean-copilot-1.5b-gguf',
    features: [
      'Fine-tuning QLoRA sobre Qwen2.5-Coder-1.5B',
      'Cuantización Q4_K_M para hardware de consumo',
      'Validación determinista de arquitectura con AST',
      'Inferencia offline con llama.cpp / Ollama',
      'Modelo y model card publicados en Hugging Face'
    ],
    category: 'personal'
  },
  {
    id: 'mus3o',
    title: 'mus3o — Palacio de la Memoria 3D',
    description: '1.er lugar en Venezuela en Platanus Hack 26: palacio de la memoria 3D con DSL espacial y motor Monte Carlo sobre 52 comunas.',
    longDescription: 'Proyecto ganador del primer lugar nacional en Platanus Hack 26, desarrollado en 36 horas y llevado a la final presencial de Santiago de Chile. Combina React Three Fiber con un DSL espacial propio para construir un palacio de la memoria navegable y un motor de simulación urbana Monte Carlo que evaluó 52 comunas; el equipo quedó #11 de 48 (Top 23%) en la categoría de Ejecución.',
    imageUrl: '',
    technologies: [
      { name: 'React Three Fiber', color: '#61DAFB' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Monte Carlo', color: '#E67E22' }
    ],
    role: 'Desarrollador',
    duration: '36 horas · Oct–Nov 2026',
    features: [
      '1.er lugar nacional en Venezuela',
      '#11 de 48 equipos en Ejecución en Santiago',
      'DSL espacial propio sobre React Three Fiber',
      'Simulación estocástica de 52 comunas'
    ],
    category: 'personal'
  },
  {
    id: 'arrowmaze',
    title: 'Arrow Maze',
    description: 'Juego móvil multirrepositorio con backend REST, Clean Architecture, BDD y CI/CD automatizado.',
    longDescription: 'Juego de rompecabezas construido con React 18, TypeScript y Capacitor sobre un backend Node.js/Express con PostgreSQL. Aplica Clean Architecture en 4 capas, SOLID, patrones GoF, especificación por comportamiento (Gherkin) y un pipeline de GitHub Actions que valida cada cambio. Versión 1.2.0.',
    imageUrl: '',
    technologies: [
      { name: 'React 18', color: '#61DAFB' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Node.js', color: '#339933' },
      { name: 'PostgreSQL', color: '#4169E1' }
    ],
    role: 'Backend & Mobile Developer',
    duration: '2026',
    repoUrl: 'https://github.com/NRC25783-G4-ArrowMaze',
    features: [
      'Clean Architecture y DDD aplicados end-to-end',
      'BDD con Gherkin sobre flujos de dominio',
      'CI/CD con GitHub Actions',
      'Backend REST con PostgreSQL'
    ],
    category: 'academic'
  },
  {
    id: 'ac_alive',
    title: 'AC_alive',
    description: 'El Juego de la Vida es un autómata celular creado por John Horton Conway en 1970. Es un juego de cero jugadores determinado por el estado inicial.',
    longDescription: 'Proyecto académico de Algoritmo y Programación 1 que implementa el Juego de la Vida de Conway usando matrices para el caldo de cultivo y procedimientos gráficos interactivos. Incluye inicialización, validación de entradas, gestión de archivos, cálculo de vecinas, aplicación de reglas, transición de generaciones y menús de configuración personalizables.',
    imageUrl: 'https://i.imgur.com/gQxbQbP.jpg',
    technologies: [
      { name: 'Pascal', color: '#B0CEFF' }
    ],
    role: 'Desarrollador',
    duration: 'Semestre',
    repoUrl: 'https://github.com/Jrgil20/AlgProg1',
    features: [
      'Definición de matrices para representar el caldo de cultivo y células vecinas',
      'Procedimientos gráficos para presentación, menús interactivos e impresión de la matriz',
      'Inicialización de datos por defecto y validación de entradas de usuario',
      'Gestión de archivos: revisión de entrada y escritura del estado en archivos de salida',
      'Cálculo de vecinas, aplicación de reglas de Conway y transición de generaciones',
      'Opciones de personalización de colores, bordes, rutas y modos de población',
      'Programa principal con flujo de menús, edición del caldo de cultivo y visualización de resultados'
    ],
    category: 'academic'
  },
  {
    id: 'centro_estudiantes',
    title: 'Centro De Estudiantes',
    description: 'Este es el proyecto academico desarrollado en la materia de algoritmos y programacion 2, basado en el lenguaje de programacion C, el cual tiene como objetivo la gestion de registros de estudiantes, cursos y materias.',
    longDescription: `Este es el proyecto academico desarrollado en la materia de algoritmos y programacion 2, basado en el lenguaje de programacion C, el cual tiene como objetivo la gestion de registros de estudiantes, cursos y materias.\n\nBajo la supervision del profesor: Omar Jesus Hernandez\n\nEl proyecto CentroDeEstudiantes está diseñado para gestionar registros de estudiantes, cursos y materias en una institución educativa. Proporciona funcionalidades para agregar, modificar, eliminar y consultar información sobre estudiantes, cursos y materias. El objetivo principal es facilitar la administración académica y el seguimiento del desempeño estudiantil.`,
    imageUrl: '',
    technologies: [
      { name: 'C', color: '#A8B9CC' }
    ],
    role: 'Desarrollador',
    duration: '1 semestre',
    repoUrl: 'https://github.com/Jrgil20/Proyecto_AlgProgram2',
    features: [
      'Agregar_Materia: Agrega una nueva materia a la lista de materias.',
      'Agregar_Curso: Agrega un nuevo curso a la lista de cursos.',
      'Agregar_Persona: Agrega un nuevo estudiante a la lista de personas.',
      'Agregar_Curso_persona: Inscribe a un estudiante en un curso.',
      'Modificar_Materia: Modifica los detalles de una materia existente.',
      'Modificar_Curso: Modifica los detalles de un curso existente.',
      'Modificar_Persona: Modifica los detalles de un estudiante existente.',
      'Modificar_Curso_persona: Modifica la inscripción de un estudiante en un curso.',
      'Eliminar_materia: Elimina una materia y sus cursos asociados.',
      'Eliminar_curso: Elimina un curso y sus referencias en el sistema.',
      'Eliminar_persona: Elimina un estudiante y sus participaciones.',
      'Eliminar_curso_persona: Elimina la participación de un estudiante en un curso.',
      'Consultar_materia: Consulta y muestra detalles de materias.',
      'Consultar_curso: Consulta y muestra detalles de cursos.',
      'Consultar_Personas: Consulta y muestra detalles de estudiantes.',
      'C_NombreMateria: Busca materias por nombre y muestra sus cursos asociados.',
      'C_NombreAlumno: Busca estudiantes por nombre y muestra sus detalles.',
      'c_Materia: Muestra los detalles de una materia y sus cursos asociados.',
      'c_CursosDePeriodo: Muestra los cursos ofrecidos en un semestre específico.',
      'C_Aprobados: Muestra los estudiantes que han aprobado una materia.',
      'C_Cursos: Muestra todos los cursos con sus estudiantes y calificaciones.',
      'C_CursosDeAnyoLapso: Muestra los cursos de un año y lapso específicos.',
      'C_Alumno: Muestra los cursos y calificaciones de un estudiante específico.',
      'Exportar_Materias, Exportar_Cursos, Exportar_Personas: Guardan datos en archivos.',
      'Importar_Materias, Importar_Cursos, Importar_Personas: Cargan datos desde archivos.'
    ],
    category: 'academic'
  }
];