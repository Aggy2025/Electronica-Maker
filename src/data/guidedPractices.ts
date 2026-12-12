import type {
  CircuitNodeId,
  DiagnosticScenario,
  GerberLayer,
  LedColor,
  ModuleId,
  MultimeterMode,
  PcbRevision,
  PcbViewMode,
  PullMode,
  SolderJointQuality,
} from '../sim/electronics';
import type { OhmAuxView } from '../components/stages/OhmsLawStage';
import type { SensorType } from '../components/stages/SensorsStage';

export type MakerLevel =
  | 'Exploradores Maker'
  | 'Inventores Maker'
  | 'Creadores Maker'
  | 'Diseñadores Maker'
  | 'Innovation Lab';

export interface SimulatorPreset {
  moduleId: ModuleId;
  label: string;
  ohmVoltage?: number;
  ohmResistance?: number;
  ohmAuxView?: OhmAuxView;
  ledVoltage?: number;
  ledResistance?: number;
  ledColor?: LedColor;
  ledPolarity?: 'forward' | 'reverse';
  pullMode?: PullMode;
  pullPressed?: boolean;
  sensorType?: SensorType;
  lightPercent?: number;
  tempCelsius?: number;
  diagScenario?: DiagnosticScenario;
  meterMode?: MultimeterMode;
  redProbe?: CircuitNodeId;
  blackProbe?: CircuitNodeId;
  pcbViewMode?: PcbViewMode;
  pcbRevision?: PcbRevision;
  pcbLayers?: GerberLayer[];
  solderJoint?: SolderJointQuality;
}

export interface GuidedPractice {
  stageNumber: number;
  id: string;
  fileName: string;
  repoPath: string;
  title: string;
  level: MakerLevel;
  grades: string;
  duration: string;
  modality: string;
  positionInPath: string;
  prepPractice: string;
  nextPractice: string;
  learningOutcome: string;
  prerequisites: string;
  pnftLink: string;
  mission: string;
  missionQuestions: string[];
  inspiration: string;
  topics: { name: string; docPath: string }[];
  materials: { name: string; qty: string; scope: string; notes: string }[];
  substitutes: string;
  safety: string;
  teacherPrep: string;
  predictions: { prompt: string; expectedReason: string }[];
  simulatorPreset: SimulatorPreset;
  simulationVariables: string[];
  simulationObservations: string[];
  simulationLimits: string;
  steps: { title: string; instruction: string; observe: string }[];
  diagnostics: { check: string; expected: string; ifNot: string }[];
  commonErrors: { symptom: string; cause: string; verify: string; fix: string }[];
  adaptations: {
    basic: string;
    advanced: string;
    inclusive: string;
    unplugged: string;
  };
  reflectionQuestions: string[];
  evidences: { name: string; description: string; instrument: string }[];
  evaluationCriteria: string;
}

