export type ModuleId =
  | 'ohms-law'
  | 'led-resistor'
  | 'pull-resistors'
  | 'sensors'
  | 'protoboard'
  | 'multimeter'
  | 'pcb-soldering';

export interface OhmsLawResult {
  voltage: number;
  resistance: number;
  currentAmps: number;
  currentMa: number;
  powerWatts: number;
  flowDurationSec: number;
  loadLevel: 'idle' | 'nominal' | 'elevated' | 'high';
}

export function calculateOhmsLaw(voltage: number, resistance: number): OhmsLawResult {
  const safeR = Math.max(1, resistance);
  const safeV = Math.max(0, voltage);
  const currentAmps = safeV / safeR;
  const currentMa = currentAmps * 1000;
  const powerWatts = safeV * currentAmps;

  // Map current (0..120mA) to CSS animation duration (3.6s slow -> 0.35s fast)
  const flowDurationSec =
    currentMa <= 0.1
      ? 0
      : Number(Math.max(0.35, Math.min(3.6, 24 / Math.max(6, currentMa))).toFixed(2));

  let loadLevel: OhmsLawResult['loadLevel'] = 'nominal';
  if (currentMa < 0.5) loadLevel = 'idle';
  else if (currentMa > 60) loadLevel = 'high';
  else if (currentMa > 30) loadLevel = 'elevated';

  return {
    voltage: safeV,
    resistance: safeR,
    currentAmps,
    currentMa,
    powerWatts,
    flowDurationSec,
    loadLevel,
  };
}

export type LedColor = 'red' | 'green' | 'yellow' | 'blue' | 'white';

export const LED_SPECS: Record<
  LedColor,
  { label: string; vf: number; hex: string; glowHex: string }
> = {
  red: { label: 'Rojo', vf: 2.0, hex: '#EF4444', glowHex: '#FCA5A5' },
  yellow: { label: 'Amarillo', vf: 2.1, hex: '#EAB308', glowHex: '#FDE047' },
  green: { label: 'Verde', vf: 2.2, hex: '#10B981', glowHex: '#6EE7B7' },
  blue: { label: 'Azul', vf: 3.2, hex: '#0EA5E9', glowHex: '#7DD3FC' },
  white: { label: 'Blanco', vf: 3.2, hex: '#F8FAFC', glowHex: '#E2E8F0' },
};

export interface LedCircuitInput {
  supplyVoltage: number;
  resistance: number;
  ledColor: LedColor;
  polarity: 'forward' | 'reverse';
  isBurnedOut: boolean;
}

export interface LedCircuitResult {
  vf: number;
  currentMa: number;
  resistorDropV: number;
  brightness: number;
  status: 'nominal' | 'dim' | 'warning' | 'overload' | 'reverse' | 'insufficient' | 'burned';
  statusLabel: string;
}

export function calculateLedCircuit(input: LedCircuitInput): LedCircuitResult {
  const { supplyVoltage, resistance, ledColor, polarity, isBurnedOut } = input;
  const spec = LED_SPECS[ledColor];
  const vf = spec.vf;
  const safeR = Math.max(1, resistance);

  if (isBurnedOut) {
    return {
      vf,
      currentMa: 0,
      resistorDropV: 0,
      brightness: 0,
      status: 'burned',
      statusLabel: 'LED quemado por exceso de corriente',
    };
  }

  if (polarity === 'reverse') {
    return {
      vf,
      currentMa: 0,
      resistorDropV: 0,
      brightness: 0,
      status: 'reverse',
      statusLabel: 'Bloqueado · Polaridad invertida',
    };
  }

  if (supplyVoltage <= vf) {
    return {
      vf,
      currentMa: 0,
      resistorDropV: 0,
      brightness: 0,
      status: 'insufficient',
      statusLabel: `Voltaje insuficiente (requiere > ${vf.toFixed(1)} V)`,
    };
  }

  const resistorDropV = supplyVoltage - vf;
  const currentMa = (resistorDropV / safeR) * 1000;
  const brightness = Math.min(1, Math.max(0.08, currentMa / 20));

  if (currentMa > 35) {
    return {
      vf,
      currentMa,
      resistorDropV,
      brightness: 0,
      status: 'overload',
      statusLabel: 'Sobrecarga crítica (> 35 mA) · LED quemado',
    };
  }

  if (currentMa > 22) {
    return {
      vf,
      currentMa,
      resistorDropV,
      brightness: 1,
      status: 'warning',
      statusLabel: 'Corriente elevada (> 22 mA) · Riesgo de daño',
    };
  }

  if (currentMa < 2) {
    return {
      vf,
      currentMa,
      resistorDropV,
      brightness: 0.15,
      status: 'dim',
      statusLabel: 'Brillo tenue · Corriente baja',
    };
  }

  return {
    vf,
    currentMa,
    resistorDropV,
    brightness,
    status: 'nominal',
    statusLabel: 'Operación segura · Brillo óptimo',
  };
}

