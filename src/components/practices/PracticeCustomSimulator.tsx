import { useState, useId } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Eye,
  Flame,
  HelpCircle,
  Lightbulb,
  Moon,
  Play,
  RotateCw,
  ShieldAlert,
  Sparkles,
  Sun,
  Thermometer,
  Volume2,
  Wrench,
  Zap,
} from 'lucide-react';
import type { GuidedPractice } from '../../data/guidedPractices';
import {
  TEST_MATERIALS,
  type TestMaterialId,
} from '../../sim/electronics';

interface PracticeCustomSimulatorProps {
  practice: GuidedPractice;
  onLaunchFullWorkspace: () => void;
}

export function PracticeCustomSimulator({
  practice,
  onLaunchFullWorkspace,
}: PracticeCustomSimulatorProps) {
  const uid = useId();

  // Stage 1: Spotlight Theater
  const [stageLightOn, setStageLightOn] = useState(true);
  const [stageSpotlightDim, setStageSpotlightDim] = useState(85);

  // Stage 2: Firefly Path
  const [fireflyPathClosed, setFireflyPathClosed] = useState(true);

  // Stage 3: Museum of Lights
  const [selectedArtwork, setSelectedArtwork] = useState<'volcano' | 'ocean' | 'jungle'>('volcano');
  const [selectedLedColor, setSelectedLedColor] = useState<'red' | 'blue' | 'green' | 'yellow'>('red');

  // Stage 4: Greeting Card
  const [cardOpen, setCardOpen] = useState(true);
  const [cardPolarity, setCardPolarity] = useState<'forward' | 'reverse'>('forward');
  const [cardResistor, setCardResistor] = useState<330 | 47>(330);

  // Stage 5: Secret Pushbutton
  const [secretBtnPressed, setSecretBtnPressed] = useState(false);
  const [secretControlType, setSecretControlType] = useState<'momentary' | 'toggle'>('momentary');
  const [secretToggleState, setSecretToggleState] = useState(false);

  // Stage 6: Conductive Materials
  const [selectedMaterial, setSelectedMaterial] = useState<TestMaterialId>('copper');

  // Stage 7: Breadboard Column vs Row
  const [bbConfig, setBbConfig] = useState<'correct' | 'short'>('correct');

  // Stage 8: Two Version Lamp
  const [lampVersion, setLampVersion] = useState<'day' | 'night'>('day');

  // Stage 9: Mystery Haunted House Multimeter
  const [mysteryFault, setMysteryFault] = useState<'broken' | 'reversed' | 'short'>('broken');
  const [meterProbePos, setMeterProbePos] = useState<'N1' | 'N2'>('N2');
  const [meterFunction, setMeterFunction] = useState<'continuity' | 'voltage'>('continuity');

  // Stage 10: LDR Sunset
  const [ambientLightPercent, setAmbientLightPercent] = useState(70);

  // Stage 11: Floating Pin vs Pull-up/down
  const [pullConfig, setPullConfig] = useState<'floating' | 'pullup' | 'pulldown'>('pullup');
  const [staticNoiseTriggered, setStaticNoiseTriggered] = useState(false);

  // Stage 12: TMP36 Greenhouse
  const [greenhouseTemp, setGreenhouseTemp] = useState(25);

  // Stage 13: Soldering timing
  const [solderingTime, setSolderingTime] = useState<number>(2.5);
  const [solderTested, setSolderTested] = useState(false);

  // Stage 14: Three representations sync
  const [highlightPart, setHighlightPart] = useState<'R1' | 'D1' | 'SW1' | 'VCC'>('R1');

  // Stage 15: PCB Layer stack
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>({
    substrate: true,
    copper: true,
    mask: true,
    silk: true,
    drill: true,
  });

  // Stage 16: DRC Bug Hunter
  const [fixedBugs, setFixedBugs] = useState<Record<string, boolean>>({
    clearance: false,
    traceWidth: false,
    silkPolarity: false,
  });

  // Render stage-specific interactive application
  return (
    <div className="rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/60 to-white p-4 sm:p-5 shadow-sm">
      {/* Header with Live Badge and Fullscreen link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">
              Simulador interactivo exclusivo: {practice.title}
            </h4>
            <p className="text-[11px] text-slate-500">
              Aplicación práctica interactiva correspondiente a la misión de este nivel
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLaunchFullWorkspace}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors shadow-sm"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Banco de trabajo completo
        </button>
      </div>

      {/* STAGE 1: Teatro de títeres (La luz del escenario) */}
      {practice.stageNumber === 1 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4 text-white">
            <svg viewBox="0 0 460 170" className="w-full h-auto" role="img" aria-label="Escenario de teatro iluminado">
              {/* Theater stage wooden floor */}
              <polygon points="20,160 440,160 400,120 60,120" fill="#78350F" />
              <line x1="60" y1="120" x2="400" y2="120" stroke="#92400E" strokeWidth="2" />
              {/* Theater red curtains */}
              <path d="M 20 20 Q 70 80, 50 160 L 20 160 Z" fill="#991B1B" />
              <path d="M 440 20 Q 390 80, 410 160 L 440 160 Z" fill="#991B1B" />
              <path d="M 20 20 Q 230 40, 440 20 L 440 0 L 20 0 Z" fill="#7F1D1D" />

              {/* Spotlight beam */}
              {stageLightOn && (
                <polygon
                  points="230,20 130,160 330,160"
                  fill="#FEF08A"
                  opacity={(stageSpotlightDim / 100) * 0.45}
                />
              )}

              {/* Puppet silhouette */}
              <g transform="translate(215, 95)">
                <circle cx="15" cy="12" r="10" fill="#334155" />
                <rect x="7" y="24" width="16" height="26" rx="4" fill="#1E293B" />
                <line x1="2" y1="30" x2="7" y2="28" stroke="#1E293B" strokeWidth="3" />
                <line x1="23" y1="28" x2="28" y2="30" stroke="#1E293B" strokeWidth="3" />
              </g>

              {/* Spotlight bulb fixture */}
              <rect x="215" y="10" width="30" height="18" rx="4" fill="#334155" stroke="#475569" />
              <circle
                cx="230"
                cy="25"
                r="6"
                fill={stageLightOn ? '#FACC15' : '#475569'}
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStageLightOn(!stageLightOn)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                  stageLightOn
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {stageLightOn ? '💡 Interruptor CERRADO (Luz encendida)' : '⚪ Interruptor ABIERTO (Luz apagada)'}
              </button>
              <span className="text-xs text-slate-600 hidden sm:inline">
                {stageLightOn ? 'La energía fluye hacia el reflector.' : 'El camino está cortado; la luz se apaga.'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-700">Brillo:</span>
              <input
                type="range"
                min="20"
                max="100"
                value={stageSpotlightDim}
                disabled={!stageLightOn}
                onChange={(e) => setStageSpotlightDim(Number(e.target.value))}
                className="w-24 accent-amber-500"
              />
              <span className="font-mono text-xs font-semibold text-slate-900 w-8">
                {stageLightOn ? `${stageSpotlightDim}%` : '0%'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: El camino de la luciérnaga (Camino completo vs interrumpido) */}
      {practice.stageNumber === 2 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4 text-white">
            <svg viewBox="0 0 460 160" className="w-full h-auto" role="img" aria-label="Camino de la luciérnaga">
              {/* Night trees */}
              <path d="M 30 160 L 50 80 L 70 160 Z" fill="#064E3B" opacity="0.4" />
              <path d="M 390 160 L 410 90 L 430 160 Z" fill="#064E3B" opacity="0.4" />

              {/* Wire loop */}
              <rect x="60" y="40" width="340" height="90" rx="14" fill="none" stroke="#475569" strokeWidth="4" />

              {/* The gap or bridge */}
              {fireflyPathClosed ? (
                <line x1="200" y1="40" x2="260" y2="40" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
              ) : (
                <g>
                  <line x1="200" y1="40" x2="225" y2="25" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="200" cy="40" r="4" fill="#EF4444" />
                  <circle cx="260" cy="40" r="4" fill="#EF4444" />
                  <text x="230" y="60" textAnchor="middle" className="fill-red-400 font-mono text-[10px] font-bold">
                    CORTE
                  </text>
                </g>
              )}

              {/* Firefly character on the right */}
              <g transform="translate(340, 60)">
                {/* Firefly glowing tail */}
                {fireflyPathClosed && (
                  <circle cx="40" cy="25" r="22" fill="#FDE047" opacity="0.55" className="animate-pulse" />
                )}
                <ellipse cx="40" cy="25" rx="12" ry="9" fill={fireflyPathClosed ? '#FACC15' : '#64748B'} />
                {/* Body */}
                <ellipse cx="22" cy="25" rx="10" ry="8" fill="#1E293B" />
                <circle cx="12" cy="24" r="5" fill="#0F172A" />
                {/* Wings */}
                <ellipse cx="24" cy="14" rx="12" ry="5" fill="#E2E8F0" opacity="0.7" transform="rotate(-15 24 14)" />
                <ellipse cx="24" cy="36" rx="12" ry="5" fill="#E2E8F0" opacity="0.7" transform="rotate(15 24 36)" />
              </g>

              {/* Battery on left */}
              <g transform="translate(70, 70)">
                <rect x="0" y="0" width="36" height="30" rx="4" fill="#1E293B" stroke="#64748B" />
                <text x="18" y="20" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                  3V
                </text>
              </g>
            </svg>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5">
            <div>
              <p className="text-xs font-semibold text-slate-900">
                {fireflyPathClosed ? '✨ Camino continuo: la luciérnaga brilla' : '⚠️ Camino interrumpido: la luciérnaga se apaga'}
              </p>
              <p className="text-[11px] text-slate-500">
                La corriente eléctrica solo viaja cuando no hay ningún corte en todo el lazo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFireflyPathClosed(!fireflyPathClosed)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                fireflyPathClosed
                  ? 'bg-red-100 text-red-800 hover:bg-red-200'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {fireflyPathClosed ? 'Abrir corte en el cable' : 'Reparar y unir el camino'}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: El museo de las luces (Ubicación, color y comunicación) */}
      {practice.stageNumber === 3 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { id: 'volcano', title: '1. El Volcán', ideal: 'red', desc: 'Lava ardiente' },
              { id: 'ocean', title: '2. Fondo Marino', ideal: 'blue', desc: 'Profundidad de agua' },
              { id: 'jungle', title: '3. Selva Verde', ideal: 'green', desc: 'Follaje natural' },
            ].map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedArtwork(art.id as any)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  selectedArtwork === art.id
                    ? 'border-sky-600 bg-white shadow-sm ring-2 ring-sky-100'
                    : 'border-slate-200 bg-white/60 hover:bg-white'
                }`}
              >
                <p className="text-xs font-bold text-slate-900">{art.title}</p>
                <p className="text-[11px] text-slate-500">{art.desc}</p>
                <span className="mt-2 inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-mono text-slate-600">
                  Color sugerido: {art.ideal.toUpperCase()}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-700">Color de LED:</span>
              {[
                { id: 'red', hex: '#EF4444', label: 'Rojo' },
                { id: 'blue', hex: '#0EA5E9', label: 'Azul' },
                { id: 'green', hex: '#10B981', label: 'Verde' },
                { id: 'yellow', hex: '#EAB308', label: 'Amarillo' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedLedColor(c.id as any)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                    selectedLedColor === c.id
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.hex }} />
                  {c.label}
                </button>
              ))}
            </div>

            <div className="text-xs">
              {selectedArtwork === 'volcano' && selectedLedColor === 'red' && (
                <span className="font-semibold text-emerald-700">¡Perfecto! La luz roja resalta la lava del volcán.</span>
              )}
              {selectedArtwork === 'ocean' && selectedLedColor === 'blue' && (
                <span className="font-semibold text-emerald-700">¡Excelente! La luz azul evoca el agua profunda.</span>
              )}
              {selectedArtwork === 'jungle' && selectedLedColor === 'green' && (
                <span className="font-semibold text-emerald-700">¡Gran elección! La luz verde destaca la vegetación.</span>
              )}
              {((selectedArtwork === 'volcano' && selectedLedColor !== 'red') ||
                (selectedArtwork === 'ocean' && selectedLedColor !== 'blue') ||
                (selectedArtwork === 'jungle' && selectedLedColor !== 'green')) && (
                <span className="text-slate-600">Interesante contraste artístico. ¿Qué emoción te transmite?</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 4: Mi tarjeta luminosa (Circuito en papel con LED y cinta) */}
      {practice.stageNumber === 4 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <svg viewBox="0 0 440 160" className="w-full h-auto" role="img" aria-label="Tarjeta luminosa">
              {/* Card outline */}
              <rect x="20" y="10" width="400" height="140" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
              <line x1="220" y1="10" x2="220" y2="150" stroke="#FDE68A" strokeWidth="2" strokeDasharray="4 4" />
              <text x="120" y="30" textAnchor="middle" className="fill-amber-900 font-display text-xs font-bold">
                TAPA IZQUIERDA
              </text>
              <text x="320" y="30" textAnchor="middle" className="fill-amber-900 font-display text-xs font-bold">
                INTERIOR (CIRCUITO CON COBRE)
              </text>

              {/* Copper foil tape trace */}
              <path d="M 240 120 L 360 120 L 360 60 L 330 60" fill="none" stroke="#D97706" strokeWidth="6" />
              <path d="M 280 60 L 240 60 L 240 100" fill="none" stroke="#D97706" strokeWidth="6" />

              {/* Resistor */}
              <rect x="245" y="54" width="30" height="12" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
              <text x="260" y="63" textAnchor="middle" className="fill-amber-900 font-mono text-[9px] font-bold">
                {cardResistor}Ω
              </text>

              {/* Coin cell battery */}
              <circle cx="240" cy="110" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
              <text x="240" y="113" textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold">
                3V
              </text>

              {/* LED placement */}
              <g transform="translate(305, 48)">
                {cardPolarity === 'forward' && cardResistor === 330 && (
                  <circle cx="12" cy="12" r="18" fill="#EF4444" opacity="0.45" className="animate-pulse" />
                )}
                <circle
                  cx="12"
                  cy="12"
                  r="8"
                  fill={
                    cardResistor === 47
                      ? '#1E293B'
                      : cardPolarity === 'forward'
                        ? '#EF4444'
                        : '#CBD5E1'
                  }
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <text x="12" y="32" textAnchor="middle" className="fill-slate-700 font-mono text-[9px]">
                  {cardPolarity === 'forward' ? '+ Ánodo' : '− Cátodo'}
                </text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCardPolarity(cardPolarity === 'forward' ? 'reverse' : 'forward')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {cardPolarity === 'forward' ? 'Polaridad Directa (+ a +)' : 'Polaridad Invertida (− a +)'}
              </button>

              <button
                type="button"
                onClick={() => setCardResistor(cardResistor === 330 ? 47 : 330)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  cardResistor === 330
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                    : 'bg-red-50 text-red-800 border border-red-300'
                }`}
              >
                Resistencia: {cardResistor} Ω ({cardResistor === 330 ? 'Segura' : 'Peligrosa / Sobrecarga'})
              </button>
            </div>

            <div className="text-xs">
              {cardResistor === 47 ? (
                <span className="font-semibold text-red-700">¡Alerta! Sin suficiente resistencia el LED se quema.</span>
              ) : cardPolarity === 'reverse' ? (
                <span className="text-amber-800">El LED es un diodo: al revés no deja pasar corriente.</span>
              ) : (
                <span className="font-semibold text-emerald-700">¡Excelente! Tarjeta protegida y luminosa.</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 5: El botón secreto (Pulsador momentáneo vs interruptor) */}
      {practice.stageNumber === 5 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <div
                className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all ${
                  (secretControlType === 'momentary' && secretBtnPressed) ||
                  (secretControlType === 'toggle' && secretToggleState)
                    ? 'bg-amber-400 text-amber-950 shadow-lg shadow-amber-400/40'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Zap className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {secretControlType === 'momentary'
                    ? secretBtnPressed
                      ? 'Luz secreta ENCENDIDA (manteniendo dedo)'
                      : 'Luz secreta APAGADA (al soltar el botón)'
                    : secretToggleState
                      ? 'Interruptor FIJO ENCENDIDO'
                      : 'Interruptor FIJO APAGADO'}
                </p>
                <p className="text-xs text-slate-500">
                  {secretControlType === 'momentary'
                    ? 'El pulsador tiene resorte interno: solo conduce mientras se presiona.'
                    : 'El switch mantiene su posición mecánica fija hasta que se mueva de nuevo.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {secretControlType === 'momentary' ? (
                <button
                  type="button"
                  onMouseDown={() => setSecretBtnPressed(true)}
                  onMouseUp={() => setSecretBtnPressed(false)}
                  onTouchStart={() => setSecretBtnPressed(true)}
                  onTouchEnd={() => setSecretBtnPressed(false)}
                  className={`rounded-xl px-5 py-3 text-xs font-bold select-none transition-all active:scale-95 ${
                    secretBtnPressed
                      ? 'bg-amber-500 text-slate-950 shadow-inner'
                      : 'bg-sky-600 text-white shadow-md hover:bg-sky-700'
                  }`}
                >
                  {secretBtnPressed ? '¡Presionado!' : 'Mantener presionado'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSecretToggleState(!secretToggleState)}
                  className={`rounded-xl px-5 py-3 text-xs font-bold transition-all ${
                    secretToggleState
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                  }`}
                >
                  {secretToggleState ? 'Cambiar a OFF' : 'Cambiar a ON'}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-700">Cambiar componente bajo prueba:</span>
            <button
              type="button"
              onClick={() => {
                setSecretControlType('momentary');
                setSecretBtnPressed(false);
              }}
              className={`rounded-lg px-2.5 py-1 font-semibold ${
                secretControlType === 'momentary'
                  ? 'bg-sky-100 text-sky-900'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Pulsador momentáneo (timbre / secreto)
            </button>
            <button
              type="button"
              onClick={() => setSecretControlType('toggle')}
              className={`rounded-lg px-2.5 py-1 font-semibold ${
                secretControlType === 'toggle'
                  ? 'bg-sky-100 text-sky-900'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Interruptor fijo (switch de lámpara)
            </button>
          </div>
        </div>
      )}

      {/* STAGE 6: El puente de los materiales */}
      {practice.stageNumber === 6 && (
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-xs text-slate-700 font-medium">
            Prueba 6 materiales del aula colocándolos entre las pinzas del circuito:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(Object.keys(TEST_MATERIALS) as TestMaterialId[]).map((matId) => {
              const mat = TEST_MATERIALS[matId];
              const active = selectedMaterial === matId;
              return (
                <button
                  key={matId}
                  type="button"
                  onClick={() => setSelectedMaterial(matId)}
                  className={`flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-medium transition-all ${
                    active
                      ? 'border-sky-600 bg-white text-sky-900 shadow-sm ring-1 ring-sky-200'
                      : 'border-slate-200 bg-white/70 text-slate-700 hover:bg-white'
                  }`}
                >
                  <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: mat.colorHex }} />
                  <div className="truncate">
                    <p className="font-semibold truncate">{mat.name}</p>
                    <span className="text-[10px] text-slate-500">{mat.categoryLabel}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-slate-900">
                {TEST_MATERIALS[selectedMaterial].name}: {TEST_MATERIALS[selectedMaterial].categoryLabel}
              </p>
              <p className="text-slate-600 mt-0.5">{TEST_MATERIALS[selectedMaterial].note}</p>
            </div>
            <span
              className={`font-mono text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 ${
                TEST_MATERIALS[selectedMaterial].category === 'insulator'
                  ? 'bg-slate-100 text-slate-500'
                  : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {TEST_MATERIALS[selectedMaterial].category === 'insulator' ? 'LED OFF · 0 mA' : 'LED ON · Conduce'}
            </span>
          </div>
        </div>
      )}

      {/* STAGE 7: Protoboard (Columnas vs Rieles vs Corto) */}
      {practice.stageNumber === 7 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <p className="text-xs font-bold text-slate-900">
                {bbConfig === 'correct'
                  ? '✅ Montaje Correcto: Columnas separadas o cruzando zanja'
                  : '❌ Error Frecuente: Ambas patas en la misma columna (Cortocircuito)'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {bbConfig === 'correct'
                  ? 'Cada pata del LED entra en una columna distinta (Col 8 y Col 11). La corriente pasa a través del componente.'
                  : 'Las láminas metálicas bajo el plástico unen las 5 filas de una columna. La corriente toma el atajo y el LED nunca enciende.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBbConfig(bbConfig === 'correct' ? 'short' : 'correct')}
              className={`rounded-xl px-4 py-2 text-xs font-bold shrink-0 ${
                bbConfig === 'correct'
                  ? 'bg-red-50 text-red-800 border border-red-300'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {bbConfig === 'correct' ? 'Probar error de cortocircuito' : 'Restaurar montaje correcto'}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 8: La lámpara de dos versiones (220Ω vs 1000Ω) */}
      {practice.stageNumber === 8 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLampVersion('day')}
              className={`rounded-xl border p-4 text-left transition-all ${
                lampVersion === 'day'
                  ? 'border-sky-600 bg-white shadow-sm ring-2 ring-sky-100'
                  : 'border-slate-200 bg-white/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-slate-900">☀️ Versión Día (Lectura)</span>
                <span className="font-mono text-xs font-bold text-sky-700">220 Ω</span>
              </div>
              <p className="mt-2 text-xs text-slate-600">Corriente: 13.6 mA · Brillo intenso y nítido</p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">Duración estimada con 2 pilas AA: ~22 horas</p>
            </button>

            <button
              type="button"
              onClick={() => setLampVersion('night')}
              className={`rounded-xl border p-4 text-left transition-all ${
                lampVersion === 'night'
                  ? 'border-sky-600 bg-white shadow-sm ring-2 ring-sky-100'
                  : 'border-slate-200 bg-white/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-slate-900">🌙 Versión Noche (Ahorro)</span>
                <span className="font-mono text-xs font-bold text-sky-700">1000 Ω (1 kΩ)</span>
              </div>
              <p className="mt-2 text-xs text-slate-600">Corriente: 3.0 mA · Luz tenue quitamiedos</p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">Duración estimada con 2 pilas AA: ~95 horas</p>
            </button>
          </div>

          <p className="text-xs text-slate-600 italic text-center">
            Ley de Ohm en acción: al cuadruplicar la resistencia (220 Ω → 1000 Ω), la corriente cae a una cuarta parte, multiplicando por 4 la vida de la batería.
          </p>
        </div>
      )}

      {/* STAGE 9: Detectives de la casa encantada (Multímetro) */}
      {practice.stageNumber === 9 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-800">Falla oculta bajo investigación:</span>
            <div className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
              {[
                { id: 'broken', label: 'Cable roto' },
                { id: 'reversed', label: 'LED al revés' },
                { id: 'short', label: 'Cortocircuito' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMysteryFault(f.id as any)}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                    mysteryFault === f.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-900 bg-slate-950 p-4 text-emerald-400 font-mono flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Lectura del multímetro:</p>
              <p className="text-lg font-bold">
                {mysteryFault === 'broken' && meterFunction === 'continuity' && 'OL · Sin continuidad (Silencio)'}
                {mysteryFault === 'broken' && meterFunction === 'voltage' && '5.00 V (Voltaje detenido en el corte)'}
                {mysteryFault === 'reversed' && meterFunction === 'continuity' && 'OL · Diodo bloqueado'}
                {mysteryFault === 'reversed' && meterFunction === 'voltage' && '5.00 V en ánodo sin circular mA'}
                {mysteryFault === 'short' && meterFunction === 'continuity' && '0.1 Ω · ¡PITIDO CONTINUO! (Corto)'}
                {mysteryFault === 'short' && meterFunction === 'voltage' && '0.00 V (Tensión caída a cero)'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMeterFunction('continuity')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  meterFunction === 'continuity' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Continuidad (Pitido)
              </button>
              <button
                type="button"
                onClick={() => setMeterFunction('voltage')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  meterFunction === 'voltage' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Voltaje DC (V)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 10: Exploradores de luz y sombra (LDR) */}
      {practice.stageNumber === 10 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <div
                className={`h-12 w-12 rounded-full flex items-center justify-center transition-all ${
                  ambientLightPercent < 40 ? 'bg-slate-900 text-amber-300' : 'bg-amber-100 text-amber-600'
                }`}
              >
                {ambientLightPercent < 40 ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {ambientLightPercent < 40
                    ? '🌙 Modo Noche: Farola encendida automáticamente'
                    : '☀️ Modo Día: Farola apagada (ahorro de energía)'}
                </p>
                <p className="text-[11px] text-slate-500">
                  Resistencia LDR estimada: {Math.round(100000 * Math.exp(-0.053 * ambientLightPercent))} Ω
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs font-medium text-slate-700">Luz ambiental:</span>
              <input
                type="range"
                min="5"
                max="95"
                value={ambientLightPercent}
                onChange={(e) => setAmbientLightPercent(Number(e.target.value))}
                className="w-32 accent-amber-500"
              />
              <span className="font-mono text-xs font-bold text-slate-900 w-10">{ambientLightPercent}%</span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 11: La caja del botón definido (Pull-Up/Down vs Flotante) */}
      {practice.stageNumber === 11 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-800">Modo de entrada digital:</span>
            <div className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
              {[
                { id: 'floating', label: 'Sin resistencia (Flotante)' },
                { id: 'pullup', label: 'Pull-Up (10 kΩ a VCC)' },
                { id: 'pulldown', label: 'Pull-Down (10 kΩ a GND)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setPullConfig(m.id as any);
                    setStaticNoiseTriggered(false);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    pullConfig === m.id ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-600'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-900">
                {pullConfig === 'floating'
                  ? staticNoiseTriggered
                    ? '⚠️ ¡Falsa alarma por ruido estático! (Estado oscilante)'
                    : '❓ Nodo flotante: señal sin amarrar (antena de ruido)'
                  : pullConfig === 'pullup'
                    ? '🔒 5.0 V HIGH Estable en reposo'
                    : '🔒 0.0 V LOW Estable en reposo'}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {pullConfig === 'floating'
                  ? 'Al no tener resistencia que fije el voltaje, la estática del cuerpo dispara entradas sin presionar.'
                  : 'La resistencia de 10 kΩ drena el ruido y mantiene la señal digital en un estado lógico 100% definido.'}
              </p>
            </div>

            {pullConfig === 'floating' && (
              <button
                type="button"
                onClick={() => setStaticNoiseTriggered(!staticNoiseTriggered)}
                className="rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-600 shrink-0"
              >
                Acercar mano / generar estática
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 12: El guardián térmico (Sensor TMP36 y ecuación Vout) */}
      {practice.stageNumber === 12 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <div className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-red-500" />
                <span className="font-display text-sm font-bold text-slate-900">
                  Temperatura: {greenhouseTemp} °C
                </span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                    greenhouseTemp < 10
                      ? 'bg-sky-100 text-sky-800'
                      : greenhouseTemp > 30
                        ? 'bg-red-100 text-red-800'
                        : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {greenhouseTemp < 10 ? 'Frío / Alerta helada' : greenhouseTemp > 30 ? 'Calor / Ventilador ON' : 'Óptimo'}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-700">
                Vout = 0.50 V + (0.01 V/°C × {greenhouseTemp} °C) ={' '}
                <strong className="text-sky-700">{(0.5 + 0.01 * greenhouseTemp).toFixed(2)} V ({(500 + 10 * greenhouseTemp)} mV)</strong>
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="range"
                min="-10"
                max="50"
                value={greenhouseTemp}
                onChange={(e) => setGreenhouseTemp(Number(e.target.value))}
                className="w-36 accent-red-500"
              />
              <span className="font-mono text-xs font-bold text-slate-900 w-12">{greenhouseTemp} °C</span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 13: Una señal que permanece (Inspección de soldadura THT) */}
      {practice.stageNumber === 13 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <p className="text-xs font-bold text-slate-900">
                Tiempo de aplicación del cautín: {solderingTime} segundos
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {solderingTime < 1.8
                  ? '⚠️ Junta Fría: poco tiempo, el estaño no mojó el pad de cobre y se quebrará con vibración.'
                  : solderingTime > 3.8
                    ? '⚠️ Sobrecalentamiento / Puente: exceso de estaño o riesgo de quemar la pista.'
                    : '✅ Junta Cónica Perfecta: tiempo ideal (2–3 s), forma de volcán cóncavo brillante y sólida.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.5"
                value={solderingTime}
                onChange={(e) => {
                  setSolderingTime(Number(e.target.value));
                  setSolderTested(false);
                }}
                className="w-28 accent-sky-600"
              />
              <button
                type="button"
                onClick={() => setSolderTested(true)}
                className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
              >
                Probar vibración
              </button>
            </div>
          </div>

          {solderTested && (
            <div
              className={`rounded-xl p-3 text-xs font-semibold ${
                solderingTime >= 1.8 && solderingTime <= 3.8
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-red-50 text-red-900 border border-red-200'
              }`}
            >
              {solderingTime >= 1.8 && solderingTime <= 3.8
                ? '¡Prueba mecánica superada! La junta resiste sacudidas sin perder continuidad.'
                : 'Fallo en la prueba de vibración: la unión se soltó o provocó un cortocircuito.'}
            </div>
          )}
        </div>
      )}

      {/* STAGE 14: Un circuito, tres representaciones (Sincronía Protoboard, Esquemático, PCB) */}
      {practice.stageNumber === 14 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-800">Seleccionar componente para ver correspondencia:</span>
            <div className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
              {(['R1', 'D1', 'SW1', 'VCC'] as const).map((part) => (
                <button
                  key={part}
                  type="button"
                  onClick={() => setHighlightPart(part)}
                  className={`rounded-md px-3 py-1 text-xs font-semibold ${
                    highlightPart === part ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs">
              <span className="font-bold text-slate-900 block mb-1">1. En Protoboard</span>
              <p className="text-slate-600">
                {highlightPart === 'R1' && 'Cuerpo cilíndrico de 4 bandas entre Columnas 4 y 11.'}
                {highlightPart === 'D1' && 'Domo de resina con pata larga (+) en Columna 11.'}
                {highlightPart === 'SW1' && 'Pulsador cruzando la zanja central.'}
                {highlightPart === 'VCC' && 'Cable rojo conectado al riel superior (+).'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs">
              <span className="font-bold text-slate-900 block mb-1">2. En Esquemático</span>
              <p className="text-slate-600">
                {highlightPart === 'R1' && 'Símbolo en zigzag con etiqueta "R1 (330 Ω)".'}
                {highlightPart === 'D1' && 'Triángulo con barra de cátodo y flechas de luz.'}
                {highlightPart === 'SW1' && 'Interruptor abierto de dos polos.'}
                {highlightPart === 'VCC' && 'Línea de alimentación lógica rotulada "+5V".'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs">
              <span className="font-bold text-slate-900 block mb-1">3. En Layout PCB</span>
              <p className="text-slate-600">
                {highlightPart === 'R1' && 'Rectángulo de serigrafía con 2 orificios THT espaciados a 10 mm.'}
                {highlightPart === 'D1' && 'Círculo de 5 mm con pad cuadrado para identificar el ánodo (+).'}
                {highlightPart === 'SW1' && 'Huella de 4 pads cuadrados a 6x6 mm.'}
                {highlightPart === 'VCC' && 'Pista de cobre ancha (≥ 0.40 mm) sobre el sustrato FR4.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 15: Del prototipo a mi primera PCB (Capas Gerber) */}
      {practice.stageNumber === 15 && (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-800">Capas de fabricación Gerber:</span>
            {[
              { id: 'substrate', label: '1. Sustrato FR4' },
              { id: 'copper', label: '2. Pistas de Cobre' },
              { id: 'mask', label: '3. Máscara Antisoldante' },
              { id: 'silk', label: '4. Serigrafía' },
              { id: 'drill', label: '5. Taladros THT' },
            ].map((layer) => (
              <button
                key={layer.id}
                type="button"
                onClick={() => setVisibleLayers((prev) => ({ ...prev, [layer.id]: !prev[layer.id] }))}
                className={`rounded-lg border px-2.5 py-1 font-semibold transition-all ${
                  visibleLayers[layer.id]
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-400'
                }`}
              >
                {layer.label} {visibleLayers[layer.id] ? '✓' : '✗'}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
            <p className="font-bold text-slate-900 mb-1">Estado de producción industrial:</p>
            <p>
              {visibleLayers.copper && visibleLayers.mask && visibleLayers.silk && visibleLayers.drill
                ? '✅ Paquete Gerber completo: pistas protegidas contra puentes, textos legibles y perforaciones alineadas.'
                : '⚠️ Falta alguna capa crítica: sin máscara se oxida el cobre, sin taladros los componentes no entran.'}
            </p>
          </div>
        </div>
      )}

      {/* STAGE 16: El desafío de la segunda versión (Auditoría DRC v1 vs v2) */}
      {practice.stageNumber === 16 && (
        <div className="mt-4 flex flex-col gap-4">
          <p className="text-xs text-slate-700 font-medium">
            Haz clic en los 3 errores detectados por el DRC para corregirlos y autorizar la fabricación v2:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'clearance', title: '1. Cruce peligroso', error: 'Separación < 0.20 mm', fix: 'Separar pistas 0.4 mm' },
              { id: 'traceWidth', title: '2. Pista muy delgada', error: 'Ancho 0.15 mm', fix: 'Engrosar a 0.50 mm' },
              { id: 'silkPolarity', title: '3. Falta polaridad', error: 'Sin marca (+) en D1', fix: 'Agregar (+ arriba)' },
            ].map((item) => {
              const isFixed = fixedBugs[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFixedBugs((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    isFixed
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                      : 'border-red-300 bg-red-50/70 text-red-950 hover:bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{item.title}</span>
                    <span className="text-[11px]">{isFixed ? '✅ Corregido' : '❌ Error'}</span>
                  </div>
                  <p className="mt-1 text-[11px] opacity-80">{isFixed ? item.fix : item.error}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">
              {Object.values(fixedBugs).every(Boolean)
                ? '🏆 ¡Auditoría completada! PCB Versión 2 aprobada para fabricación sin errores.'
                : `Progreso de auditoría DRC: ${Object.values(fixedBugs).filter(Boolean).length} de 3 corregidos.`}
            </span>
            <span className="font-mono text-xs text-slate-500">
              {Object.values(fixedBugs).every(Boolean) ? 'Estado: LIBERADO v2.0' : 'Estado: EN REVISIÓN v1.0'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