export const GUIDED_PRACTICES: GuidedPractice[] = [
  // =========================================================================
  // 1–3 · EXPLORADORES MAKER (PREESCOLAR)
  // =========================================================================
  {
    stageNumber: 1,
    id: 'luz-escenario',
    fileName: '01. La luz del escenario.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/01. Preescolar/01. La luz del escenario.md',
    title: 'La luz del escenario',
    level: 'Exploradores Maker',
    grades: 'Preescolar',
    duration: '1 sesión de 30 minutos',
    modality: 'Demostración guiada y exploración oral con soporte físico seguro',
    positionInPath: 'Paso 1 de Exploradores Maker',
    prepPractice: 'Ninguna',
    nextPractice: 'El camino de la luciérnaga (02. El camino de la luciérnaga.md)',
    learningOutcome:
      'Reconocer que una luz funciona cuando recibe energía controlada y distinguir cuándo el circuito está encendido o apagado mediante un interruptor.',
    prerequisites: 'Ninguno; juego de observación de objetos cotidianos con luz.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Ayudar a iluminar el pequeño teatro de títeres del aula decidiendo cuándo se enciende y cuándo se apaga el reflector del escenario.',
    missionQuestions: [
      '¿De dónde viene la energía que hace brillar la luz?',
      '¿Qué pasa con la luz cuando abrimos o cerramos el interruptor?',
    ],
    inspiration:
      'Apagar y encender brevemente la luz del salón o una linterna sellada para notar que la energía responde a un control.',
    topics: [
      {
        name: 'Voltaje, corriente y resistencia',
        docPath: '../../01. Fundamentos de Electrónica/01. Voltaje, Corriente y Resistencia.md',
      },
      {
        name: 'Pulsador y switch',
        docPath: '../../02. Circuitos Simples/02. Pulsador y Switch.md',
      },
    ],
    materials: [
      { name: 'Kit sellado o maqueta docente de luz con switch', qty: '1', scope: 'Por docente', notes: 'Sin piezas pequeñas sueltas' },
      { name: 'Caja de cartón decorada como escenario', qty: '1', scope: 'Por grupo', notes: 'Soporte creativo grupal' },
    ],
    substitutes: 'Linterna infantil sellada o proyección directa del simulador en pizarra interactiva.',
    safety:
      'En Preescolar las pilas, portapilas y cables quedan sellados y manipulados por el docente. Nunca entregar pilas de botón sueltas.',
    teacherPrep:
      'Probar previamente la maqueta o proyectar el Módulo 03 en Modo Presentación.',
    predictions: [
      {
        prompt: 'Si movemos el interruptor hacia «encendido», ¿qué cambiará en el escenario?',
        expectedReason: 'El camino se cierra y la luz brilla de inmediato.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pull-resistors',
      label: 'Probar encendido y apagado en el simulador',
      pullMode: 'switch',
      pullPressed: false,
    },
    simulationVariables: ['Posición del switch (abierto / cerrado)'],
    simulationObservations: ['Color e iluminación del LED al cerrar el interruptor', 'Flujo de energía detenido cuando está abierto'],
    simulationLimits: 'El simulador se proyecta como apoyo visual para el grupo bajo guía docente.',
    steps: [
      {
        title: 'Paso 1: Observar el escenario apagado',
        instruction: 'Proyecta el Módulo 03 en modo Switch fijo abierto y pregunta al grupo por qué la luz está apagada.',
        observe: 'El brazo del interruptor está levantado y el camino está abierto.',
      },
      {
        title: 'Paso 2: Encender el reflector',
        instruction: 'Presiona «Encender switch» frente al grupo para cerrar el circuito.',
        observe: 'La luz del escenario se enciende y permanece fija hasta volver a apagarlo.',
      },
    ],
    diagnostics: [
      {
        check: 'El grupo asocia el movimiento del interruptor con luz encendida o apagada',
        expected: 'Respuesta verbal o gestual correcta antes de accionar el control',
        ifNot: 'Repetir la comparación con el apagador del aula.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El estudiantado cree que la luz se apaga porque «se gastó la pila» al abrir el switch',
        cause: 'Confusión entre falta de energía y camino interrumpido',
        verify: 'Volver a cerrar el switch sin cambiar la batería',
        fix: 'Explicar que la energía sigue ahí, solo espera a que cerremos el puente.',
      },
    ],
    adaptations: {
      basic: 'Responder oralmente con tarjetas de sol (encendido) y luna (apagado).',
      advanced: 'Predecir cuántas veces seguidas se puede encender y apagar sin desconectar la fuente.',
      inclusive: 'Acompañar la señal luminosa con gesto corporal de abrir y cerrar las manos.',
      unplugged: 'Juego corporal de «puente abierto / puente cerrado» con aros en el suelo.',
    },
    reflectionQuestions: [
      '¿Qué pasó cuando cerramos el interruptor?',
      '¿Por qué es útil poder apagar la luz cuando termina la función?',
    ],
    evidences: [
      { name: 'Observación en plenaria', description: 'Expresión oral de encendido y apagado', instrument: 'Registro anecdótico docente' },
    ],
    evaluationCriteria: 'Identifica que el interruptor controla el paso de la energía para encender o apagar la luz.',
  },
  {
    stageNumber: 2,
    id: 'camino-luciernaga',
    fileName: '02. El camino de la luciérnaga.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/01. Preescolar/02. El camino de la luciérnaga.md',
    title: 'El camino de la luciérnaga',
    level: 'Exploradores Maker',
    grades: 'Preescolar',
    duration: '1 sesión de 30 minutos',
    modality: 'Demostración guiada y juego narrativo',
    positionInPath: 'Paso 2 de Exploradores Maker',
    prepPractice: 'La luz del escenario (01. La luz del escenario.md)',
    nextPractice: 'El museo de las luces (03. El museo de las luces.md)',
    learningOutcome:
      'Distinguir entre un camino eléctrico completo y un camino interrumpido para que la energía pueda recorrerlo.',
    prerequisites: 'Noción básica de encendido y apagado.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Descubrir por qué la luciérnaga luminosa del cuento perdió su brillo y ayudarla a reparar el puente roto en su camino.',
    missionQuestions: [
      '¿Qué pasa cuando falta un pedacito del camino?',
      '¿Cómo vuelve a encender la luz cuando unimos otra vez la ruta?',
    ],
    inspiration:
      'Cuento corto sobre una luciérnaga que necesita un camino sin huecos para regresar a casa.',
    topics: [
      {
        name: 'Continuidad y Diagnóstico',
        docPath: '../../03. Protoboard y Medición/04. Continuidad y Diagnostico.md',
      },
    ],
    materials: [
      { name: 'Maqueta docente con puente removible seguro', qty: '1', scope: 'Por docente', notes: 'Conexiones protegidas' },
      { name: 'Cinta o tarjetas de camino para el suelo', qty: '1 juego', scope: 'Por grupo', notes: 'Actividad motora' },
    ],
    substitutes: 'Uso directo del escenario «Cable roto» vs «Circuito sano» en el Módulo 06 del simulador.',
    safety: 'Supervisión docente constante; sin componentes sueltos manipulados sin protección.',
    teacherPrep: 'Preparar el Módulo 06 en escenario «Cable roto» para mostrar el hueco en pantalla.',
    predictions: [
      {
        prompt: 'Si el camino tiene una ruptura en medio, ¿llegará la energía hasta la luz?',
        expectedReason: 'No, porque el camino está interrumpido.',
      },
    ],
    simulatorPreset: {
      moduleId: 'multimeter',
      label: 'Ver camino interrumpido vs completo en simulador',
      diagScenario: 'broken-wire',
      meterMode: 'continuity',
      redProbe: 'N2',
      blackProbe: 'GND',
    },
    simulationVariables: ['Estado del camino (Circuito sano vs. Cable roto)'],
    simulationObservations: ['El hueco visible en el cable y el LED apagado', 'El LED encendido al cambiar a Circuito sano'],
    simulationLimits: 'El multímetro se presenta solo como herramienta visual del docente para confirmar si el puente está completo.',
    steps: [
      {
        title: 'Paso 1: Ver el camino roto',
        instruction: 'Muestra el escenario «Cable roto» en el Módulo 06 y señala la apertura roja en el retorno.',
        observe: 'La luz permanece apagada porque el camino está cortado.',
      },
      {
        title: 'Paso 2: Reparar el camino',
        instruction: 'Cambia al escenario «Circuito sano» para cerrar de nuevo la ruta completa.',
        observe: 'El camino vuelve a estar continuo y el LED se ilumina.',
      },
    ],
    diagnostics: [
      {
        check: 'Señala dónde se interrumpió la ruta',
        expected: 'El niño o niña indica el hueco en el dibujo o maqueta',
        ifNot: 'Recorrer el circuito con el dedo desde la batería hasta detenerse en el corte.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Pensar que basta tocar un solo lado de la pila para encender la luz',
        cause: 'Desconocimiento del circuito como lazo cerrado de ida y vuelta',
        verify: 'Mostrar el camino de regreso hacia GND',
        fix: 'Reforzar la metáfora del circuito como pista circular completa.',
      },
    ],
    adaptations: {
      basic: 'Completar un rompecabezas de 3 piezas que forma un círculo luminoso.',
      advanced: 'Encontrar en qué tramo de dos opciones está el corte.',
      inclusive: 'Usar cinta texturizada en relieve para seguir el camino con las manos.',
      unplugged: 'Caminar sobre una línea de cinta en el piso donde falta un puente de cartón.',
    },
    reflectionQuestions: [
      '¿Qué necesitaba la luciérnaga para volver a brillar?',
      '¿Qué pasó cuando quitamos una pieza del camino?',
    ],
    evidences: [
      { name: 'Camino completado', description: 'Ubicación correcta de la pieza faltante', instrument: 'Observación directa' },
    ],
    evaluationCriteria: 'Reconoce visualmente cuándo un recorrido está completo y cuándo está interrumpido.',
  },
  {
    stageNumber: 3,
    id: 'museo-luces',
    fileName: '03. El museo de las luces.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/01. Preescolar/03. El museo de las luces.md',
    title: 'El museo de las luces',
    level: 'Exploradores Maker',
    grades: 'Preescolar',
    duration: '1 sesión de 35 minutos',
    modality: 'Demostración guiada y creación plástica',
    positionInPath: 'Cierre de Exploradores Maker',
    prepPractice: 'El camino de la luciérnaga (02. El camino de la luciérnaga.md)',
    nextPractice: 'Mi tarjeta luminosa (Inventores Maker)',
    learningOutcome:
      'Elegir el color y ubicación de una luz para comunicar una idea o emoción dentro de una creación grupal controlada.',
    prerequisites: 'Noción de encendido/apagado y camino completo.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Montar un pequeño «museo de obras luminosas» donde cada estación decide qué color de luz destaca mejor su dibujo (semáforo, estrella, volcán o mar).',
    missionQuestions: [
      '¿Qué color de luz comunica mejor lo que queremos mostrar en nuestra obra?',
      '¿Dónde colocamos la luz para que cuente una historia?',
    ],
    inspiration:
      'Explorar semáforos y luces de colores cotidianas (verde para avanzar, rojo para detenerse, azul para el agua).',
    topics: [
      {
        name: 'LED y resistencia',
        docPath: '../../02. Circuitos Simples/01. Led y Resistencia.md',
      },
    ],
    materials: [
      { name: 'Dibujos o maquetas en cartulina por subgrupo', qty: '1 por equipo', scope: 'Por grupo', notes: 'Arte del museo' },
      { name: 'Módulos luminosos seguros prearmados por el docente', qty: '3 a 4 colores', scope: 'Por grupo', notes: 'Manipulación guiada' },
    ],
    substitutes: 'Selector de colores del Módulo 02 proyectado mientras cada equipo ubica su dibujo.',
    safety: 'Los módulos LED ya incluyen resistencia limitadora instalada y revisada por el docente.',
    teacherPrep: 'Tener listos LEDs de distintos colores (rojo, verde, amarillo, azul) ya protegidos.',
    predictions: [
      {
        prompt: 'Si cambiamos el color del LED en el simulador, ¿cambia la luz que vemos?',
        expectedReason: 'Sí, cada LED emite un color distinto para comunicar mensajes diferentes.',
      },
    ],
    simulatorPreset: {
      moduleId: 'led-resistor',
      label: 'Probar colores de LED en el simulador',
      ledVoltage: 5,
      ledResistance: 330,
      ledColor: 'green',
      ledPolarity: 'forward',
    },
    simulationVariables: ['Color del LED (Rojo, Amarillo, Verde, Azul, Blanco)'],
    simulationObservations: ['Cambio de color y brillo del LED', 'Circuito siempre protegido con resistencia'],
    simulationLimits: 'Los controles numéricos de voltaje y ohmios los ajusta únicamente el docente.',
    steps: [
      {
        title: 'Paso 1: Elegir el color comunicativo',
        instruction: 'En el Módulo 02 cambia entre los 5 colores de LED y pregunta al grupo qué representa cada color.',
        observe: 'Cada color evoca señales o elementos distintos (alerta, naturaleza, calma).',
      },
      {
        title: 'Paso 2: Ubicar la luz en la obra del museo',
        instruction: 'Cada subgrupo señala en su dibujo el punto exacto donde brillará su luz para presentarlo al resto de la clase.',
        observe: 'Integración de intención artística con control luminoso.',
      },
    ],
    diagnostics: [
      {
        check: 'El grupo explica por qué eligió ese color y ubicación',
        expected: 'Relación clara entre color, lugar e historia del dibujo',
        ifNot: 'Hacer preguntas guía («¿por qué pusiste luz verde en el árbol?»).',
      },
    ],
    commonErrors: [
      {
        symptom: 'Colocar el LED lejos del punto importante del dibujo',
        cause: 'Falta de planificación previa del punto focal',
        verify: 'Señalar con un adhesivo dónde irá el foco antes de iluminar',
        fix: 'Ajustar la posición antes del montaje final.',
      },
    ],
    adaptations: {
      basic: 'Elegir entre 2 colores (rojo o verde) para una señal sencilla.',
      advanced: 'Combinar 2 dibujos que dialoguen entre sí con colores distintos.',
      inclusive: 'Describir en voz alta el color y la ubicación para todo el grupo.',
      unplugged: 'Usar papel celofán de colores sobre una linterna para probar efectos visuales.',
    },
    reflectionQuestions: [
      '¿Por qué elegiste ese color para tu parte del museo?',
      '¿Cómo encendimos y cuidamos la luz durante la exposición?',
    ],
    evidences: [
      { name: 'Obra del museo iluminada', description: 'Presentación oral del equipo sobre su creación', instrument: 'Rúbrica de observación' },
    ],
    evaluationCriteria: 'Comunica la intención de color y ubicación de su luz y respeta las reglas de cuidado del aula.',
  },

  // =========================================================================
  // 4–6 · INVENTORES MAKER (1.º A 3.º)
  // =========================================================================
  {
    stageNumber: 4,
    id: 'tarjeta-luminosa',
    fileName: '01. Mi tarjeta luminosa.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/01. Nivel 1 - Inventores Maker/01. Mi tarjeta luminosa.md',
    title: 'Mi tarjeta luminosa',
    level: 'Inventores Maker',
    grades: '1.º a 3.º',
    duration: '2 sesiones de 45 minutos',
    modality: 'Mixta: simulación guiada y construcción física',
    positionInPath: 'Paso 1 de Inventores Maker',
    prepPractice: 'El museo de las luces (Exploradores Maker)',
    nextPractice: 'El botón secreto (02. El botón secreto.md)',
    learningOutcome:
      'Construir con apoyo un circuito protegido con LED y resistencia, identificando su polaridad y explicando el recorrido completo de la energía.',
    prerequisites: 'Nociones básicas de encendido, apagado y camino cerrado.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Diseñar una tarjeta ilustrada de regalo o agradecimiento que encienda una luz en un punto elegido del dibujo sin dañar el LED.',
    missionQuestions: [
      '¿Qué parte de nuestra tarjeta queremos iluminar y para quién es?',
      '¿Cómo protegemos el LED para que no reciba demasiada corriente?',
      '¿Qué pasa si conectamos las patitas del LED al revés?',
    ],
    inspiration:
      'Conversación breve (10 min) observando tarjetas con luz o señales luminosas cotidianas y trazando con el dedo el camino cerrado de la energía.',
    topics: [
      {
        name: 'Voltaje, corriente y resistencia',
        docPath: '../../../01. Fundamentos de Electrónica/01. Voltaje, Corriente y Resistencia.md',
      },
      {
        name: 'LED y resistencia',
        docPath: '../../../02. Circuitos Simples/01. Led y Resistencia.md',
      },
    ],
    materials: [
      { name: 'LED 5 mm (rojo, verde o amarillo)', qty: '1', scope: 'Por estudiante', notes: 'Pata larga = ánodo (+), pata corta = cátodo (−)' },
      { name: 'Resistencia 330 Ω', qty: '1', scope: 'Por estudiante', notes: 'Protege el LED de sobrecargas' },
      { name: 'Portapilas AA (2 pilas, 3 V) o fuente 5 V con cables', qty: '1', scope: 'Por estación', notes: 'Verificado por el docente antes de entregar' },
      { name: 'Cinta conductora de cobre y cartulina', qty: '1 juego', scope: 'Por estudiante', notes: 'Soporte creativo de la tarjeta' },
    ],
    substitutes: 'Si no hay cinta de cobre, se pueden usar cables jumper o tiras de papel aluminio fijadas con cinta adhesiva.',
    safety:
      'No conectar el LED directamente a pilas de 9 V sin resistencia limitadora. No usar pilas de botón sueltas sin portapilas seguro.',
    teacherPrep:
      'Verificar previamente las pilas y tener LEDs de repuesto; en 1.º a 3.º la revisión antes de energizar la realiza el docente.',
    predictions: [
      {
        prompt: 'Si invertimos las dos patitas del LED, ¿qué sucederá al cerrar el circuito?',
        expectedReason: 'No encenderá porque el LED es un diodo y solo deja pasar la corriente en una dirección.',
      },
      {
        prompt: 'Si quitamos o bajamos demasiado la resistencia con 9 V, ¿qué ocurre con la corriente?',
        expectedReason: 'Sube por encima de 35 mA y quema el LED.',
      },
    ],
    simulatorPreset: {
      moduleId: 'led-resistor',
      label: 'Abrir circuito LED y Resistencia (5 V · 330 Ω)',
      ledVoltage: 5,
      ledResistance: 330,
      ledColor: 'red',
      ledPolarity: 'forward',
    },
    simulationVariables: [
      'Voltaje de batería (1.5 V a 12 V)',
      'Resistencia limitadora (47 Ω a 2200 Ω)',
      'Polaridad del LED (directa o invertida)',
      'Color del LED (voltaje directo Vf)',
    ],
    simulationObservations: [
      'Valor de corriente en mA y zona de seguridad (ideal ≤ 20 mA)',
      'Cambio en el código de 4 bandas de colores de la resistencia',
      'Comportamiento al invertir el ánodo y el cátodo',
    ],
    simulationLimits:
      'El simulador muestra una falla instantánea al superar 35 mA; en un montaje físico real el daño puede ser inmediato o degradar el LED progresivamente.',
    steps: [
      {
        title: 'Paso 1: Probar el circuito seguro en el simulador',
        instruction:
          'Abre el Módulo 02 (LED y Resistencia) con 5.0 V y 330 Ω. Observa el flujo entrando por el ánodo (+) y saliendo por el cátodo (−).',
        observe: 'La corriente marca ~9.1 mA y el estado aparece en operación segura.',
      },
      {
        title: 'Paso 2: Comprobar la polaridad inversa',
        instruction: 'Haz clic en «Invertir polaridad del LED» y observa qué sucede con la corriente.',
        observe: 'La corriente baja a 0.0 mA y el LED permanece apagado.',
      },
      {
        title: 'Paso 3: Trazar y armar la tarjeta física',
        instruction:
          'Dibuja en la cartulina dónde irá el LED, marca con rojo el lado positivo (+) y conecta la resistencia en serie antes de cerrar con el portapilas.',
        observe: 'El camino forma un lazo continuo sin que las pistas positiva y negativa se toquen.',
      },
    ],
    diagnostics: [
      {
        check: 'El LED enciende al cerrar la tarjeta',
        expected: 'Luz continua sin parpadeos ni calentamiento',
        ifNot: 'Revisar polaridad del LED y firmeza del contacto en cinta o cables.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El LED no enciende aunque la pila está cargada',
        cause: 'Polaridad invertida o pista interrumpida en un doblez',
        verify: 'Probar girando el LED o verificando continuidad con el docente',
        fix: 'Colocar la pata larga hacia el lado positivo (+) y presionar los dobleces.',
      },
    ],
    adaptations: {
      basic: 'Usar circuito ya trazado con guías de color rojo (+) y negro (−).',
      advanced: 'Probar un LED azul (Vf = 3.2 V) y comparar por qué requiere más voltaje mínimo que un LED rojo.',
      inclusive: 'Usar guías táctiles o etiquetas grandes de «+ Larga» y «− Corta» sin depender solo del color.',
      unplugged: 'Dibujar el circuito completo con flechas de entrada y salida usando fichas de colores.',
    },
    reflectionQuestions: [
      '¿Por qué decimos que el LED funciona como una puerta de una sola vía?',
      '¿Qué papel cumple la resistencia de 330 Ω dentro de nuestra tarjeta?',
    ],
    evidences: [
      { name: 'Tarjeta luminosa funcional', description: 'Tarjeta terminada con circuito protegido', instrument: 'Lista de cotejo de circuitos' },
      { name: 'Esquema con polaridad', description: 'Dibujo señalando ánodo (+), cátodo (−) y resistencia', instrument: 'Observación y explicación oral' },
    ],
    evaluationCriteria:
      'Identifica las dos terminales del LED, incluye una resistencia de protección y explica por qué el circuito debe estar cerrado.',
  },
  {
    stageNumber: 5,
    id: 'boton-secreto',
    fileName: '02. El botón secreto.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/01. Nivel 1 - Inventores Maker/02. El botón secreto.md',
    title: 'El botón secreto',
    level: 'Inventores Maker',
    grades: '1.º a 3.º',
    duration: '1 sesión de 60 minutos',
    modality: 'Mixta: simulación guiada y construcción física',
    positionInPath: 'Paso 2 de Inventores Maker',
    prepPractice: 'Mi tarjeta luminosa (01. Mi tarjeta luminosa.md)',
    nextPractice: 'El puente de los materiales (03. El puente de los materiales.md)',
    learningOutcome:
      'Comparar el funcionamiento de un pulsador momentáneo frente a un switch permanente y elegir el adecuado según el propósito del proyecto.',
    prerequisites: 'Construcción de circuito básico LED + resistencia.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Crear una señal secreta o timbre luminoso que funcione solo cuando alguien presiona un botón escondido, y compararlo con una lámpara que queda encendida.',
    missionQuestions: [
      '¿Cuándo nos conviene que una luz se apague al soltar el botón?',
      '¿En qué aparatos de la casa usamos interruptores fijos en lugar de pulsadores?',
    ],
    inspiration:
      'Comparar el timbre de una puerta (pulsador) con el apagador de la luz del aula (switch) durante 10 minutos.',
    topics: [
      {
        name: 'Pulsador y switch',
        docPath: '../../../02. Circuitos Simples/02. Pulsador y Switch.md',
      },
    ],
    materials: [
      { name: 'Pulsador momentáneo', qty: '1', scope: 'Por estación', notes: 'Conecta solo mientras se presiona' },
      { name: 'Interruptor deslizante (switch)', qty: '1', scope: 'Por estación', notes: 'Mantiene su estado' },
      { name: 'LED 5 mm + resistencia 330 Ω', qty: '1 juego', scope: 'Por estación', notes: 'Carga luminosa' },
      { name: 'Portapilas 3 V o fuente 5 V', qty: '1', scope: 'Por estación', notes: 'Alimentación segura' },
    ],
    substitutes: 'Se puede construir un pulsador casero con cartulina doblada y dos tiras de cinta de cobre que se tocan al presionar.',
    safety:
      'Revisar con el docente que el pulsador esté conectado en serie con la resistencia y no en cortocircuito directo entre positivo y negativo.',
    teacherPrep: 'Identificar las patas normalmente abiertas del pulsador de 4 pines antes de repartirlos.',
    predictions: [
      {
        prompt: 'Si sueltas un pulsador después de encender el LED, ¿qué pasará con el circuito?',
        expectedReason: 'El circuito vuelve a abrirse y el LED se apaga de inmediato.',
      },
      {
        prompt: 'Si cambias la posición de un switch y quitas la mano, ¿qué ocurre?',
        expectedReason: 'Permanece en el estado elegido (cerrado o abierto) hasta volver a moverlo.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pull-resistors',
      label: 'Comparar Switch fijo y Pulsador en el simulador',
      pullMode: 'switch',
      pullPressed: false,
    },
    simulationVariables: ['Tipo de control (Switch fijo vs. Pulsador)', 'Estado del contacto (abierto / presionado)'],
    simulationObservations: ['Movimiento del brazo conductor al abrir o cerrar el circuito', 'Estado del LED al soltar el botón'],
    simulationLimits: 'En el simulador el contacto es ideal y sin rebotes mecánicos.',
    steps: [
      {
        title: 'Paso 1: Probar el modo Switch fijo',
        instruction:
          'En el Módulo 03 selecciona «Switch fijo» y haz clic en «Encender switch». Observa que la luz queda encendida sin mantener el dedo.',
        observe: 'El circuito queda cerrado de forma estable.',
      },
      {
        title: 'Paso 2: Cambiar a pulsador momentáneo',
        instruction: 'Cambia a «Pulsador» y mantén presionado el botón «Mantener presionado», luego suéltalo.',
        observe: 'El LED solo enciende mientras mantienes la presión.',
      },
      {
        title: 'Paso 3: Montar el botón secreto físico',
        instruction: 'Inserta el pulsador en serie antes de la resistencia y esconde el mecanismo bajo una solapa de cartulina.',
        observe: 'Al presionar la marca secreta, se cierra el camino y enciende la señal.',
      },
    ],
    diagnostics: [
      {
        check: 'El LED responde exclusivamente al accionar el pulsador',
        expected: 'Apagado en reposo, encendido al presionar',
        ifNot: 'Girar el pulsador 90° si usa patas conectadas internamente de dos en dos.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El LED queda encendido todo el tiempo aunque no se presione el botón',
        cause: 'Se conectaron dos patas del pulsador que siempre están unidas internamente',
        verify: 'Probar continuidad entre las patas elegidas sin presionar',
        fix: 'Usar patas en esquinas opuestas del pulsador.',
      },
    ],
    adaptations: {
      basic: 'Completar una tabla visual marcando con ✓ si mantiene la luz al soltar.',
      advanced: 'Combinar un switch general de encendido y un pulsador secreto en serie.',
      inclusive: 'Usar botones grandes de fácil presión o tarjeta táctil de cartulina.',
      unplugged: 'Juego de «puerta con resorte» vs. «puerta con aldaba» para representar ambos controles.',
    },
    reflectionQuestions: [
      '¿Qué diferencia práctica observaste entre el pulsador y el switch?',
      '¿Qué componente elegirías para una linterna y cuál para un timbre?',
    ],
    evidences: [
      { name: 'Tabla comparativa', description: 'Registro de comportamiento con switch y pulsador', instrument: 'Lista de cotejo' },
    ],
    evaluationCriteria: 'Distingue entre contacto momentáneo y permanente y justifica su elección para un uso real.',
  },
  {
    stageNumber: 6,
    id: 'puente-materiales',
    fileName: '03. El puente de los materiales.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/01. Nivel 1 - Inventores Maker/03. El puente de los materiales.md',
    title: 'El puente de los materiales',
    level: 'Inventores Maker',
    grades: '1.º a 3.º',
    duration: '1 sesión de 50 minutos',
    modality: 'Mixta: predicción, simulador y laboratorio de objetos',
    positionInPath: 'Cierre de Inventores Maker',
    prepPractice: 'El botón secreto (02. El botón secreto.md)',
    nextPractice: 'Del plano a la maqueta luminosa (Creadores Maker)',
    learningOutcome:
      'Clasificar materiales cotidianos como conductores o aislantes mediante predicción, prueba segura en circuito abierto y explicación de resultados.',
    prerequisites: 'Construcción de circuito básico LED + resistencia.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Construir una estación de «puente probador» donde cada objeto cotidiano se pone a prueba para decidir si deja pasar la electricidad o la bloquea.',
    missionQuestions: [
      '¿Todos los materiales duros conducen electricidad o depende de qué están hechos?',
      '¿Por qué los cables de casa vienen forrados de plástico por fuera y llevan cobre por dentro?',
    ],
    inspiration:
      'Mostrar un cable pelado en la punta para notar las dos partes: metal adentro (conductor) y plástico afuera (aislante).',
    topics: [
      {
        name: 'Voltaje, corriente y resistencia',
        docPath: '../../../01. Fundamentos de Electrónica/01. Voltaje, Corriente y Resistencia.md',
      },
      {
        name: 'Lectura de Componentes',
        docPath: '../../../01. Fundamentos de Electrónica/05. Lectura de Componentes.md',
      },
    ],
    materials: [
      { name: 'Cables con pinzas cocodrilo o terminales abiertos', qty: '2', scope: 'Por estación', notes: 'Puente probador' },
      { name: 'LED 5 mm + resistencia 220 Ω + portapilas 3 V', qty: '1 juego', scope: 'Por estación', notes: 'Indicador luminoso' },
      { name: 'Muestras: papel aluminio, madera, plástico, borrador, mina de lápiz', qty: '1 kit', scope: 'Por estación', notes: 'Objetos secos y limpios' },
    ],
    substitutes: 'Uso del módulo «Puente de materiales» del simulador cuando falte alguno de los especímenes.',
    safety:
      'Probar únicamente con pilas AA de bajo voltaje (3 V o 5 V). Nunca probar objetos con el tomacorriente de pared ni materiales mojados.',
    teacherPrep:
      'Asegurarse de que la resistencia limitadora permanezca siempre en serie con el LED para que, al probar metales de 0 Ω, el LED no se queme.',
    predictions: [
      {
        prompt: 'Si colocamos una paleta de madera seca entre las pinzas, ¿encenderá el LED?',
        expectedReason: 'No, porque la madera seca es un material aislante y bloquea la corriente.',
      },
      {
        prompt: 'Si probamos una mina de grafito frente a cobre, ¿qué diferencia habrá en la corriente?',
        expectedReason: 'Ambos conducen, pero el grafito opone mayor resistencia que el cobre y el LED brilla menos.',
      },
    ],
    simulatorPreset: {
      moduleId: 'ohms-law',
      label: 'Abrir Puente de materiales en el simulador',
      ohmVoltage: 5,
      ohmResistance: 250,
      ohmAuxView: 'materials',
    },
    simulationVariables: ['Material colocado en el puente (Cobre, Aluminio, Grafito, Madera, Plástico, Borrador)', 'Voltaje de la fuente'],
    simulationObservations: ['Encendido, brillo y corriente en mA según el material', 'Clasificación conductor / conductor moderado / aislante'],
    simulationLimits:
      'El simulador representa muestras secas estándar; en la realidad la humedad o el grosor cambian la resistencia de materiales como el grafito o la madera.',
    steps: [
      {
        title: 'Paso 1: Predecir y probar metales en el simulador',
        instruction:
          'Abre el Módulo 01 con la vista «Puente de materiales». Antes de hacer clic en Cobre y Papel aluminio, pide al grupo predecir el resultado.',
        observe: 'Con cobre y aluminio el circuito cierra con ~13.6 mA y el LED brilla fuerte.',
      },
      {
        title: 'Paso 2: Comparar grafito y aislantes',
        instruction: 'Prueba la Mina de lápiz (grafito) y luego Madera, Plástico y Borrador.',
        observe: 'El grafito conduce de forma moderada (~4.7 mA), mientras los tres aislantes mantienen 0.0 mA.',
      },
      {
        title: 'Paso 3: Clasificar objetos reales en el aula',
        instruction: 'Coloca cada muestra real entre las pinzas del puente probador y registra su categoría en la tabla.',
        observe: 'Coincidencia entre predicción, simulación y prueba física.',
      },
    ],
    diagnostics: [
      {
        check: 'El puente probador enciende el LED al juntar directamente las dos pinzas',
        expected: 'LED encendido al tocar pinza con pinza',
        ifNot: 'Revisar batería, resistencia y polaridad del LED antes de probar objetos.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El LED no enciende con grafito muy largo o pintura sobre metal',
        cause: 'Capa aislante (pintura o barniz) o trazo demasiado fino',
        verify: 'Probar en un punto metálico sin pintura o acortar la distancia sobre el grafito',
        fix: 'Limpiar o elegir la zona sin recubrimiento.',
      },
    ],
    adaptations: {
      basic: 'Clasificar los 6 materiales en dos cajas físicas: «Deja pasar luz» y «Detiene la luz».',
      advanced: 'Dibujar una línea gruesa de lápiz 6B en papel y comprobar cómo cambia el brillo al acercar las pinzas.',
      inclusive: 'Tabla de registro con íconos claros de encendido/apagado además de valores en mA.',
      unplugged: 'Clasificar tarjetas de materiales cotidianos explicando para qué sirve su recubrimiento.',
    },
    reflectionQuestions: [
      '¿Qué tenían en común los objetos que sí encendieron el LED?',
      '¿Por qué los electricistas usan guantes de goma y herramientas con mango de plástico?',
    ],
    evidences: [
      { name: 'Tabla de predicción y prueba', description: 'Registro de 6 materiales probados', instrument: 'Lista de cotejo' },
    ],
    evaluationCriteria: 'Diferencia conductores y aislantes usando evidencia experimental y explica la función protectora de los aislantes.',
  },

  // =========================================================================
  // 7–9 · CREADORES MAKER (4.º A 6.º)
  // =========================================================================
  {
    stageNumber: 7,
    id: 'maqueta-protoboard',
    fileName: '01. Del plano a la maqueta luminosa.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/02. Nivel 2 - Creadores Maker/01. Del plano a la maqueta luminosa.md',
    title: 'Del plano a la maqueta luminosa',
    level: 'Creadores Maker',
    grades: '4.º a 6.º',
    duration: '2 sesiones de 50 minutos',
    modality: 'Mixta: simulación en protoboard y montaje físico',
    positionInPath: 'Paso 1 de Creadores Maker',
    prepPractice: 'El puente de los materiales (03. El puente de los materiales.md)',
    nextPractice: 'La lámpara de las dos versiones (02. La lámpara de las dos versiones.md)',
    learningOutcome:
      'Comprender las conexiones internas de un protoboard (rieles horizontales y columnas de 5 orificios) y traducir un circuito simple sin provocar cortocircuitos.',
    prerequisites: 'Circuito LED + resistencia.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Pasar de cables enredados a un montaje limpio en protoboard para iluminar una maqueta escolar sin soldadura.',
    missionQuestions: [
      '¿Cómo sabemos qué orificios del protoboard están unidos por debajo del plástico?',
      '¿Qué pasa si colocamos las dos patas de un LED en la misma columna de 5 orificios?',
    ],
    inspiration: 'Activar la vista Rayos X del Módulo 05 para descubrir las láminas metálicas ocultas del protoboard.',
    topics: [
      { name: 'Uso del Protoboard', docPath: '../../../03. Protoboard y Medición/01. Uso del Protoboard.md' },
      { name: 'Cables Jumper', docPath: '../../../03. Protoboard y Medición/03. Cables Jumper.md' },
    ],
    materials: [
      { name: 'Protoboard 400 puntos', qty: '1', scope: 'Por estación', notes: 'Con rieles + y −' },
      { name: 'Cables jumper macho-macho', qty: '6', scope: 'Por estación', notes: 'Rojo para +, negro para −' },
      { name: 'LED 5 mm + resistencia 330 Ω', qty: '2 juegos', scope: 'Por estación', notes: 'Para dos ramas en paralelo' },
    ],
    substitutes: 'Protoboard de 830 puntos (tener presente si sus rieles de alimentación se dividen a la mitad).',
    safety: 'Revisar antes de energizar que ningún cable conecte directamente el riel + con el riel −.',
    teacherPrep: 'Mostrar la zanja central y aclarar que A–E no se comunica con F–J.',
    predictions: [
      {
        prompt: 'Si pongo un cable en A8 y una pata del LED en E8, ¿quedan conectados?',
        expectedReason: 'Sí, porque están en la misma columna 8 de la mitad superior.',
      },
      {
        prompt: 'Si pongo una pata en E8 y otra en F8 cruzando la zanja central, ¿quedan conectadas?',
        expectedReason: 'No, la zanja central aísla las columnas superiores de las inferiores.',
      },
    ],
    simulatorPreset: {
      moduleId: 'protoboard',
      label: 'Explorar pistas internas en el simulador de Protoboard',
    },
    simulationVariables: [
      'Vista de pistas internas (Rayos X activado/desactivado)',
      'Orificio seleccionado en rieles o columnas',
      'Montaje correcto vs. Error común (corto en misma columna)',
    ],
    simulationObservations: ['Sentido horizontal de los rieles + y −', 'Sentido vertical de grupos de 5 orificios (A–E y F–J)'],
    simulationLimits:
      'El simulador representa un protoboard estándar de rieles continuos; algunos modelos reales de 830 puntos dividen el riel en el centro.',
    steps: [
      {
        title: 'Paso 1: Inspeccionar con Rayos X',
        instruction: 'En el Módulo 05 haz clic en distintos orificios: riel +, E8 y F8. Observa qué grupo completo se ilumina.',
        observe: 'En rieles se ilumina toda la fila horizontal; en la zona central solo 5 puntos verticales.',
      },
      {
        title: 'Paso 2: Identificar el error común de cortocircuito',
        instruction: 'Selecciona «Error común (corto)» y observa por qué colocar ambas patas en B8 y E8 anula el componente.',
        observe: 'La lámina de cobre une ambas patas y la corriente toma el atajo sin pasar por el componente.',
      },
      {
        title: 'Paso 3: Replicar el montaje correcto en físico',
        instruction: 'Usa columnas distintas para cada pata (ej. Col 4 → Col 11 → Col 12 → riel −) antes de conectar la alimentación.',
        observe: 'El montaje queda ordenado, firme y fácil de revisar.',
      },
    ],
    diagnostics: [
      {
        check: 'Cada componente cruza entre columnas distintas o cruza la zanja central',
        expected: 'Ningún componente tiene sus dos patas en la misma tira de 5 orificios',
        ifNot: 'Mover una de las patas a la columna contigua.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El LED no enciende en protoboard aunque funcionaba con cables sueltos',
        cause: 'Las patas quedaron en columnas adyacentes sin puente o ambas en la misma columna',
        verify: 'Seguir visualmente cada columna de 5 puntos desde + hasta −',
        fix: 'Alinear las conexiones en las mismas columnas verticales.',
      },
    ],
    adaptations: {
      basic: 'Usar etiquetas con números de columna guía para insertar cada componente.',
      advanced: 'Conectar dos LEDs en paralelo compartiendo los rieles + y − del protoboard.',
      inclusive: 'Usar el modo Rayos X ampliado en Modo Presentación para señalar la conexión antes de insertar.',
      unplugged: 'Plantilla impresa de protoboard marcando con resaltador los caminos horizontales y verticales.',
    },
    reflectionQuestions: [
      '¿Para qué sirve la zanja del medio del protoboard?',
      '¿Por qué es más fácil corregir un circuito en protoboard que con cables sueltos?',
    ],
    evidences: [
      { name: 'Esquema marcado y foto del protoboard', description: 'Identificación de columnas usadas y explicación oral', instrument: 'Lista de cotejo de circuitos' },
    ],
    evaluationCriteria: 'Explica correctamente qué orificios están conectados entre sí y arma el circuito sin cortocircuitos.',
  },
  {
    stageNumber: 8,
    id: 'lampara-dos-versiones',
    fileName: '02. La lámpara de las dos versiones.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/02. Nivel 2 - Creadores Maker/02. La lámpara de las dos versiones.md',
    title: 'La lámpara de las dos versiones',
    level: 'Creadores Maker',
    grades: '4.º a 6.º',
    duration: '1 a 2 sesiones de 50 minutos',
    modality: 'Mixta: simulación y medición comparativa',
    positionInPath: 'Paso 2 de Creadores Maker',
    prepPractice: 'Del plano a la maqueta luminosa (01. Del plano a la maqueta luminosa.md)',
    nextPractice: 'Detectives de la casa encantada (03. Detectives de la casa encantada.md)',
    learningOutcome:
      'Aplicar la Ley de Ohm para comparar valores seguros de resistencia en un LED y justificar qué configuración elegir según brillo y consumo.',
    prerequisites: 'Uso básico del protoboard y lectura de resistencias.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Prototipar dos versiones de una lámpara de lectura: una de brillo intenso (seguro) y otra de luz tenue para noche, decidiendo qué resistencia usar en cada una.',
    missionQuestions: [
      'Si subimos la resistencia de 220 Ω a 1000 Ω, ¿cambia el voltaje de la pila o la corriente que pasa?',
      '¿Cómo sabemos que la versión intensa sigue siendo segura para el LED?',
    ],
    inspiration:
      'Explorar con la analogía hidráulica del Módulo 01 qué pasa al estrechar la válvula (resistencia) manteniendo la misma altura de tanque (voltaje).',
    topics: [
      { name: 'Ley de Ohm Introducción', docPath: '../../../01. Fundamentos de Electrónica/02. Ley de Ohm Introducción.md' },
      { name: 'LED y resistencia', docPath: '../../../02. Circuitos Simples/01. Led y Resistencia.md' },
    ],
    materials: [
      { name: 'Protoboard 400 puntos', qty: '1', scope: 'Por estación', notes: 'Montaje sin soldar' },
      { name: 'Resistencias de 220 Ω, 330 Ω y 1 kΩ', qty: '2 de cada una', scope: 'Por estación', notes: 'Comparación de brillo' },
      { name: 'LED blanco o rojo 5 mm', qty: '2', scope: 'Por estación', notes: 'Mismo color para comparar justo' },
      { name: 'Fuente 5 V o portapilas', qty: '1', scope: 'Por estación', notes: 'Voltaje constante' },
    ],
    substitutes: 'Si falta resistencia de 220 Ω, pueden combinarse resistencias de 100 Ω en serie o comparar 330 Ω contra 1 kΩ / 2.2 kΩ.',
    safety: 'No probar resistencias menores a 150 Ω con fuentes de 5 V o superiores sin validar la corriente primero en el simulador.',
    teacherPrep: 'Separar las resistencias por código de colores para agilizar el trabajo en estaciones.',
    predictions: [
      {
        prompt: 'Con una fuente de 5 V, ¿en cuál resistencia habrá más corriente: 220 Ω o 1000 Ω?',
        expectedReason: 'En 220 Ω, porque al haber menor oposición pasa más corriente (I = V ÷ R).',
      },
    ],
    simulatorPreset: {
      moduleId: 'ohms-law',
      label: 'Explorar Ley de Ohm (9 V · 300 Ω)',
      ohmVoltage: 9,
      ohmResistance: 300,
      ohmAuxView: 'hydraulic',
    },
    simulationVariables: ['Voltaje de la fuente (V)', 'Resistencia del circuito (Ω)', 'Color del LED en Módulo 02'],
    simulationObservations: ['Velocidad del flujo de electrones y caudal hidráulico en Módulo 01', 'Corriente en mA y límite seguro en Módulo 02'],
    simulationLimits: 'La percepción visual del brillo en pantalla es aproximada; el dato exacto para comparar es la corriente en mA.',
    steps: [
      {
        title: 'Paso 1: Validar la relación V, I y R en Ley de Ohm',
        instruction: 'En el Módulo 01 fija 5.0 V y prueba mover la resistencia de 250 Ω a 1000 Ω observando la curva V–I y el caudal.',
        observe: 'Al multiplicar por 4 la resistencia, la corriente se divide entre 4.',
      },
      {
        title: 'Paso 2: Simular las dos versiones de la lámpara',
        instruction: 'Pasa al Módulo 02 con 5.0 V y LED rojo. Registra la corriente con 220 Ω (versión día) y con 1000 Ω (versión noche).',
        observe: '220 Ω entrega ~13.6 mA (seguro y brillante); 1000 Ω entrega ~3.0 mA (tenue y ahorradora).',
      },
      {
        title: 'Paso 3: Armar y comparar en protoboard',
        instruction: 'Monta ambas ramas en paralelo sobre el protoboard y observa la diferencia real de luminosidad.',
        observe: 'Ambas encienden, pero la de menor resistencia brilla claramente más.',
      },
    ],
    diagnostics: [
      {
        check: 'Corriente dentro de rango seguro (< 20 mA)',
        expected: 'Entre 3 mA y 15 mA para 5 V',
        ifNot: 'Verificar bandas de colores; no confundir 100 Ω con 1 kΩ.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Ambas lámparas brillan exactamente igual',
        cause: 'Se usaron dos resistencias del mismo valor por error al leer las bandas',
        verify: 'Medir cada resistencia fuera del circuito con el multímetro en Ω',
        fix: 'Reemplazar una por la de 1 kΩ (marrón-negro-rojo).',
      },
    ],
    adaptations: {
      basic: 'Comparar solo 330 Ω frente a 1000 Ω usando la barra verde del simulador.',
      advanced: 'Calcular con el Triángulo de Ohm qué resistencia exacta da 15 mA con una batería de 9 V.',
      inclusive: 'Usar el lector de bandas de colores del simulador para confirmar el valor sin memorizar colores.',
      unplugged: 'Calcular con papel y lápiz I = (5 - 2) ÷ R para 3 valores propuestos.',
    },
    reflectionQuestions: [
      '¿Por qué una resistencia más grande hace que la batería dure más tiempo?',
      '¿Qué valor elegirías para una luz nocturna y por qué?',
    ],
    evidences: [
      { name: 'Tabla comparativa de versiones', description: 'Registro con resistencia, colores, mA calculados y brillo observado', instrument: 'Rúbrica de Electrónica Maker' },
    ],
    evaluationCriteria: 'Relaciona correctamente mayor resistencia con menor corriente y justifica su elección con datos del simulador.',
  },
  {
    stageNumber: 9,
    id: 'detectives-casa-encantada',
    fileName: '03. Detectives de la casa encantada.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/02. Primaria/02. Nivel 2 - Creadores Maker/03. Detectives de la casa encantada.md',
    title: 'Detectives de la casa encantada',
    level: 'Creadores Maker',
    grades: '4.º a 6.º',
    duration: '1 a 2 sesiones de 50 minutos',
    modality: 'Mixta: diagnóstico en simulador y fallas preparadas',
    positionInPath: 'Cierre de Creadores Maker',
    prepPractice: 'La lámpara de las dos versiones (02. La lámpara de las dos versiones.md)',
    nextPractice: 'Exploradores de luz y sombra (Diseñadores Maker)',
    learningOutcome:
      'Diagnosticar fallos comunes (cable roto, LED invertido y cortocircuito) formulando hipótesis y realizando pruebas ordenadas con el multímetro.',
    prerequisites: 'Uso de protoboard y noción de circuito cerrado.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Las luces de una maqueta de «casa encantada» dejaron de encender justo antes de la exposición. Tu equipo debe descubrir cuál de las 3 fallas ocultas ocurrió sin desarmar todo.',
    missionQuestions: [
      'Si un LED no enciende, ¿cómo sabemos si está roto el cable, si el LED quedó al revés o si hay un corto?',
      '¿Qué nos indica el pitido del multímetro en modo continuidad?',
    ],
    inspiration: 'Presentar el multímetro como el «estetoscopio del maker» que permite escuchar si hay camino eléctrico completo.',
    topics: [
      { name: 'Uso del Multímetro', docPath: '../../../03. Protoboard y Medición/02. Uso del Multimetro.md' },
      { name: 'Continuidad y Diagnóstico', docPath: '../../../03. Protoboard y Medición/04. Continuidad y Diagnostico.md' },
    ],
    materials: [
      { name: 'Multímetro digital con puntas', qty: '1', scope: 'Por estación', notes: 'Con modo continuidad y V DC' },
      { name: 'Circuitos de prueba con fallas preparadas', qty: '1 juego', scope: 'Por estación', notes: 'Preparados por el docente' },
    ],
    substitutes: 'Trabajo completo mediante los 4 escenarios interactivos del Módulo 06 si hay pocos multímetros físicos.',
    safety:
      'Regla de oro del multímetro: la prueba de continuidad y resistencia (Ω) se realiza con el circuito desenergizado; el voltaje (V) se mide con el circuito encendido.',
    teacherPrep: 'Preparar 3 estaciones rotativas (cable flojo, LED invertido, puente en corto) o usar los escenarios digitales.',
    predictions: [
      {
        prompt: 'En un cable roto entre N2 y GND, ¿pitará el multímetro en modo continuidad?',
        expectedReason: 'No, mostrará OL (circuito abierto) y permanecerá en silencio.',
      },
      {
        prompt: 'Si hay un cortocircuito entre N1 y GND, ¿qué voltaje mediremos entre N1 y GND?',
        expectedReason: '0.00 V, porque ambos puntos quedaron unidos directamente.',
      },
    ],
    simulatorPreset: {
      moduleId: 'multimeter',
      label: 'Investigar fallo «Cable roto» con Multímetro',
      diagScenario: 'broken-wire',
      meterMode: 'continuity',
      redProbe: 'N2',
      blackProbe: 'GND',
    },
    simulationVariables: [
      'Escenario bajo prueba (Sano, Cable roto, LED al revés, Cortocircuito)',
      'Modo del dial (V DC, Continuidad, Resistencia, Corriente)',
      'Ubicación de punta roja (+) y punta negra (COM)',
    ],
    simulationObservations: ['Lectura «OL · Sin continuidad» frente a «0.2 Ω · Pitido activo»', 'Diferencia de voltaje entre N1 y N2 en cada falla'],
    simulationLimits: 'En el simulador el multímetro protege automáticamente contra errores de escala; en el equipo físico debe verificarse la escala antes de medir.',
    steps: [
      {
        title: 'Paso 1: Obtener línea base en circuito sano',
        instruction: 'En el Módulo 06 selecciona «Circuito sano» y mide VCC → GND en Voltaje (5.00 V) y N2 → GND en Continuidad (pitido).',
        observe: 'Conoces los valores normales antes de cazar fallos.',
      },
      {
        title: 'Paso 2: Diagnosticar Cable roto',
        instruction: 'Cambia al escenario «Cable roto» y coloca las puntas entre N2 y GND en modo Continuidad.',
        observe: 'Marca OL (Sin continuidad). Si cambias a Voltaje, verás 5.00 V detenidos antes del corte.',
      },
      {
        title: 'Paso 3: Distinguir LED al revés de Cortocircuito',
        instruction: 'Prueba medir entre N1 y GND en «LED al revés» y «Cortocircuito» usando Voltaje y Continuidad.',
        observe: 'Con LED al revés hay 5.00 V en N1 sin corto; en cortocircuito N1 marca 0.00 V y pita contra GND.',
      },
    ],
    diagnostics: [
      {
        check: 'Registro de las 3 fallas con lectura y causa correcta',
        expected: 'Bitácora completa: hipótesis → prueba → lectura → corrección',
        ifNot: 'Repetir la comparación de N1 → GND contra N2 → GND.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El multímetro siempre marca 0.00 aunque el circuito esté encendido',
        cause: 'Ambas puntas colocadas en el mismo nodo o dial en modo incorrecto',
        verify: 'Confirmar que la punta roja y negra tocan nodos distintos',
        fix: 'Colocar punta negra en GND y mover la punta roja nodo por nodo.',
      },
    ],
    adaptations: {
      basic: 'Seguir una tarjeta de pistas paso a paso indicando dónde poner cada punta.',
      advanced: 'Activar el sonido de pitido y diagnosticar sin mirar la pantalla de resumen.',
      inclusive: 'El simulador acompaña siempre el pitido con texto explícito («Pitido activo» / «Sin continuidad»).',
      unplugged: 'Diagrama impreso donde el estudiante marca con lápiz dónde interrumpiría el flujo.',
    },
    reflectionQuestions: [
      '¿Por qué conviene medir primero en un circuito sano antes de buscar un fallo?',
      '¿Cuál prueba te dio la pista más rápida: voltaje o continuidad?',
    ],
    evidences: [
      { name: 'Bitácora de detective eléctrico', description: 'Tabla con hipótesis, puntos medidos, lectura del multímetro y solución', instrument: 'Rúbrica de diagnóstico' },
    ],
    evaluationCriteria: 'Formula una hipótesis antes de medir y diferencia claramente un circuito abierto de un cortocircuito.',
  },

  // =========================================================================
  // 10–13 · DISEÑADORES MAKER (7.º A 9.º)
  // =========================================================================
  {
    stageNumber: 10,
    id: 'exploradores-luz-sombra',
    fileName: '01. Exploradores de luz y sombra.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/01. Nivel 1 - Diseñadores Maker/01. Exploradores de luz y sombra.md',
    title: 'Exploradores de luz y sombra',
    level: 'Diseñadores Maker',
    grades: '7.º a 9.º',
    duration: '1 a 2 sesiones de 50 minutos',
    modality: 'Mixta: caracterización en simulador y medición física',
    positionInPath: 'Paso 1 de Diseñadores Maker',
    prepPractice: 'Detectives de la casa encantada (Creadores Maker)',
    nextPractice: 'La caja del botón definido (02. La caja del botón definido.md)',
    learningOutcome:
      'Caracterizar la respuesta inversa luz–resistencia de un fotoresistor (LDR) dentro de un divisor de voltaje para activar una respuesta según la iluminación.',
    prerequisites: 'Ley de Ohm, protoboard y lectura de voltaje DC con multímetro.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Calibrar un sensor de claridad ambiental (LDR) para decidir el umbral exacto en que se activa el alumbrado automático de una maqueta o invernadero.',
    missionQuestions: [
      '¿Qué sucede con la resistencia del LDR cuando cubrimos el sensor con la mano?',
      '¿Por qué usamos una resistencia fija de 10 kΩ junto al LDR para leer un voltaje?',
    ],
    inspiration: 'Comparar los fotoresistores con las pupilas del ojo: reaccionan continuamente a la intensidad de la luz.',
    topics: [
      { name: 'Fotoresistor (LDR)', docPath: '../../../02. Circuitos Simples/03. Fotoresistor.md' },
      { name: 'Uso del Multímetro', docPath: '../../../03. Protoboard y Medición/02. Uso del Multimetro.md' },
    ],
    materials: [
      { name: 'Fotoresistor (LDR) + resistencia fija 10 kΩ', qty: '1 juego', scope: 'Por estación', notes: 'Divisor de voltaje' },
      { name: 'LED indicador + resistencia 330 Ω + protoboard', qty: '1 juego', scope: 'Por estación', notes: 'Salida luminosa' },
      { name: 'Multímetro digital', qty: '1', scope: 'Por estación', notes: 'Medición de R y V_out' },
    ],
    substitutes: 'Caracterización interactiva completa en el Módulo 04 (pestaña Fotoresistor LDR) si no hay LDR físicos suficientes.',
    safety: 'Alimentación regulada de 5 V; medir la resistencia del LDR en Ω únicamente desconectado del circuito.',
    teacherPrep: 'Probar las condiciones de luz del aula antes de fijar el umbral en el ejercicio.',
    predictions: [
      {
        prompt: 'Si aumentamos la luz sobre un LDR, ¿su resistencia sube o baja?',
        expectedReason: 'Baja drásticamente (de decenas de kΩ en oscuridad a cientos de Ω con luz intensa).',
      },
    ],
    simulatorPreset: {
      moduleId: 'sensors',
      label: 'Abrir sensor Fotoresistor (LDR) en el simulador',
      sensorType: 'ldr',
      lightPercent: 50,
      tempCelsius: 25,
    },
    simulationVariables: ['Nivel de luz ambiental (0% a 100%)'],
    simulationObservations: ['Curva inversa luz vs. resistencia del LDR', 'Voltaje de salida V_out en el divisor y estado del LED'],
    simulationLimits: 'En el aula la luz ambiente varía por sombras y reflejos; el simulador idealiza la curva para mostrar la tendencia física con claridad.',
    steps: [
      {
        title: 'Paso 1: Registrar la curva de respuesta del LDR',
        instruction: 'En el Módulo 04 (Fotoresistor LDR) prueba Oscuridad (10%), luz media (50%) y Luz directa (90%) y anota R_LDR y V_out.',
        observe: 'Cuando sube la luz, baja R_LDR y sube V_out en el divisor de voltaje.',
      },
      {
        title: 'Paso 2: Encontrar el umbral de transición',
        instruction: 'Desliza lentamente la iluminación hasta detectar en qué porcentaje V_out supera 2.0 V.',
        observe: 'Por encima de ~2.0 V el indicador de salida cambia de estado.',
      },
    ],
    diagnostics: [
      {
        check: 'V_out varía de forma consistente al cubrir y descubrir el sensor',
        expected: 'Lectura menor a 1 V en sombra cerrada y mayor a 3 V bajo luz directa',
        ifNot: 'Revisar que el LDR y la resistencia de 10 kΩ compartan la columna central de salida.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El voltaje V_out siempre marca 5 V o 0 V sin responder a la luz',
        cause: 'El LDR se conectó sin la resistencia fija de 10 kΩ formando el divisor',
        verify: 'Verificar que una pata del LDR va a +5 V y la otra se une a la resistencia hacia GND',
        fix: 'Tomar la medición exactamente en el nodo intermedio entre el LDR y la resistencia de 10 kΩ.',
      },
    ],
    adaptations: {
      basic: 'Registrar valores usando los botones rápidos Oscuridad (10%) y Luz directa (90%).',
      advanced: 'Invertir la posición del LDR y la resistencia de 10 kΩ para obtener lógica nocturna (encendido al oscurecer).',
      inclusive: 'Tabla guiada con unidades explícitas (Ω, kΩ, V, %).',
      unplugged: 'Graficar en hoja cuadriculada los 5 puntos medidos de % luz vs. R_LDR.',
    },
    reflectionQuestions: [
      '¿Qué relación observaste entre luz incidente y resistencia en el LDR?',
      '¿Cómo invertirías el circuito para que una lámpara se encienda de noche en lugar de día?',
    ],
    evidences: [
      { name: 'Tabla y gráfica del LDR', description: '5 mediciones registradas y explicación del divisor', instrument: 'Rúbrica de Electrónica Maker' },
    ],
    evaluationCriteria: 'Explica la relación inversa luz–resistencia y demuestra cómo convertir variación de resistencia en voltaje medible.',
  },
  {
    stageNumber: 11,
    id: 'caja-boton-definido',
    fileName: '02. La caja del botón definido.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/01. Nivel 1 - Diseñadores Maker/02. La caja del botón definido.md',
    title: 'La caja del botón definido',
    level: 'Diseñadores Maker',
    grades: '7.º a 9.º',
    duration: '1 a 2 sesiones de 50 minutos',
    modality: 'Mixta: simulación lógica/eléctrica y montaje en protoboard',
    positionInPath: 'Paso 2 de Diseñadores Maker',
    prepPractice: 'Exploradores de luz y sombra (01. Exploradores de luz y sombra.md)',
    nextPractice: 'El guardián térmico (03. El guardián térmico.md)',
    learningOutcome:
      'Explicar el problema de un nodo flotante y comparar mediante medición las configuraciones Pull-Up y Pull-Down con resistencia de 10 kΩ.',
    prerequisites: 'Uso de protoboard, multímetro y Ley de Ohm.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Construir una entrada digital confiable para un sistema de control sin microcontrolador, demostrando con el multímetro que la señal nunca queda indefinida.',
    missionQuestions: [
      '¿Qué ocurre en el nodo de salida cuando soltamos un pulsador sin resistencia pull?',
      '¿En cuál configuración el LED está encendido en reposo y se apaga al presionar?',
    ],
    inspiration: 'Comparar un pin sin resistencia con una «puerta entreabierta» que oscila entre abierto y cerrado con cualquier ruido.',
    topics: [
      { name: 'Pull-up y Pull-down', docPath: '../../../02. Circuitos Simples/05. Pull-up y Pull-down.md' },
      { name: 'Uso del Multímetro', docPath: '../../../03. Protoboard y Medición/02. Uso del Multimetro.md' },
    ],
    materials: [
      { name: 'Protoboard 400 puntos', qty: '1', scope: 'Por estación', notes: 'Montaje comparativo' },
      { name: 'Resistencia 10 kΩ', qty: '2', scope: 'Por estación', notes: 'Referencia Pull-Up / Pull-Down' },
      { name: 'Pulsador momentáneo + LED + R 330 Ω', qty: '1 juego', scope: 'Por estación', notes: 'Lectura visual' },
      { name: 'Multímetro digital', qty: '1', scope: 'Por estación', notes: 'Medición del nodo' },
    ],
    substitutes: 'Resistencias entre 4.7 kΩ y 22 kΩ cumplen la misma función de referencia.',
    safety:
      'No usar resistencias menores a 1 kΩ como pull-up/pull-down para evitar desperdicio de corriente o sobrecalentamiento al presionar el botón.',
    teacherPrep: 'Verificar que el estudiantado mida el voltaje entre el nodo central y GND.',
    predictions: [
      {
        prompt: 'En Pull-Up (10 kΩ a 5 V y pulsador a GND), ¿qué voltaje habrá en el nodo al presionar?',
        expectedReason: '0.0 V (LOW), porque el pulsador conecta el nodo directamente a GND.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pull-resistors',
      label: 'Comparar Flotante, Pull-Down y Pull-Up en el simulador',
      pullMode: 'pushbutton',
      pullPressed: false,
    },
    simulationVariables: [
      'Configuración (Pulsador sin resistencia, Pull-Down 10 kΩ, Pull-Up 10 kΩ)',
      'Acción sobre el pulsador (reposo vs. presionado)',
    ],
    simulationObservations: ['Estado «FLOTANTE · Señal indefinida» al soltar el pulsador sin resistencia', 'Inversión lógica entre Pull-Down y Pull-Up'],
    simulationLimits:
      'En el simulador el estado flotante se muestra explícito; en la realidad un multímetro puede oscilar o mostrar un valor errático influido por carga estática.',
    steps: [
      {
        title: 'Paso 1: Observar el problema del pin flotante',
        instruction: 'En el Módulo 03 inicia en «Pulsador sin resistencia» sin presionar el botón. Lee el estado en el medidor.',
        observe: 'Aparece «??? V (FLOTANTE)» porque el nodo está desconectado de VCC y GND.',
      },
      {
        title: 'Paso 2: Probar Pull-Down (10 kΩ a GND)',
        instruction: 'Cambia a «Pull-Down (10 kΩ)». Observa el voltaje en reposo y luego mantén presionado el pulsador.',
        observe: 'Reposo = 0.00 V (LOW); Presionado = 5.00 V (HIGH).',
      },
      {
        title: 'Paso 3: Probar Pull-Up (10 kΩ a VCC)',
        instruction: 'Cambia a «Pull-Up (10 kΩ)». Registra ambos estados y completa la tabla de 4 estados.',
        observe: 'Reposo = 5.00 V (HIGH, LED encendido); Presionado = 0.00 V (LOW, LED apagado).',
      },
    ],
    diagnostics: [
      {
        check: 'Tabla de 4 estados verificada en simulador y protoboard',
        expected: 'Valores claros cercanos a 0 V y 5 V sin lecturas erráticas',
        ifNot: 'Confirmar que la resistencia de 10 kΩ conecta el nodo al riel correcto.',
      },
    ],
    commonErrors: [
      {
        symptom: 'Al presionar el botón se apaga toda la fuente (cortocircuito)',
        cause: 'Se olvidó la resistencia de 10 kΩ y el botón unió directamente VCC con GND',
        verify: 'Desconectar pila y verificar que el botón no puentee + y −',
        fix: 'Colocar siempre la resistencia de 10 kΩ entre la alimentación y el nodo del pulsador.',
      },
    ],
    adaptations: {
      basic: 'Completar únicamente la tabla de estados guiada en el simulador.',
      advanced: 'Conectar la salida del nodo a un microcontrolador o compuerta lógica en una sesión posterior.',
      inclusive: 'Usar el botón «Fijar presionado» del simulador para facilitar mediciones sin requerir presión continua.',
      unplugged: 'Diagramas con flechas de camino dominante (camino directo de 0 Ω vence a la resistencia de 10 kΩ).',
    },
    reflectionQuestions: [
      '¿Por qué no basta con colocar un botón sin resistencia si queremos leer una señal digital?',
      '¿Por qué se usa 10 kΩ y no un cable directo como pull-up?',
    ],
    evidences: [
      { name: 'Dos esquemas y tabla de 4 estados', description: 'Comparación Pull-Up vs. Pull-Down con voltajes medidos', instrument: 'Rúbrica de Electrónica Maker' },
    ],
    evaluationCriteria: 'Explica por qué la resistencia de 10 kΩ evita cortocircuitos al presionar y define el estado en reposo.',
  },
  {
    stageNumber: 12,
    id: 'guardian-termico',
    fileName: '03. El guardián térmico.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/01. Nivel 1 - Diseñadores Maker/03. El guardián térmico.md',
    title: 'El guardián térmico',
    level: 'Diseñadores Maker',
    grades: '7.º a 9.º',
    duration: '1 a 2 sesiones de 50 minutos',
    modality: 'Mixta: modelado matemático, simulación y medición física',
    positionInPath: 'Paso 3 de Diseñadores Maker',
    prepPractice: 'La caja del botón definido (02. La caja del botón definido.md)',
    nextPractice: 'Una señal que permanece (04. Una señal que permanece.md)',
    learningOutcome:
      'Interpretar el voltaje lineal de salida de un sensor de temperatura TMP36 aplicando la ecuación V_out = 0.5 V + 0.01 V/°C × T y reconociendo su polaridad segura.',
    prerequisites: 'Medición de voltaje DC y conversión de voltios a milivoltios.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Construir un «guardián térmico» que traduzca milivoltios a grados Celsius para vigilar un germinador o sistema de ventilación.',
    missionQuestions: [
      '¿Cómo convertimos los milivoltios que entrega el pin central del TMP36 en grados Celsius?',
      '¿Qué sucede si conectamos por error +Vs y GND invertidos en este encapsulado TO-92?',
    ],
    inspiration: 'Analizar por qué muchos sensores industriales entregan una señal lineal en mV para facilitar el cálculo.',
    topics: [
      { name: 'Sensor de Temperatura (TMP36)', docPath: '../../../02. Circuitos Simples/04. Sensor de Temperatura.md' },
      { name: 'Uso del Multímetro', docPath: '../../../03. Protoboard y Medición/02. Uso del Multimetro.md' },
    ],
    materials: [
      { name: 'Sensor de temperatura TMP36 (TO-92)', qty: '1', scope: 'Por estación', notes: 'Cara plana al frente: +Vs, V_out, GND' },
      { name: 'Protoboard + cables jumper + fuente 5 V', qty: '1 juego', scope: 'Por estación', notes: 'Alimentación regulada' },
      { name: 'Multímetro digital', qty: '1', scope: 'Por estación', notes: 'Medición en V DC o mV' },
    ],
    substitutes: 'Uso completo de la pestaña «Temperatura (TMP36)» del Módulo 04 si no se cuenta con el sensor físico.',
    safety:
      'Cuidado crítico con el TMP36: conectar +Vs y GND al revés lo calienta rápidamente y puede quemarlo. Nunca usar fuego directo para probar calor; basta el calor de la mano o aire tibio.',
    teacherPrep: 'Mostrar la cara plana del TO-92 antes de energizar cada estación.',
    predictions: [
      {
        prompt: 'Según la fórmula V_out = 0.5 V + (0.01 × T), ¿qué voltaje entrega el TMP36 a 25 °C?',
        expectedReason: '0.50 V + 0.25 V = 0.75 V (750 mV).',
      },
      {
        prompt: 'Si medimos 0.50 V en V_out, ¿a qué temperatura está el sensor?',
        expectedReason: 'A 0 °C, gracias al desplazamiento de 500 mV que permite medir temperaturas negativas.',
      },
    ],
    simulatorPreset: {
      moduleId: 'sensors',
      label: 'Abrir sensor de temperatura TMP36 en el simulador',
      sensorType: 'tmp36',
      tempCelsius: 25,
      lightPercent: 65,
    },
    simulationVariables: ['Temperatura del entorno (−10 °C a 100 °C)'],
    simulationObservations: ['Salida exacta en V y mV', 'Distribución de pines (Cara plana: +Vs, V_out, GND)'],
    simulationLimits: 'El simulador no emula el calentamiento destructivo por polaridad invertida; por eso debe verificarse físicamente antes de encender.',
    steps: [
      {
        title: 'Paso 1: Validar puntos de referencia en el simulador',
        instruction: 'En el Módulo 04 (Temperatura TMP36) prueba los botones Hielo (0 °C), Ambiente (25 °C) y Calor (60 °C).',
        observe: 'Obtienes exactamente 0.50 V, 0.75 V y 1.10 V (10 mV por cada °C).',
      },
      {
        title: 'Paso 2: Identificar los 3 pines físicos y medir en el aula',
        instruction: 'Con la cara plana hacia ti, conecta pin 1 a +5 V, pin 3 a GND y mide entre el pin 2 (V_out) y GND.',
        observe: 'La lectura coincide con la temperatura del salón y sube suavemente al acercar los dedos.',
      },
    ],
    diagnostics: [
      {
        check: 'Despeje correcto de T = (V_out − 0.5) ÷ 0.01',
        expected: 'Error menor a ±2 °C respecto a un termómetro de referencia',
        ifNot: 'Confirmar que la fuente esté estable en 5 V y los pines no estén invertidos.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El TMP36 se calienta al tacto y marca cerca de 0 V o 4.9 V',
        cause: 'Se miró la cara curva en lugar de la plana y se invirtieron +Vs y GND',
        verify: 'Desconectar la fuente de inmediato y revisar la guía de pines del Módulo 04',
        fix: 'Girar el sensor 180° y comprobar si aún responde de forma lineal.',
      },
    ],
    adaptations: {
      basic: 'Usar los botones preconfigurados del simulador y anotar la tabla de V y °C.',
      advanced: 'Fijar una temperatura de alarma (ej. > 30 °C = > 0.80 V) y calcular qué umbral requeriría un comparador.',
      inclusive: 'Tabla de conversión directa cada 5 °C junto a la fórmula despejada.',
      unplugged: 'Graficar la recta V_out vs. T y resolver 3 casos inversos en papel.',
    },
    reflectionQuestions: [
      '¿Por qué el TMP36 empieza en 0.50 V a 0 °C en lugar de 0.00 V?',
      '¿Qué consecuencias tendría olvidar revisar el orden de los pines en un componente de 3 patas?',
    ],
    evidences: [
      { name: 'Registro de calibración térmica', description: 'Cálculos y mediciones validadas con la ecuación del TMP36', instrument: 'Rúbrica de Electrónica Maker' },
    ],
    evaluationCriteria: 'Aplica correctamente la fórmula lineal del TMP36 e identifica con precisión la distribución de pines.',
  },
  {
    stageNumber: 13,
    id: 'senal-que-permanece',
    fileName: '04. Una señal que permanece.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/01. Nivel 1 - Diseñadores Maker/04. Una señal que permanece.md',
    title: 'Una señal que permanece',
    level: 'Diseñadores Maker',
    grades: '7.º a 9.º',
    duration: '2 sesiones de 50 minutos',
    modality: 'Mixta: inspección en simulador + práctica supervisada de soldadura THT',
    positionInPath: 'Cierre de Diseñadores Maker',
    prepPractice: 'El guardián térmico (03. El guardián térmico.md)',
    nextPractice: 'Un circuito, tres representaciones (Innovation Lab)',
    learningOutcome:
      'Ejecutar e inspeccionar uniones de soldadura Through-Hole (THT) distinguiendo una junta correcta en forma de cono de defectos comunes (junta fría, puente de estaño, estaño insuficiente).',
    prerequisites: 'Lectura de componentes, polaridad y uso del multímetro en continuidad.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Transformar un indicador luminoso temporal en una pequeña placa soldada resistente a vibraciones y movimientos, validando cada unión antes de energizar.',
    missionQuestions: [
      '¿Qué diferencia física y visual existe entre una buena junta de soldadura y una junta fría?',
      '¿Cómo comprobamos con el multímetro que no dejamos un puente de estaño entre dos patas vecinas?',
    ],
    inspiration:
      'Comparar el protoboard (donde un cable puede salirse en una mochila) con un montaje soldado en placa perforada.',
    topics: [
      { name: 'Soldadura Básica', docPath: '../../../04. Soldadura Básica/01. Soldadura THT.md' },
      { name: 'Continuidad y Diagnóstico', docPath: '../../../03. Protoboard y Medición/04. Continuidad y Diagnostico.md' },
    ],
    materials: [
      { name: 'Estación o cautín de punta fina + soporte metálico + esponja', qty: '1', scope: 'Por estación supervisada', notes: 'Control térmico ~320–350 °C' },
      { name: 'Estaño sin plomo (rosin core 0.8 mm) + extractor/malla', qty: '1 juego', scope: 'Por estación', notes: 'Material de aporte y corrección' },
      { name: 'Placa perforada universal + LED + R 330 Ω + cabezal', qty: '1 juego', scope: 'Por estudiante', notes: 'Componentes THT' },
      { name: 'Gafas de seguridad y extractor de humos', qty: '1 por persona', scope: 'Obligatorio', notes: 'Protección personal' },
    ],
    substitutes: 'Si no se cuenta con estación de soldadura en el aula, utilizar el módulo «Soldadura THT» para inspección de fallos y ensamblaje con regletas de tornillo.',
    safety:
      'Inducción obligatoria antes de encender el cautín: gafas de seguridad, cabello recogido, zona ventilada, nunca tocar la punta caliente ni dejar el cautín fuera de su soporte. Lavar las manos al finalizar.',
    teacherPrep: 'Revisar cables de cautines, ventilación cruzada/extractores y distribuir estaciones con suficiente espacio libre.',
    predictions: [
      {
        prompt: 'Si aplicamos demasiado estaño entre dos pads muy cercanos, ¿qué fallo eléctrico ocurrirá?',
        expectedReason: 'Un puente de estaño que provoca cortocircuito directo entre ambos nodos.',
      },
      {
        prompt: 'Si calentamos solo el estaño sin calentar el pad de cobre, ¿cómo lucirá la unión?',
        expectedReason: 'Quedará como una bola opaca (junta fría) o con estaño insuficiente sin adherirse al cobre.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pcb-soldering',
      label: 'Inspeccionar juntas de Soldadura THT en el simulador',
      pcbViewMode: 'tht-soldering',
      solderJoint: 'good',
    },
    simulationVariables: ['Tipo de junta THT (Junta correcta, Junta fría, Puente de estaño, Estaño insuficiente)'],
    simulationObservations: ['Forma de cono brillante frente a gota opaca o puente entre pads', 'Impacto eléctrico en continuidad y estabilidad'],
    simulationLimits: 'El simulador permite inspeccionar la geometría transversal antes de usar el cautín real; el control de pulso y tiempo térmico (2–3 s) solo se adquiere en práctica física.',
    steps: [
      {
        title: 'Paso 1: Entrenar el ojo en el simulador THT',
        instruction: 'Abre el Módulo 07 en la pestaña «Soldadura THT» y compara las 4 opciones para identificar forma y causa de cada defecto.',
        observe: 'La junta correcta forma un cono cóncavo limpio; las defectuosas muestran bola opaca, puente rojo o falta de mojado.',
      },
      {
        title: 'Paso 2: Soldar en placa perforada bajo supervisión',
        instruction: 'Calienta simultáneamente pad y patita 2 segundos, aporta un poco de estaño, retira el estaño y luego el cautín sin mover la pieza.',
        observe: 'Unión brillante tipo volcán antes de cortar el sobrante de la patita.',
      },
      {
        title: 'Paso 3: Inspección visual y prueba de continuidad',
        instruction: 'Antes de alimentar, verifica con el multímetro en Continuidad que hay conexión entre la pista y la patita y cero puentes con pads vecinos.',
        observe: 'Cero cortocircuitos y funcionamiento firme al aplicar 5 V.',
      },
    ],
    diagnostics: [
      {
        check: 'Inspección de juntas brillantes y prueba de continuidad sin energía',
        expected: 'Conos limpios y ausencia de puentes entre nodos distintos',
        ifNot: 'Recalentar suavemente con flux o limpiar exceso usando malla desoldadora.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El LED parpadea al tocar la placa',
        cause: 'Junta fría o estaño insuficiente que no mojó el anillo de cobre',
        verify: 'Observar si la unión es opaca o se mueve levemente con lupa',
        fix: 'Volver a aplicar el cautín 2 segundos para fundir bien pad y terminal.',
      },
    ],
    adaptations: {
      basic: 'Practicar primero 4 soldaduras de alambre sólido en placa perforada antes de soldar el LED.',
      advanced: 'Integrar un pulsador THT y cablear una salida ordenada hacia un conector macho.',
      inclusive: 'Uso de tercera mano (pinzas de sujeción) para estabilizar la placa sin requerir destreza bimanual simultánea.',
      unplugged: 'Rúbrica visual impresa de tarjetas «Pasa / Corregir» para evaluar fotos reales de soldaduras.',
    },
    reflectionQuestions: [
      '¿Por qué es importante calentar tanto el pad de cobre como la patita al soldar?',
      '¿Qué riesgos prevenimos inspeccionando con continuidad antes de conectar la energía?',
    ],
    evidences: [
      { name: 'Placa soldada verificada', description: 'Montaje THT limpio con lista de inspección firmada', instrument: 'Lista de cotejo de soldadura' },
    ],
    evaluationCriteria: 'Realiza uniones THT funcionales y diagnostica visual y eléctricamente defectos básicos antes de energizar.',
  },

  // =========================================================================
  // 14–16 · INNOVATION LAB (10.º Y 11.º)
  // =========================================================================
  {
    stageNumber: 14,
    id: 'circuito-tres-representaciones',
    fileName: '01. Un circuito tres representaciones.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/02. Nivel 2 - Innovation Lab/01. Un circuito tres representaciones.md',
    title: 'Un circuito, tres representaciones',
    level: 'Innovation Lab',
    grades: '10.º y 11.º',
    duration: '2 sesiones de 50 minutos',
    modality: 'Mixta: transición del prototipo al esquemático y diseño de PCB',
    positionInPath: 'Paso 1 de Innovation Lab',
    prepPractice: 'Una señal que permanece (Diseñadores Maker)',
    nextPractice: 'Del prototipo a mi primera PCB (02. Del prototipo a mi primera PCB.md)',
    learningOutcome:
      'Relacionar la representación física en protoboard con el diagrama esquemático lógico (símbolos y netlist) y el layout PCB (huellas físicas y pistas de cobre).',
    prerequisites: 'Protoboard, lectura de esquemáticos básicos y soldadura THT.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Documentar un circuito completo de señalización en sus tres lenguajes profesionales: montaje físico, esquemático eléctrico y disposición física de huellas en PCB.',
    missionQuestions: [
      '¿En qué se diferencia un símbolo en el esquemático de su huella (footprint) en la PCB?',
      '¿Por qué una conexión dibujada en ángulo recto en el esquemático debe trazarse cuidando el espacio real en la placa?',
    ],
    inspiration:
      'Comparar el plano eléctrico de una casa (símbolos) con el plano constructivo real de las paredes y tuberías (layout PCB).',
    topics: [
      { name: 'Introducción a PCB', docPath: '../../../05. Introducción a PCB/01. Que es una PCB.md' },
      { name: 'Esquemático vs Layout', docPath: '../../../05. Introducción a PCB/02. Esquemático y Huellas.md' },
    ],
    materials: [
      { name: 'Computadora con KiCad o Fritzing (o visor del simulador)', qty: '1', scope: 'Por equipo', notes: 'Captura de esquemático y PCB' },
      { name: 'Componentes de referencia reales (R 330 Ω, LED 5 mm, SW1)', qty: '1 juego', scope: 'Por equipo', notes: 'Medición real de paso de pines' },
      { name: 'Regla milimétrica o calibrador', qty: '1', scope: 'Por estación', notes: 'Verificar distancia entre patas' },
    ],
    substitutes: 'Exploración interactiva completa en la vista «Esquemático ↔ PCB» del Módulo 07 si no hay software CAD instalado en todas las máquinas.',
    safety: 'Fase de diseño digital y medición física sin energización; cuidar posturas ergonómicas frente al equipo.',
    teacherPrep: 'Tener abierto un proyecto base de ejemplo en KiCad/Fritzing o proyectar el Módulo 07.',
    predictions: [
      {
        prompt: 'Si en el esquemático movemos el símbolo de R1 hacia otro rincón manteniendo los cables unidos, ¿cambia el netlist?',
        expectedReason: 'No, el netlist guarda qué pines están conectados; en cambio, mover R1 en el layout PCB sí cambia la posición física en la placa.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pcb-soldering',
      label: 'Comparar Esquemático y PCB en el simulador',
      pcbViewMode: 'representations',
    },
    simulationVariables: ['Componente resaltado (R1, D1, SW1, VCC)'],
    simulationObservations: ['Equivalencia directa entre símbolo lógico y huella con pads/perforaciones', 'Ruta física del cobre sobre el sustrato FR4'],
    simulationLimits: 'El simulador presenta un circuito base de 4 elementos para enfocarse en la correspondencia símbolo ↔ huella sin complejidad de rutas multicapa.',
    steps: [
      {
        title: 'Paso 1: Trazar equivalencias en el simulador',
        instruction: 'En el Módulo 07 (Esquemático ↔ PCB) selecciona cada botón (R1, D1, SW1, VCC) y localízalo en ambos paneles.',
        observe: 'Cada nodo del esquemático corresponde exactamente a los pads dorados y pistas verdes de la placa.',
      },
      {
        title: 'Paso 2: Verificar dimensiones físicas de huellas',
        instruction: 'Mide el paso real entre patas de SW1 y D1 y compáralo con las huellas elegidas en el editor CAD.',
        observe: 'Las perforaciones de la huella coinciden con la separación real del componente.',
      },
    ],
    diagnostics: [
      {
        check: '100% de correspondencia entre etiquetas del esquemático y serigrafía de PCB',
        expected: 'J1, SW1, R1 y D1 presentes y enlazados en ambas vistas',
        ifNot: 'Revisar que no existan pines sin conectar o referencias duplicadas.',
      },
    ],
    commonErrors: [
      {
        symptom: 'El componente físico no entra en la PCB fabricada',
        cause: 'Se eligió una huella SMD o de distinto espaciado (pitch) al componente comprado',
        verify: 'Imprimir la vista 1:1 en papel y apoyar el componente encima antes de exportar Gerber',
        fix: 'Cambiar la huella en el editor PCB antes de generar los archivos de fabricación.',
      },
    ],
    adaptations: {
      basic: 'Completar la tabla de correspondencia usando las 4 etiquetas del simulador.',
      advanced: 'Capturar el esquemático en KiCad, asignar huellas THT y generar la primera lista de redes (netlist).',
      inclusive: 'Uso de colores consistentes entre esquemático y PCB para destacar cada red eléctrica.',
      unplugged: 'Dibujar en hoja cuadriculada de 2.54 mm la disposición física a partir de un esquemático impreso.',
    },
    reflectionQuestions: [
      '¿Por qué el esquemático prioriza claridad de lectura mientras el layout PCB prioriza tamaño y ruta física?',
      '¿Qué problema ocurre si elegimos una huella equivocada aunque el esquemático esté perfecto?',
    ],
    evidences: [
      { name: 'Lámina de tres representaciones', description: 'Comparativa protoboard, esquemático y layout de un mismo circuito', instrument: 'Rúbrica de diseño PCB' },
    ],
    evaluationCriteria: 'Mapea sin errores nodos y referencias entre el circuito físico, su esquemático y su huella en PCB.',
  },
  {
    stageNumber: 15,
    id: 'primera-pcb',
    fileName: '02. Del prototipo a mi primera PCB.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/02. Nivel 2 - Innovation Lab/02. Del prototipo a mi primera PCB.md',
    title: 'Del prototipo a mi primera PCB',
    level: 'Innovation Lab',
    grades: '10.º y 11.º',
    duration: '2 a 3 sesiones de 50 minutos',
    modality: 'Laboratorio de diseño CAD y validación de manufactura',
    positionInPath: 'Paso 2 de Innovation Lab',
    prepPractice: 'Un circuito, tres representaciones (01. Un circuito tres representaciones.md)',
    nextPractice: 'El desafío de la segunda versión (03. El desafío de la segunda versión.md)',
    learningOutcome:
      'Diseñar una PCB de una o dos caras lista para fabricación verificando las 4 capas esenciales de archivos Gerber (cobre, máscara antisoldante, serigrafía y taladros).',
    prerequisites: 'Correspondencia esquemático–PCB y nociones básicas de soldadura THT.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Convertir el circuito prototipo en una tarjeta electrónica diseñada por el equipo y preparar un paquete de archivos Gerber listo para enviar a fabricación.',
    missionQuestions: [
      '¿Qué función cumple cada capa Gerber cuando el fabricante produce nuestra placa?',
      '¿Qué pasa si olvidamos exportar el archivo de taladros (.DRL) o la máscara antisoldante?',
    ],
    inspiration:
      'Inspeccionar con lupa una placa comercial (ej. Arduino o cargador) para identificar las pistas de cobre bajo la máscara verde, la serigrafía blanca y los pads plateados.',
    topics: [
      { name: 'Capas Gerber y Fabricación', docPath: '../../../05. Introducción a PCB/03. Capas Gerber y DRC.md' },
    ],
    materials: [
      { name: 'Software CAD PCB (KiCad / EasyEDA) o visor Gerber', qty: '1', scope: 'Por equipo', notes: 'Generación de capas' },
      { name: 'Placa PCB comercial de muestra y lupa', qty: '1', scope: 'Por estación', notes: 'Observación física de capas' },
    ],
    substitutes: 'Uso del visor «Capas Gerber y DRC» del Módulo 07 encendiendo y apagando cada capa.',
    safety: 'Si en fases posteriores se fabrica por fresado o ataque químico, aplicar protocolos estrictos de protección ocular y manejo de químicos por personal autorizado.',
    teacherPrep: 'Mostrar un paquete ZIP de Gerbers de ejemplo indicando las extensiones estándar (.GBL, .GBS, .GTO, .DRL).',
    predictions: [
      {
        prompt: 'Si apagamos la capa de Máscara antisoldante en el visor, ¿qué queda expuesto en la placa?',
        expectedReason: 'Todo el cobre de las pistas queda descubierto (cobre desnudo), aumentando el riesgo de cortocircuitos al soldar.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pcb-soldering',
      label: 'Explorar Capas Gerber completas en el simulador',
      pcbViewMode: 'gerber-drc',
      pcbRevision: 'v2-fixed',
      pcbLayers: ['copper', 'mask', 'silkscreen', 'drill'],
    },
    simulationVariables: [
      'Capas visibles (Pistas de cobre, Máscara antisoldante, Serigrafía, Perforaciones THT)',
    ],
    simulationObservations: [
      'Cómo cambia la placa de sustrato FR4 desnudo al activar la máscara verde y la serigrafía blanca',
      'Estado «DRC aprobado · Gerber listo» cuando todas las capas requeridas están presentes',
    ],
    simulationLimits: 'El simulador ilustra las 4 capas esenciales para tarjetas THT de una cara; en placas complejas se agregan capas internas y pasta SMD.',
    steps: [
      {
        title: 'Paso 1: Aislar cada capa Gerber en el simulador',
        instruction: 'En el Módulo 07 (Capas Gerber y DRC, Versión 2), apaga una por una las 4 capas y observa qué función aporta cada una.',
        observe: 'Sin máscara aparece el cobre dorado sobre FR4; sin serigrafía desaparecen los nombres y el signo (+) de D1.',
      },
      {
        title: 'Paso 2: Trazar pistas y verificar paquete Gerber',
        instruction: 'En tu herramienta CAD traza pistas de ≥ 0.40 mm evitando ángulos de 90° cerrados, añade etiquetas claras y exporta las 4 capas.',
        observe: 'El visor confirma que pistas, taladros, máscara y serigrafía están alineados.',
      },
    ],
    diagnostics: [
      {
        check: 'Paquete Gerber completo y legible en visor independiente',
        expected: 'Contiene cobre, máscara, serigrafía, taladros y contorno de placa',
        ifNot: 'Reexportar incluyendo el archivo Excellon de perforaciones (.DRL).',
      },
    ],
    commonErrors: [
      {
        symptom: 'La placa llega sin etiquetas o sin marca de polaridad del LED',
        cause: 'Se colocaron textos en una capa de notas en vez de Silkscreen, o la serigrafía quedó encima de un pad',
        verify: 'Encender solo las capas Silkscreen y Mask en el visor Gerber',
        fix: 'Mover los textos a la capa Silkscreen lejos de las áreas descubiertas de los pads.',
      },
    ],
    adaptations: {
      basic: 'Identificar la función de las 4 capas usando el visor del simulador y anotarlas en una ficha.',
      advanced: 'Agregar un plano de tierra (GND copper pour) y orificios de montaje mecánico M3 en las esquinas.',
      inclusive: 'Alternar capas con alto contraste en pantalla ampliada.',
      unplugged: 'Construir con acetatos transparentes superpuestos (1 acetato por cada capa: taladros, cobre, máscara, serigrafía).',
    },
    reflectionQuestions: [
      '¿Qué consecuencias prácticas tendría enviar a fábrica un paquete Gerber sin el archivo de taladros?',
      '¿Por qué la serigrafía bien ubicada ahorra errores al momento de soldar?',
    ],
    evidences: [
      { name: 'Paquete Gerber y lista de verificación', description: 'Captura de capas alineadas y reporte limpio', instrument: 'Rúbrica de diseño PCB' },
    ],
    evaluationCriteria: 'Explica la función de cada capa Gerber y valida un paquete completo sin errores de alineación ni de polaridad.',
  },
  {
    stageNumber: 16,
    id: 'desafio-segunda-version',
    fileName: '03. El desafío de la segunda versión.md',
    repoPath:
      '01. Bloques Temáticos/03. Electrónica Maker/08. Prácticas Guiadas/03. Secundaria/02. Nivel 2 - Innovation Lab/03. El desafío de la segunda versión.md',
    title: 'El desafío de la segunda versión',
    level: 'Innovation Lab',
    grades: '10.º y 11.º',
    duration: '2 sesiones de 50 minutos',
    modality: 'Revisión entre pares, DRC y control de versiones (v1 vs v2)',
    positionInPath: 'Cierre de Innovation Lab',
    prepPractice: 'Del prototipo a mi primera PCB (02. Del prototipo a mi primera PCB.md)',
    nextPractice: 'Proyecto integrador del bloque o transición a Microcontroladores',
    learningOutcome:
      'Ejecutar una verificación de reglas de diseño (DRC) y revisión entre pares sobre una PCB v1 para corregir fallos de separación, ancho de pista y documentación hacia una v2 funcional.',
    prerequisites: 'Diseño de primera PCB y exportación Gerber.',
    pnftLink: 'Pendiente de referencia oficial; consultar 04. Alineación con el PNFT.md.',
    mission:
      'Actuar como equipo de revisión técnica para auditar una placa v1 con errores ocultos, documentar todos los hallazgos y liberar la versión v2 aprobada para producción.',
    missionQuestions: [
      '¿Qué riesgos eléctricos y de fabricación atrapa automáticamente el DRC antes de gastar dinero en placas?',
      '¿Por qué los equipos de ingeniería conservan un historial claro de cambios entre v1 y v2?',
    ],
    inspiration:
      'En la industria electrónica casi ninguna primera revisión sale perfecta: revisar entre pares ahorra semanas y placas dañadas.',
    topics: [
      { name: 'Reglas DRC y Control de Versiones', docPath: '../../../05. Introducción a PCB/03. Capas Gerber y DRC.md' },
    ],
    materials: [
      { name: 'Proyecto PCB v1 para auditar (en CAD o simulador Módulo 07)', qty: '1', scope: 'Por equipo', notes: 'Con errores sembrados' },
      { name: 'Lista de verificación DRC y revisión entre pares', qty: '1', scope: 'Por equipo', notes: 'Registro v1 → v2' },
    ],
    substitutes: 'Auditoría interactiva completa en el Módulo 07 comparando «Versión 1 (con fallos DRC)» frente a «Versión 2 (corregida)».',
    safety: 'Validar siempre reglas de separación eléctrica antes de fabricar o energizar prototipos revisados.',
    teacherPrep: 'Fomentar revisión constructiva entre parejas de equipos intercambiando sus diseños.',
    predictions: [
      {
        prompt: 'Si dos pistas quedan a menos de 0.20 mm o cruzan cerca de un pad de otra red, ¿qué detecta el DRC?',
        expectedReason: 'Reporta una violación de separación mínima (clearance) por riesgo de cortocircuito en fabricación.',
      },
    ],
    simulatorPreset: {
      moduleId: 'pcb-soldering',
      label: 'Auditar fallos DRC en Versión 1 vs Versión 2',
      pcbViewMode: 'gerber-drc',
      pcbRevision: 'v1-flawed',
      pcbLayers: ['copper', 'mask', 'silkscreen', 'drill'],
    },
    simulationVariables: [
      'Revisión de placa (Versión 1 con fallos DRC vs. Versión 2 corregida)',
      'Visibilidad de capas Gerber para aislar el origen de cada error',
    ],
    simulationObservations: [
      'Los 3 errores DRC reportados en v1 (cruce < 0.20 mm, pista fina de 0.15 mm, falta marca + en D1)',
      'Resolución limpia de rutas, grosor 0.40 mm y serigrafía completa en v2',
    ],
    simulationLimits: 'El simulador preestablece un caso didáctico de 3 fallos típicos; un motor DRC completo permite configurar decenas de reglas del fabricante.',
    steps: [
      {
        title: 'Paso 1: Auditar la Versión 1 en el simulador',
        instruction: 'Abre el Módulo 07 en «Capas Gerber y DRC · Versión 1» y lee los 3 errores DRC señalados sobre la placa.',
        observe: 'Hay un cruce peligroso entre VCC y GND, pistas demasiado delgadas y falta indicación de polaridad en D1.',
      },
      {
        title: 'Paso 2: Comparar las correcciones en Versión 2',
        instruction: 'Cambia a «Versión 2 (corregida)» y verifica cómo se corrigió cada uno de los tres hallazgos.',
        observe: 'Se separó el retorno GND, se engrosaron las pistas y apareció «(+ arriba)» en la serigrafía.',
      },
      {
        title: 'Paso 3: Revisar entre pares un diseño real o propio',
        instruction: 'Intercambia diseños con otro equipo, corre el DRC y redacta la bitácora de cambios v1 → v2.',
        observe: 'Registro claro de qué fallaba, cómo se corrigió y fecha de liberación v2.',
      },
    ],
    diagnostics: [
      {
        check: 'Cero errores y cero advertencias críticas al ejecutar el DRC final',
        expected: 'Reporte limpio («DRC aprobado · Gerber listo»)',
        ifNot: 'Atender primero errores de separación (clearance) y conexiones faltantes (unrouted nets).',
      },
    ],
    commonErrors: [
      {
        symptom: 'Ignorar una advertencia de serigrafía o pista fina pensando que no importa',
        cause: 'Subestimar las tolerancias de fabricación o el ensamblaje manual posterior',
        verify: 'Contrastar cada regla del DRC contra las especificaciones del fabricante',
        fix: 'Ajustar el ancho de pista y limpiar la serigrafía antes de cerrar la v2.',
      },
    ],
    adaptations: {
      basic: 'Identificar y documentar los 3 defectos de v1 en el simulador.',
      advanced: 'Aplicar reglas estrictas de fabricante (pista ≥ 0.25 mm, clearance ≥ 0.25 mm, taladro ≥ 0.8 mm) en un proyecto de KiCad.',
      inclusive: 'Uso de checklist enumerada para auditar paso a paso sin omitir capas.',
      unplugged: 'Auditoría sobre planos impresos en A4 con lápiz rojo marcando cruces y pistas angostas.',
    },
    reflectionQuestions: [
      '¿Qué error habrías pasado por alto sin la revisión de otro equipo o sin ejecutar el DRC?',
      '¿Cómo mejora el control de versiones (v1, v2) el trabajo colaborativo en ingeniería?',
    ],
    evidences: [
      { name: 'Informe de auditoría v1 y liberación v2', description: 'Lista de hallazgos corregidos y bitácora de versión', instrument: 'Rúbrica de diseño y revisión entre pares' },
    ],
    evaluationCriteria: 'Detecta violaciones de diseño mediante DRC, aplica correcciones justificadas y documenta la evolución entre v1 y v2.',
  },
];