export interface ResistorColorBand {
  name: string;
  hex: string;
}

const DIGIT_COLORS: ResistorColorBand[] = [
  { name: 'Negro', hex: '#1E293B' },
  { name: 'Marrón', hex: '#78350F' },
  { name: 'Rojo', hex: '#DC2626' },
  { name: 'Naranja', hex: '#EA580C' },
  { name: 'Amarillo', hex: '#EAB308' },
  { name: 'Verde', hex: '#16A34A' },
  { name: 'Azul', hex: '#2563EB' },
  { name: 'Violeta', hex: '#7C3AED' },
  { name: 'Gris', hex: '#64748B' },
  { name: 'Blanco', hex: '#F8FAFC' },
];

export function getResistorColorBands(ohms: number): [
  ResistorColorBand,
  ResistorColorBand,
  ResistorColorBand,
  ResistorColorBand,
] {
  const safeOhms = Math.max(10, Math.round(ohms));
  const str = String(safeOhms);
  const d1 = Number(str[0]);
  const d2 = str.length > 1 ? Number(str[1]) : 0;
  const multiplierExp = Math.max(0, Math.min(6, str.length - 2));

  return [
    DIGIT_COLORS[d1] ?? DIGIT_COLORS[1],
    DIGIT_COLORS[d2] ?? DIGIT_COLORS[0],
    DIGIT_COLORS[multiplierExp] ?? DIGIT_COLORS[0],
    { name: 'Dorado (±5%)', hex: '#D97706' },
  ];
}

export type PullMode = 'switch' | 'pushbutton' | 'pull-down' | 'pull-up';

export interface PullCircuitResult {
  mode: PullMode;
  isPressed: boolean;
  nodeState: 'HIGH' | 'LOW' | 'FLOATING';
  nodeVoltage: number | null;
  ledOn: boolean;
  currentMa: number;
  statusLabel: string;
  explanation: string;
}

