export interface PracticeScienceInsight {
  principle: string;
  law: string;
  formula: string;
  explanation: string;
  makerPedagogy: string;
  labPrompt: string;
}

export const PRACTICE_SCIENCE_MAP: Record<number, PracticeScienceInsight> = {
  1: {
    principle: 'Circuito Eléctrico Elemental y Conversión Energética',
    law: 'Lazo cerrado: Conservación de la carga y flujo continuo de electrones',
    formula: 'I > 0 cuando R_total < ∞ y V_fuente > 0',
    explanation:
      'Para que la corriente fluya, los electrones deben salir del polo negativo de la pila, cruzar la carga (LED) emitiendo fotones, y regresar sin interrupción al polo positivo. Cualquier discontinuidad en el papel de aluminio o cinta de cobre detiene instantáneamente el flujo.',
    makerPedagogy:
      'El modelo mental del "lazo continuo" evita que los estudiantes piensen que la electricidad se "consume" como agua en un tubo abierto.',
    labPrompt:
      'Dibuja en tu bitácora la ruta continua que siguen los electrones desde la celda CR2032 hasta el LED. Anota qué sucede al levantar una esquina del papel.',
  },
  2: {
    principle: 'Continuidad Eléctrica y Detección de Falla en Lazo Abierto',
    law: 'Ley de Kirchhoff de Corrientes (KCL) aplicada a nodo único',
    formula: 'R_abierto = ∞ Ω  →  I = V / ∞ = 0 A',
    explanation:
      'El interruptor de clip actúa como puente mecánico. Al abrirse, la resistencia del aire es de cientos de megaohmios, reduciendo la corriente a cero. El puenteo con el clip restablece la baja impedancia del cobre (< 0.1 Ω).',
    makerPedagogy:
      'Aprender a buscar rupturas en la pista enseña pensamiento sistemático de depuración (debugging físico) antes de culpar a los componentes.',
    labPrompt:
      'Mide la resistencia entre los dos extremos del puente con el clip abierto vs cerrado. Registra si la luciérnaga parpadea al mover el clip con las manos.',
  },
  3: {
    principle: 'Física de Semiconductores y Voltajes Umbral por Longitud de Onda',
    law: 'Ecuación de Planck-Einstein: E = h·c / λ y Voltaje Directo (Vf)',
    formula: 'V_f(Rojo ~630nm) ≈ 1.8-2.0V  vs  V_f(Azul ~465nm) ≈ 3.0-3.2V',
    explanation:
      'Los LEDs no son bombillos incandescentes: emiten luz cuando los electrones se recombinan con huecos en la banda de valencia. A menor longitud de onda (azul/blanco), mayor es la energía del fotón requerida y por ende mayor la caída de tensión directa necesaria.',
    makerPedagogy:
      'Comprender por qué un LED rojo enciende con una pila casi descargada pero uno azul no, conecta la química de materiales con la electrónica práctica.',
    labPrompt:
      'Calcula y anota en tu cuaderno la diferencia de voltaje umbral entre el LED rojo y el LED azul usando una batería de 3V. ¿Por qué el azul apenas brilla o no enciende con una pila gastada?',
  },
  4: {
    principle: 'Polarización Directa vs Inversa en la Unión P-N',
    law: 'Ecuación del Diodo de Shockley: I = I_s · (e^(qV/nkT) - 1)',
    formula: 'Directa (+ al ánodo): Conduce  |  Inversa: Bloquea (I ≈ 0)',
    explanation:
      'La unión semiconductora solo permite el paso de portadores mayoritarios en polarización directa. En sentido inverso, la zona de depleción se ensancha impidiendo el paso. La resistencia de 330 Ω limita la corriente por debajo de los 20 mA máximos recomendados para no fundir el silicio.',
    makerPedagogy:
      'La regla mnemotécnica de pata larga (ánodo +) y bisel plano (cátodo −) se consolida cuando el estudiante comprueba que el error de polaridad no quema el diodo si hay resistencia de protección.',
    labPrompt:
      'Anota qué ocurre cuando doblas la tarjeta pop-up al revés. Registra la corriente estimada con 47 Ω (peligro de sobrecalentamiento) vs 330 Ω (brillo seguro y óptimo).',
  },
  5: {
    principle: 'Contactos Mecánicos: Momentáneos (NC/NO) vs Enclavados (Latching)',
    law: 'Física de contacto y rebote mecánico (Switch Bouncing)',
    formula: 'Contacto cerrado: R_c ≈ 0.05 Ω  |  Abierto: R_c > 100 MΩ',
    explanation:
      'Un pulsador es un contacto normalmente abierto (NO) que depende de una fuerza mecánica externa constante. Un interruptor deslizante o balancín posee un mecanismo biestable que retiene su estado sin requerir energía mecánica sostenida.',
    makerPedagogy:
      'Elegir el tipo de actuador según la ergonomía y seguridad del usuario es el primer paso en diseño de interacción tangible.',
    labPrompt:
      'Haz una tabla comparativa de cuándo conviene usar un pulsador momentáneo (timbre, detonador, teclado) frente a un interruptor con enclavamiento (lámpara, interruptor general).',
  },
  6: {
    principle: 'Estructura Atómica de Portadores Libres: Conductores vs Aislantes',
    law: 'Segunda Ley de Ohm: R = ρ · (L / A)',
    formula: 'Resistividad Cobre: ρ ≈ 1.68×10⁻⁸ Ω·m  vs  Plástico: ρ > 10¹⁴ Ω·m',
    explanation:
      'En metales como el cobre o el aluminio, los electrones de valencia forman una "nube libre" deslocalizada que responde instantáneamente a campos eléctricos. En polímeros plásticos o madera, los electrones están fuertemente ligados a enlaces covalentes.',
    makerPedagogy:
      'Experimentar con grafito de lápiz despierta el asombro científico: el carbono es un no-metal que conduce gracias a sus capas de grafeno sp2.',
    labPrompt:
      'Clasifica los 6 materiales probados en tu bitácora de menor a mayor resistencia. Explica por qué el grafito del lápiz conduce aunque sea quebradizo.',
  },
  7: {
    principle: 'Topología de Nodos y Conexión Interna del Protoboard',
    law: 'Distribución equipotencial en láminas metálicas de resorte',
    formula: 'Hendidura central: R_aislamiento > 100 GΩ entre columnas A-E y F-J',
    explanation:
      'El protoboard agrupa cada hilera de 5 orificios sobre una lámina de bronce fosforoso. Colocar ambos terminales de un componente en la misma fila une sus patillas en cortocircuito (resistencia cero en paralelo con la carga, impidiendo que fluya corriente por ella).',
    makerPedagogy:
      'Comprender la anatomía invisible del protoboard ahorra el 80% de los dolores de cabeza de los estudiantes novatos.',
    labPrompt:
      'Dibuja el corte transversal de los resortes internos de la protoboard. Explica por qué un circuito integrado DIP debe montarse exactamente a horcajadas en el canal central.',
  },
  8: {
    principle: 'Ley de Ohm y Eficiencia Energética de Baterías',
    law: 'I = (V_fuente - V_led) / R  y  Autonomía (h) = Capacidad (mAh) / I (mA)',
    formula: '220 Ω: I ≈ (5 - 2)/220 = 13.6 mA  |  1000 Ω: I ≈ (5 - 2)/1000 = 3.0 mA',
    explanation:
      'Aumentar la resistencia reduce linealmente la corriente. Aunque 3 mA produce un brillo más tenue que 13.6 mA, cuatriplica la vida útil de una batería de 9V (de unas 40 horas a más de 180 horas), ideal para luces nocturnas de emergencia.',
    makerPedagogy:
      'El balance entre brillo y consumo introduce el concepto ingenieril de "Trade-off" (compromiso técnico y sostenibilidad de baterías).',
    labPrompt:
      'Calcula en tu bitácora la potencia disipada por la resistencia P = I² · R para 220 Ω y 1000 Ω. Comprueba si se calienta al tacto.',
  },
  9: {
    principle: 'Metrología Eléctrica: Voltaje en Paralelo y Continuidad Acústica',
    law: 'Impedancia de entrada del voltímetro: R_meter > 10 MΩ para no alterar el circuito',
    formula: 'Continuidad: R < 50 Ω activa oscilador sonoro (buzzer) de 2 kHz',
    explanation:
      'Un voltímetro se conecta siempre en paralelo porque posee altísima resistencia interna (evitando desviar corriente). La función de continuidad inyecta un microvoltaje de prueba para detectar si hay contacto galvánico sin dañar semiconductores.',
    makerPedagogy:
      'El multímetro convierte al estudiante de "ensamblador a ciegas" en "investigador forense de circuitos".',
    labPrompt:
      'Anota el procedimiento paso a paso para diagnosticar una falla sin energizar (prueba fría con zumbador) vs energizado (medición de nodos de voltaje).',
  },
  10: {
    principle: 'Transducción Fotoconductora y Divisor de Tensión con LDR',
    law: 'V_out = V_in · [ R_LDR / (R_fija + R_LDR) ]  o viceversa',
    formula: 'Luz solar: R_LDR ≈ 400 Ω  |  Oscuridad total: R_LDR ≈ 500,000 Ω',
    explanation:
      'Los fotones de luz incidente transfieren energía a electrones de la red cristalina del sulfuro de cadmio (CdS), liberando portadores hacia la banda de conducción. El cambio de resistencia de casi tres órdenes de magnitud modula el voltaje analógico del divisor.',
    makerPedagogy:
      'Los estudiantes comprenden que los sensores analógicos son resistencias variables que transforman variables físicas en señales de voltaje legibles por microcontroladores.',
    labPrompt:
      'Construye la curva de respuesta aproximada graficando Resistencia del LDR vs Lux ambiental (sombra de mano, luz ambiental, linterna directa).',
  },
  11: {
    principle: 'Prevención de Alta Impedancia (Hi-Z) y Antena de Ruido Parásito',
    law: 'Acoplamiento capacitivo parásito: V_ruido = C_parásita · (dV/dt) · R_in',
    formula: 'Pin flotante: R_in > 10¹² Ω (capta EMI de 60Hz) | Con Pull-Down 10k: V = 0V seguro',
    explanation:
      'Las entradas digitales de microcontroladores (CMOS) tienen una impedancia de entrada gigantesca. Sin resistencia de pull-up/pull-down, cualquier campo electromagnético del entorno (motores, luces fluorescentes, el cuerpo humano) hace oscilar erráticamente entre 0 y 1.',
    makerPedagogy:
      'Demostrar el pin flotante tocando el alambre con el dedo es la lección más memorable de por qué no existen "estados mágicos" en circuitos lógicos.',
    labPrompt:
      'Toca con tu dedo el pin de entrada flotante en el laboratorio real y anota por qué el LED parpadea aleatoriamente. Conecta la resistencia de 10 kΩ y anota cómo se estabiliza.',
  },
  12: {
    principle: 'Termodinámica y Transducción Térmica en Unión Bipolar (TMP36)',
    law: 'Dependencia térmica de la tensión base-emisor: ΔV_be = (k·T / q) · ln(I_c1 / I_c2)',
    formula: 'V_out = (Temp_°C × 0.010 V) + 0.500 V  →  Temp_°C = (V_out - 0.500) × 100',
    explanation:
      'El sensor TMP36 usa la diferencia de voltaje proporcional a la temperatura absoluta (PTAT) generada por dos transistores con diferente densidad de corriente. Ofrece una respuesta lineal de 10 mV por cada grado Celsius, con un rango de -40°C a +125°C.',
    makerPedagogy:
      'Conectar fórmulas matemáticas de calibración lineal con la protección real de seres vivos (orquídeas en el invernadero) da sentido a la matemática aplicada.',
    labPrompt:
      'Calcula qué voltaje debería entregar el pin central del TMP36 si la temperatura del invernadero sube a 38 °C (alerta crítica de marchitamiento). Comprueba tu cálculo con el simulador.',
  },
  13: {
    principle: 'Metalurgia de la Soldadura Blanda y Formación de Intermetálico',
    law: 'Tensión superficial y mojado capilar del estaño fundido a ~350 °C',
    formula: 'Capa intermetálica Cu₆Sn₅ óptima en 3-4 segundos de contacto',
    explanation:
      'Soldar no es "derretir estaño y dejarlo caer", sino calentar simultáneamente el pad de cobre y el terminal del componente para que el fundente limpie los óxidos y el estaño líquido moje por capilaridad ambas superficies formando un menisco cóncavo brillante.',
    makerPedagogy:
      'La memoria muscular y el respeto a la temperatura forman hábitos de taller seguros y resultados con calidad industrial.',
    labPrompt:
      'Dibuja en tu bitácora los 4 perfiles de junta: unión fría (mate/porosa), puente accidental (cortocircuito), insuficiente (resistencia mecánica débil) y menisco cóncavo brillante ideal.',
  },
  14: {
    principle: 'Abstracción de Diseño Electrónico: Esquemático vs Físico vs PCB',
    law: 'Correspondencia unívoca de lista de conexiones (Netlist)',
    formula: 'Nodo_esquemático[N1] ≡ Bus_protoboard[Columna_12] ≡ Pista_cobre_PCB[Trace_W=0.5mm]',
    explanation:
      'Un circuito electrónico existe en tres mundos: la teoría lógica formal (esquema circuital con símbolos IEC/IEEE), el prototipo provisional (protoboard de inserción rápida sin soldadura) y el producto manufacturable (PCB rígida con pistas de cobre y pads grabados).',
    makerPedagogy:
      'La habilidad de saltar fluidamente entre el diagrama esquemático abstracto y la placa física es la marca de un verdadero maker avanzado.',
    labPrompt:
      'Haz una correspondencia de componentes: toma el transistor o LED y encuentra su símbolo esquemático, su ubicación física en la protoboard y su huella (footprint) en la PCB.',
  },
  15: {
    principle: 'Estructura Multicapa y Fabricación Sustractiva de PCBs',
    law: 'Laminado compuesto FR4 (fibra de vidrio impregnada en epoxi) y grabado químico',
    formula: 'Espesor cobre estándar: 1 oz/ft² ≈ 35 µm de espesor conductor',
    explanation:
      'Las tarjetas de circuito impreso modernas son emparedados de alta precisión: un núcleo rígido dieléctrico aislante (FR-4), láminas de cobre químicamente atacadas para formar las pistas, una laca protectora aislante (máscara antisoldante) y tinta epoxi con texto (serigrafía).',
    makerPedagogy:
      'Al desmontar mentalmente cada capa de Gerber, los estudiantes pierden el miedo al hardware y entienden cómo se fabrica la tecnología comercial.',
    labPrompt:
      'Enumera el orden de fabricación: taladrado CNC, metalización de vías (through-holes), fotograbado del cobre, curado UV de máscara antisoldante y serigrafía blanca.',
  },
  16: {
    principle: 'Verificación de Reglas de Diseño (DRC) y Manufactura DFM',
    law: 'Límites de tolerancia de litografía y taladrado industrial (Clearance y Trace Width)',
    formula: 'Clearance_mínimo ≥ 0.25 mm (10 mil) para prevenir cortocircuitos por rebabas de cobre',
    explanation:
      'Antes de exportar archivos Gerber a la fábrica, el software EDA ejecuta un DRC automático. Este algoritmo geométrico detecta pistas demasiado delgadas para la corriente, pads con taladros descentrados (riesgo de romper la corona de cobre) o pistas excesivamente juntas que provocarían puentes de soldadura.',
    makerPedagogy:
      'Cerrar el ciclo Maker con DRC enseña que en ingeniería profesional los errores se atrapan en el diseño antes de gastar presupuesto en fábrica.',
    labPrompt:
      'Registra los 3 errores corregidos de la versión v1 a la v2: clearance entre pistas adyacentes, ancho de pista de alimentación VCC/GND y centrado de taladro del pad.',
  },
};
