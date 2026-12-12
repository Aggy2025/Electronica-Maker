import type { ModuleId } from '../sim/electronics';

export interface ModuleMeta {
  id: ModuleId;
  index: string;
  shortTitle: string;
  title: string;
  blockName: string;
  keyIdea: string;
  analogy: string;
  formula?: string;
  presenterTips: string[];
}

export const CURRICULUM_MODULES: ModuleMeta[] = [
  {
    id: 'ohms-law',
    index: '01',
    shortTitle: 'Ley de Ohm',
    title: 'Voltaje, Corriente y Resistencia',
    blockName: '01. Fundamentos de Electrónica',
    keyIdea:
      'La corriente que circula por un circuito aumenta si subes el voltaje y disminuye si aumentas la resistencia.',
    analogy:
      'Imagina agua en una tubería: el voltaje es la presión que empuja, la resistencia es qué tan estrecha es la llave y la corriente es el caudal de agua que pasa.',
    formula: 'V = I × R   ·   I = V ÷ R   ·   R = V ÷ I',
    presenterTips: [
      'Sube el voltaje a 9 V manteniendo 300 Ω para mostrar cómo el caudal de electrones se acelera de inmediato.',
      'Activa la vista de Analogía Hidráulica para conectar la fórmula matemática con algo visible.',
      'Haz clic en el Triángulo de Ohm para ocultar la variable que quieres despejar en clase.',
    ],
  },
  {
    id: 'led-resistor',
    index: '02',
    shortTitle: 'LED y Resistencia',
    title: 'LED, Polaridad y Resistencia Limitadora',
    blockName: '02. Circuitos Simples',
    keyIdea:
      'Un LED solo enciende si la corriente entra por su pata larga (ánodo +) y sale por la corta (cátodo −), protegida por una resistencia.',
    analogy:
      'El LED es como una puerta de una sola vía con un bombillo delicado: si abres el paso sin freno (sin resistencia), el exceso de corriente lo quema.',
    formula: 'I_LED = (V_fuente − V_LED) ÷ R',
    presenterTips: [
      'Usa "Invertir polaridad" para demostrar por qué al conectar el LED al revés no pasa corriente.',
      'Baja la resistencia a 47 Ω con 9 V para mostrar en vivo por qué se quema un LED sin protección.',
      'Observa las bandas de colores de la resistencia cambiando en tiempo real al mover el deslizador.',
    ],
  },
  {
    id: 'pull-resistors',
    index: '03',
    shortTitle: 'Pull-Up / Pull-Down',
    title: 'Pulsador, Switch y Pull-Up / Pull-Down',
    blockName: '02. Circuitos Simples',
    keyIdea:
      'Un pulsador sin resistencia de referencia deja la señal "colgando" al soltarlo; las resistencias pull-up y pull-down fijan un estado claro (HIGH o LOW).',
    analogy:
      'Sin pull-up o pull-down, el pin es como una puerta entreabierta que no sabes si está abierta o cerrada. La resistencia es un resorte suave que la mantiene definida.',
    formula: 'Pull-Down: Reposo = 0 V (LOW)   ·   Pull-Up: Reposo = 5 V (HIGH)',
    presenterTips: [
      'Empieza en "Pulsador directo" sin presionar para que el grupo vea el estado "Señal flotante".',
      'Cambia a "Pull-Up (10 kΩ)" para replicar el circuito del bloque: LED encendido en reposo y apagado al presionar.',
      'Compara con "Switch" para explicar la diferencia entre un contacto momentáneo y uno fijo.',
    ],
  },
  {
    id: 'sensors',
    index: '04',
    shortTitle: 'Sensores',
    title: 'Fotoresistor (LDR) y Sensor TMP36',
    blockName: '02. Circuitos Simples',
    keyIdea:
      'Los sensores captan una magnitud física del entorno (luz o calor) y la convierten en una variación eléctrica medible.',
    analogy:
      'Son los ojos y la piel del circuito: el LDR cambia su resistencia según cuánta luz recibe, y el TMP36 entrega un voltaje proporcional al calor.',
    formula: 'TMP36: V_out = 0.5 V + (0.01 V/°C × T)',
    presenterTips: [
      'En modo LDR, desliza la luz de 10% a 90% y señala cómo la resistencia cae de decenas de kΩ a cientos de Ω.',
      'En modo TMP36, lleva la temperatura a 25 °C para comprobar la lectura clásica de 0.75 V (750 mV).',
      'Usa los botones rápidos (Oscuridad, Día soleado, Hielo, Agua tibia) durante una demostración en vivo.',
    ],
  },
  {
    id: 'protoboard',
    index: '05',
    shortTitle: 'Protoboard',
    title: 'Protoboard y Conexiones Internas',
    blockName: '03. Protoboard y Medición',
    keyIdea:
      'El protoboard conecta sus orificios por láminas ocultas: horizontales en los rieles de energía (+/−) y verticales de 5 en 5 en la zona central.',
    analogy:
      'Es un tablero con puentes metálicos escondidos debajo del plástico; la zanja central actúa como un río que separa la parte superior de la inferior.',
    presenterTips: [
      'Activa "Rayos X de pistas" y haz clic en cualquier orificio para iluminar exactamente qué pines comparten conexión.',
      'Muestra el montaje "Circuito LED correcto" vs "Error común: corto en misma fila" para prevenir fallos de laboratorio.',
    ],
  },
  {
    id: 'multimeter',
    index: '06',
    shortTitle: 'Multímetro',
    title: 'Multímetro y Diagnóstico de Continuidad',
    blockName: '03. Protoboard y Medición',
    keyIdea:
      'El multímetro permite medir voltaje en paralelo, resistencia sin energía y probar continuidad (pitido) para localizar cables rotos o cortocircuitos.',
    analogy:
      'Es el estetoscopio del maker: cuando dudas de una conexión, la prueba de continuidad te confirma con un pitido si el camino está completo.',
    presenterTips: [
      'Selecciona el fallo "Cable roto" y coloca las puntas entre N2 y GND en modo Continuidad para mostrar "OL · Sin continuidad".',
      'Cambia a Voltaje (V) en el mismo fallo para explicar por qué los 5 V quedan esperando antes del corte.',
      'Prueba "Cortocircuito" entre N1 y GND para demostrar cómo un corto suena en continuidad con ~0.1 Ω.',
    ],
  },
  {
    id: 'pcb-soldering',
    index: '07',
    shortTitle: 'PCB y Soldadura',
    title: 'Soldadura THT, PCB y Archivos Gerber',
    blockName: '04. Soldadura y 05. PCB',
    keyIdea:
      'Una PCB convierte el prototipo en una placa permanente con pistas de cobre y huellas exactas; antes de fabricarla hay que revisar reglas DRC y capas Gerber.',
    analogy:
      'El protoboard es como armar con bloques reutilizables; la PCB es como construir la casa definitiva usando planos arquitectónicos (esquemático, cobre, máscara y taladros).',
    formula: 'Protoboard → Esquemático → Layout PCB → Revisión DRC → Archivos Gerber',
    presenterTips: [
      'En "Esquemático ↔ PCB", haz clic en R1 o D1 para mostrar cómo un símbolo lógico se transforma en una huella física con perforaciones.',
      'En "Capas Gerber y DRC", compara la Versión 1 (errores de separación y serigrafía) contra la Versión 2 corregida y apaga/enciende capas.',
      'En "Soldadura THT", compara el cono brillante de una junta correcta contra una junta fría o un puente de estaño.',
    ],
  },
];