export function calculatePullCircuit(
  mode: PullMode,
  isPressed: boolean,
  supplyVoltage = 5
): PullCircuitResult {
  if (mode === 'switch') {
    return isPressed
      ? {
          mode,
          isPressed,
          nodeState: 'HIGH',
          nodeVoltage: supplyVoltage,
          ledOn: true,
          currentMa: ((supplyVoltage - 2.0) / 220) * 1000,
          statusLabel: 'Interruptor cerrado · Circuito activo',
          explanation:
            'El switch mantiene el camino cerrado de forma fija hasta que vuelvas a cambiar su posición.',
        }
      : {
          mode,
          isPressed,
          nodeState: 'LOW',
          nodeVoltage: 0,
          ledOn: false,
          currentMa: 0,
          statusLabel: 'Interruptor abierto · Circuito detenido',
          explanation:
            'Al abrir el switch se corta el camino eléctrico y la corriente deja de circular.',
        };
  }

  if (mode === 'pushbutton') {
    return isPressed
      ? {
          mode,
          isPressed,
          nodeState: 'HIGH',
          nodeVoltage: supplyVoltage,
          ledOn: true,
          currentMa: ((supplyVoltage - 2.0) / 220) * 1000,
          statusLabel: 'HIGH (5.0 V) · Pulsador presionado',
          explanation:
            'Mientras mantienes el pulsador presionado, la señal está conectada directamente a 5 V.',
        }
      : {
          mode,
          isPressed,
          nodeState: 'FLOATING',
          nodeVoltage: null,
          ledOn: false,
          currentMa: 0,
          statusLabel: 'Señal flotante · Estado indefinido',
          explanation:
            'Sin resistencia pull-up o pull-down, el cable queda "al aire" como una puerta entreabierta: el circuito capta ruido eléctrico.',
        };
  }

  if (mode === 'pull-down') {
    return isPressed
      ? {
          mode,
          isPressed,
          nodeState: 'HIGH',
          nodeVoltage: supplyVoltage,
          ledOn: true,
          currentMa: (supplyVoltage / 10000) * 1000,
          statusLabel: `HIGH (${supplyVoltage.toFixed(1)} V) · Botón presionado`,
          explanation:
            'Al presionar el pulsador, el voltaje de 5 V gana el camino directo y la salida sube a HIGH.',
        }
      : {
          mode,
          isPressed,
          nodeState: 'LOW',
          nodeVoltage: 0,
          ledOn: false,
          currentMa: 0,
          statusLabel: 'LOW estable (0.0 V) · Pull-Down a GND',
          explanation:
            'Cuando nadie presiona el botón, la resistencia de 10 kΩ "jala" la señal suavemente hacia 0 V (GND) para evitar lecturas falsas.',
        };
  }

  // pull-up
  return isPressed
    ? {
        mode,
        isPressed,
        nodeState: 'LOW',
        nodeVoltage: 0,
        ledOn: false,
        currentMa: (supplyVoltage / 10000) * 1000,
        statusLabel: 'LOW (0.0 V) · Conectado a GND al presionar',
        explanation:
          'Al presionar el botón, el nodo se conecta directo a tierra (0 V). El LED se apaga y la señal pasa a LOW.',
      }
    : {
        mode,
        isPressed,
        nodeState: 'HIGH',
        nodeVoltage: supplyVoltage,
        ledOn: true,
        currentMa: 0.5,
        statusLabel: `HIGH estable (${supplyVoltage.toFixed(1)} V) · Pull-Up a VCC`,
        explanation:
          'En reposo, la resistencia pull-up de 10 kΩ mantiene la señal fija en HIGH (5 V) y el LED encendido por defecto.',
      };
}

export interface LdrResult {
  lightPercent: number;
  ldrOhms: number;
  outputVoltage: number;
  ledOn: boolean;
  ledBrightness: number;
  conditionLabel: string;
}

export function calculateLdrCircuit(
  lightPercent: number,
  supplyVoltage = 5,
  fixedResistor = 10000
): LdrResult {
  const clamped = Math.max(0, Math.min(100, lightPercent));
  // Smooth exponential model: 0% -> ~100kΩ, 50% -> ~7kΩ, 100% -> ~500Ω
  const ldrOhms = Math.round(100000 * Math.exp(-0.053 * clamped));
  const outputVoltage = supplyVoltage * (fixedResistor / (ldrOhms + fixedResistor));
  const ledOn = outputVoltage >= 2.0;
  const ledBrightness = ledOn ? Math.min(1, (outputVoltage - 1.8) / (supplyVoltage - 1.8)) : 0;

  let conditionLabel = 'Iluminación moderada';
  if (clamped < 20) conditionLabel = 'Oscuridad · Resistencia muy alta';
  else if (clamped < 45) conditionLabel = 'Sombra · Resistencia elevada';
  else if (clamped >= 75) conditionLabel = 'Luz intensa · Resistencia baja';

  return {
    lightPercent: clamped,
    ldrOhms,
    outputVoltage,
    ledOn,
    ledBrightness,
    conditionLabel,
  };
}

export interface Tmp36Result {
  tempCelsius: number;
  outputVoltage: number;
  outputMillivolts: number;
  thermalLabel: string;
}

