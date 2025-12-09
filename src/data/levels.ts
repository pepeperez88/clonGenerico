import { Level } from '../types/game';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Nivel 1: Mercantil Móvil Personas',
    question: '¿Cuál es el lenguaje de programación más utilizado para desarrollo web frontend?',
    options: ['Python', 'JavaScript', 'Java', 'C++'],
    correctAnswer: 1,
    points: 100,
    helpInfo: 'Este lenguaje se ejecuta en el navegador y es fundamental para crear páginas web interactivas.'
  },
  {
    id: 2,
    title: 'Nivel 2: Mercantil en Línea Personas',
    question: 'Si un tren viaja a 60 km/h durante 2 horas, ¿qué distancia recorre?',
    options: ['100 km', '120 km', '140 km', '160 km'],
    correctAnswer: 1,
    points: 100,
    helpInfo: 'Recuerda la fórmula: Distancia = Velocidad × Tiempo'
  },
  {
    id: 3,
    title: 'Nivel 3: Portal de Pagos',
    question: '¿En qué año llegó el ser humano a la Luna por primera vez?',
    options: ['1965', '1967', '1969', '1971'],
    correctAnswer: 2,
    points: 100,
    helpInfo: 'Este evento histórico ocurrió durante la misión Apollo 11.'
  },
  {
    id: 4,
    title: 'Nivel 4: Open Banking',
    question: '¿Qué significa la sigla "AI" en el contexto tecnológico?',
    options: ['Advanced Internet', 'Artificial Intelligence', 'Automated Integration', 'Applied Information'],
    correctAnswer: 1,
    points: 100,
    helpInfo: 'Es una tecnología que permite a las máquinas simular capacidades humanas.'
  },
  {
    id: 5,
    title: 'Nivel 5: MIA asistente virtual',
    question: '¿Cuál es el resultado de: 15 × 8 - 20?',
    options: ['100', '110', '120', '130'],
    correctAnswer: 0,
    points: 100,
    helpInfo: 'Primero realiza la multiplicación, luego la resta.'
  },
  {
    id: 6,
    title: 'Nivel 6: Mercantil Móvil Empresas',
    question: '¿Cuál es el planeta más grande del sistema solar?',
    options: ['Saturno', 'Neptuno', 'Júpiter', 'Urano'],
    correctAnswer: 2,
    points: 100,
    helpInfo: 'Este planeta es conocido por su gran mancha roja y tiene más de 70 lunas.'
  },
  {
    id: 7,
    title: 'Nivel 7: Mercantil en Línea Empresas',
    question: '¿Cuál de estas NO es una estructura de datos?',
    options: ['Array', 'Stack', 'Queue', 'Algorithm'],
    correctAnswer: 3,
    points: 100,
    helpInfo: 'Una estructura de datos es una forma de organizar información. Revisa cada opción cuidadosamente.'
  }
];