export function calculateTmp36Circuit(
  tempCelsius: number,
  supplyVoltage = 5
): Tmp36Result {
  const clampedTemp = Math.max(-40, Math.min(125, tempCelsius));
  // TMP36 standard transfer function: Vout = 0.5V + 10mV/°C * T
  const rawVoltage = 0.5 + 0.01 * clampedTemp;
  const outputVoltage = Math.max(0, Math.min(supplyVoltage, rawVoltage));
  const outputMillivolts = Math.round(outputVoltage * 1000);

  let thermalLabel = 'Temperatura ambiente';
  if (clampedTemp < 10) thermalLabel = 'Frío · Señal baja (< 0.60 V)';
  else if (clampedTemp >= 45) thermalLabel = 'Calor elevado · Señal alta';
  else if (clampedTemp >= 30) thermalLabel = 'Cálido · Señal en aumento';

  return {
    tempCelsius: clampedTemp,
    outputVoltage,
    outputMillivolts,
    thermalLabel,
  };
}

export type ProtoboardZone = 'TP' | 'TN' | 'TOP' | 'BOTTOM' | 'BP' | 'BN';

export interface ProtoboardHole {
  zone: ProtoboardZone;
  row: string; // 'TP', 'TN', 'A'..'E', 'F'..'J', 'BP', 'BN'
  col: number; // 1..30 (or 1..25 for rails)
}

export function getProtoboardHoleId(hole: ProtoboardHole): string {
  return `${hole.row}${hole.col}`;
}

export function getProtoboardConnectedGroup(hole: ProtoboardHole): string[] {
  if (hole.zone === 'TP' || hole.zone === 'TN' || hole.zone === 'BP' || hole.zone === 'BN') {
    const ids: string[] = [];
    for (let c = 1; c <= 25; c++) {
      ids.push(`${hole.row}${c}`);
    }
    return ids;
  }

  if (hole.zone === 'TOP') {
    return ['A', 'B', 'C', 'D', 'E'].map((r) => `${r}${hole.col}`);
  }

  return ['F', 'G', 'H', 'I', 'J'].map((r) => `${r}${hole.col}`);
}

export function areProtoboardHolesConnected(a: ProtoboardHole, b: ProtoboardHole): boolean {
  if (a.zone !== b.zone) return false;
  if (a.zone === 'TOP' || a.zone === 'BOTTOM') {
    return a.col === b.col;
  }
  return true;
}

export type MultimeterMode = 'voltage' | 'resistance' | 'current' | 'continuity';
export type DiagnosticScenario = 'healthy' | 'broken-wire' | 'reversed-led' | 'short-circuit';
export type CircuitNodeId = 'VCC' | 'N1' | 'N2' | 'GND';

export interface MultimeterMeasurement {
  display: string;
  unit: string;
  continuityBeep: boolean;
  status: 'nominal' | 'open' | 'fault';
  explanation: string;
}

export const DIAGNOSTIC_SCENARIO_META: Record<
  DiagnosticScenario,
  { title: string; summary: string; ledLit: boolean }
> = {
  healthy: {
    title: 'Circuito sano',
    summary: 'Fuente de 5 V, resistencia de 330 Ω y LED en polaridad directa.',
    ledLit: true,
  },
  'broken-wire': {
    title: 'Cable roto (circuito abierto)',
    summary: 'El cable entre la salida del LED (N2) y GND está interrumpido.',
    ledLit: false,
  },
  'reversed-led': {
    title: 'LED conectado al revés',
    summary: 'El cátodo está hacia la resistencia y bloquea el paso de corriente.',
    ledLit: false,
  },
  'short-circuit': {
    title: 'Cortocircuito en protoboard',
    summary: 'La entrada N1 quedó puenteada directamente a GND (0 Ω), saltándose el LED.',
    ledLit: false,
  },
};

const NODE_VOLTAGES: Record<DiagnosticScenario, Record<CircuitNodeId, number | null>> = {
  healthy: { VCC: 5.0, N1: 2.0, N2: 0.0, GND: 0.0 },
  'broken-wire': { VCC: 5.0, N1: 5.0, N2: 5.0, GND: 0.0 },
  'reversed-led': { VCC: 5.0, N1: 5.0, N2: 0.0, GND: 0.0 },
  'short-circuit': { VCC: 5.0, N1: 0.0, N2: 0.0, GND: 0.0 },
};

export function measureMultimeter(
  scenario: DiagnosticScenario,
  mode: MultimeterMode,
  redProbe: CircuitNodeId,
  blackProbe: CircuitNodeId
): MultimeterMeasurement {
  if (redProbe === blackProbe) {
    if (mode === 'continuity') {
      return {
        display: '0.0',
        unit: 'Ω · Pitido',
        continuityBeep: true,
        status: 'nominal',
        explanation: 'Ambas puntas tocan el mismo punto eléctrico: continuidad directa.',
      };
    }
    return {
      display: mode === 'resistance' ? '0.0' : '0.00',
      unit: mode === 'voltage' ? 'V' : mode === 'resistance' ? 'Ω' : 'mA',
      continuityBeep: false,
      status: 'nominal',
      explanation: 'Ambas puntas están en el mismo nodo: la diferencia es cero.',
    };
  }

  if (mode === 'voltage') {
    const vRed = NODE_VOLTAGES[scenario][redProbe];
    const vBlack = NODE_VOLTAGES[scenario][blackProbe];
    if (vRed === null || vBlack === null) {
      return {
        display: 'OL',
        unit: 'V',
        continuityBeep: false,
        status: 'open',
        explanation: 'No hay referencia estable entre estos nodos.',
      };
    }
    const diff = vRed - vBlack;
    let explanation = 'Diferencia de potencial medida entre la punta roja y la negra.';
    if (scenario === 'broken-wire' && redProbe === 'N2' && blackProbe === 'GND') {
      explanation =
        '¡Pista clave! Hay 5.00 V entre N2 y GND porque el cable está abierto y el voltaje queda acumulado ahí.';
    } else if (scenario === 'short-circuit' && redProbe === 'N1' && blackProbe === 'GND') {
      explanation = 'Lectura de 0.00 V en N1 confirma que N1 está unido a tierra por un corto.';
    }
    return {
      display: diff.toFixed(2),
      unit: 'V',
      continuityBeep: false,
      status: scenario === 'short-circuit' ? 'fault' : 'nominal',
      explanation,
    };
  }

  if (mode === 'continuity') {
    const pair = [redProbe, blackProbe].sort().join('-');
    if (pair === 'GND-N2') {
      if (scenario === 'broken-wire') {
        return {
          display: 'OL',
          unit: 'Sin continuidad',
          continuityBeep: false,
          status: 'open',
          explanation: 'El multímetro NO pita: el camino entre N2 y GND está roto.',
        };
      }
      return {
        display: '0.2',
        unit: 'Ω · Pitido',
        continuityBeep: true,
        status: 'nominal',
        explanation: '¡Pitido continuo! El cable entre N2 y GND conduce correctamente.',
      };
    }

    if (pair === 'GND-N1' && scenario === 'short-circuit') {
      return {
        display: '0.1',
        unit: 'Ω · Pitido',
        continuityBeep: true,
        status: 'fault',
        explanation: '¡Alerta de corto! Hay continuidad directa (0.1 Ω) entre N1 y GND.',
      };
    }

    if (pair === 'N1-N2' && scenario === 'reversed-led') {
      return {
        display: 'OL',
        unit: 'Sin continuidad',
        continuityBeep: false,
        status: 'open',
        explanation: 'El LED está al revés o actúa como diodo abierto: no hay continuidad directa.',
      };
    }

    return {
      display: 'OL',
      unit: 'Sin continuidad',
      continuityBeep: false,
      status: 'open',
      explanation: 'Entre estos dos puntos hay un componente resistivo o semiconductor que impide el pitido directo.',
    };
  }

  if (mode === 'resistance') {
    const pair = [redProbe, blackProbe].sort().join('-');
    if (pair === 'N1-VCC') {
      return {
        display: '330',
        unit: 'Ω',
        continuityBeep: false,
        status: 'nominal',
        explanation: 'Resistencia limitadora medida entre VCC y N1: 330 Ω nominales.',
      };
    }
    if (pair === 'GND-N2') {
      return scenario === 'broken-wire'
        ? {
            display: 'OL',
            unit: 'Ω',
            continuityBeep: false,
            status: 'open',
            explanation: 'Resistencia infinita (OL): el conductor hacia GND está cortado.',
          }
        : {
            display: '0.2',
            unit: 'Ω',
            continuityBeep: false,
            status: 'nominal',
            explanation: 'Resistencia muy baja de un cable sano.',
          };
    }
    if (pair === 'GND-N1' && scenario === 'short-circuit') {
      return {
        display: '0.1',
        unit: 'Ω',
        continuityBeep: false,
        status: 'fault',
        explanation: 'Un cortocircuito reduce la resistencia entre N1 y GND casi a 0 Ω.',
      };
    }
    return {
      display: 'OL',
      unit: 'Ω',
      continuityBeep: false,
      status: 'open',
      explanation: 'Coloca las puntas directamente en los extremos de la resistencia (VCC y N1) o del cable (N2 y GND).',
    };
  }

  // mode === 'current'
  if (scenario === 'healthy') {
    return {
      display: '9.1',
      unit: 'mA',
      continuityBeep: false,
      status: 'nominal',
      explanation: 'Circula una corriente segura de (5.0 V - 2.0 V) ÷ 330 Ω = 9.1 mA por la malla.',
    };
  }
  if (scenario === 'short-circuit') {
    return {
      display: '15.2',
      unit: 'mA',
      continuityBeep: false,
      status: 'fault',
      explanation: 'La corriente sube a 5.0 V ÷ 330 Ω = 15.2 mA y se desvía por el corto sin pasar por el LED.',
    };
  }
  return {
    display: '0.0',
    unit: 'mA',
    continuityBeep: false,
    status: 'open',
    explanation: 'Al estar el circuito abierto o el LED invertido, no circula corriente (0.0 mA).',
  };
}

export type TestMaterialId =
  | 'copper'
  | 'aluminum'
  | 'graphite'
  | 'wood'
  | 'plastic'
  | 'eraser';

export interface MaterialBridgeSpec {
  id: TestMaterialId;
  name: string;
  category: 'conductor' | 'semiconductor' | 'insulator';
  categoryLabel: string;
  resistanceOhms: number | null; // null = infinite insulator
  colorHex: string;
  note: string;
}

export const TEST_MATERIALS: Record<TestMaterialId, MaterialBridgeSpec> = {
  copper: {
    id: 'copper',
    name: 'Cinta o cable de cobre',
    category: 'conductor',
    categoryLabel: 'Conductor excelente',
    resistanceOhms: 0.1,
    colorHex: '#D97706',
    note: 'Los metales como el cobre tienen electrones libres que dejan pasar la corriente casi sin oposición.',
  },
  aluminum: {
    id: 'aluminum',
    name: 'Papel aluminio',
    category: 'conductor',
    categoryLabel: 'Conductor',
    resistanceOhms: 0.3,
    colorHex: '#94A3B8',
    note: 'El aluminio conduce muy bien la electricidad y permite cerrar el puente para encender el LED.',
  },
  graphite: {
    id: 'graphite',
    name: 'Mina de lápiz (grafito)',
    category: 'semiconductor',
    categoryLabel: 'Conductor moderado',
    resistanceOhms: 420,
    colorHex: '#334155',
    note: 'El grafito conduce, pero presenta mayor resistencia que un metal, por lo que el LED enciende más tenue.',
  },
  wood: {
    id: 'wood',
    name: 'Paleta de madera seca',
    category: 'insulator',
    categoryLabel: 'Aislante',
    resistanceOhms: null,
    colorHex: '#CA8A04',
    note: 'La madera seca bloquea el paso de electrones; el circuito permanece abierto.',
  },
  plastic: {
    id: 'plastic',
    name: 'Regla de plástico',
    category: 'insulator',
    categoryLabel: 'Aislante',
    resistanceOhms: null,
    colorHex: '#38BDF8',
    note: 'El plástico no conduce electricidad y por eso recubre los cables para protegernos.',
  },
  eraser: {
    id: 'eraser',
    name: 'Borrador de goma',
    category: 'insulator',
    categoryLabel: 'Aislante',
    resistanceOhms: null,
    colorHex: '#F472B6',
    note: 'La goma impide por completo el paso de corriente eléctrica.',
  },
};

export interface MaterialBridgeResult {
  material: MaterialBridgeSpec;
  ledOn: boolean;
  currentMa: number;
  brightness: number;
}

export function evaluateMaterialBridge(
  materialId: TestMaterialId,
  supplyVoltage = 5.0
): MaterialBridgeResult {
  const material = TEST_MATERIALS[materialId];
  if (material.resistanceOhms === null) {
    return { material, ledOn: false, currentMa: 0, brightness: 0 };
  }
  const totalR = 220 + material.resistanceOhms;
  const vf = 2.0;
  if (supplyVoltage <= vf) {
    return { material, ledOn: false, currentMa: 0, brightness: 0 };
  }
  const currentMa = ((supplyVoltage - vf) / totalR) * 1000;
  const brightness = Math.min(1, Math.max(0.2, currentMa / 15));
  return { material, ledOn: currentMa > 0.5, currentMa, brightness };
}

export type PcbViewMode = 'representations' | 'gerber-drc' | 'tht-soldering';
export type PcbRevision = 'v1-flawed' | 'v2-fixed';
export type GerberLayer = 'copper' | 'mask' | 'silkscreen' | 'drill';
export type SolderJointQuality = 'good' | 'cold' | 'bridge' | 'insufficient';

export interface PcbEvaluationInput {
  revision: PcbRevision;
  activeLayers: GerberLayer[];
  solderJoint: SolderJointQuality;
}

export interface PcbEvaluationResult {
  drcErrors: string[];
  drcPassed: boolean;
  gerberReady: boolean;
  missingLayers: GerberLayer[];
  solderLabel: string;
  solderStatus: 'nominal' | 'warning' | 'fault';
  solderExplanation: string;
}

export function evaluatePcbDesign(input: PcbEvaluationInput): PcbEvaluationResult {
  const drcErrors =
    input.revision === 'v1-flawed'
      ? [
          'Cruce sin separación entre pista VCC y pad de GND (< 0.20 mm)',
          'Ancho de pista de potencia demasiado fino (0.15 mm; recomendado ≥ 0.40 mm)',
          'Falta marca de polaridad (+) en serigrafía de D1',
        ]
      : [];

  const required: GerberLayer[] = ['copper', 'mask', 'silkscreen', 'drill'];
  const missingLayers = required.filter((l) => !input.activeLayers.includes(l));

  const solderMap: Record<
    SolderJointQuality,
    { label: string; status: 'nominal' | 'warning' | 'fault'; explanation: string }
  > = {
    good: {
      label: 'Junta THT correcta (cono limpio)',
      status: 'nominal',
      explanation:
        'El cautín calentó pad y patita por igual (2–3 s): el estaño forma un cono brillante sin exceso ni huecos.',
    },
    cold: {
      label: 'Junta fría (opaca y quebradiza)',
      status: 'warning',
      explanation:
        'Se movió la patita o faltó temperatura: el contacto es inestable y puede fallar con vibraciones.',
    },
    bridge: {
      label: 'Puente de estaño (cortocircuito)',
      status: 'fault',
      explanation:
        'Demasiado estaño unió dos pads vecinos en la PCB; requiere malla desoldadora para limpiar el exceso.',
    },
    insufficient: {
      label: 'Estaño insuficiente (sin mojar el pad)',
      status: 'warning',
      explanation:
        'El estaño se quedó solo en la patita sin adherirse al anillo de cobre; no garantiza continuidad.',
    },
  };

  const s = solderMap[input.solderJoint];

  return {
    drcErrors,
    drcPassed: drcErrors.length === 0,
    gerberReady: drcErrors.length === 0 && missingLayers.length === 0,
    missingLayers,
    solderLabel: s.label,
    solderStatus: s.status,
    solderExplanation: s.explanation,
  };
}

