import { AlertTriangle, CheckCircle2, Volume2, VolumeX } from 'lucide-react';
import {
  DIAGNOSTIC_SCENARIO_META,
  measureMultimeter,
  type CircuitNodeId,
  type DiagnosticScenario,
  type MultimeterMode,
} from '../../sim/electronics';

interface MultimeterStageProps {
  scenario: DiagnosticScenario;
  mode: MultimeterMode;
  redProbe: CircuitNodeId;
  blackProbe: CircuitNodeId;
  soundEnabled: boolean;
  presentationMode: boolean;
  onScenarioChange: (scenario: DiagnosticScenario) => void;
  onModeChange: (mode: MultimeterMode) => void;
  onRedProbeChange: (node: CircuitNodeId) => void;
  onBlackProbeChange: (node: CircuitNodeId) => void;
  onToggleSound: () => void;
}

const MODES: { id: MultimeterMode; label: string; short: string }[] = [
  { id: 'voltage', label: 'Voltaje (V DC)', short: 'V' },
  { id: 'continuity', label: 'Continuidad', short: 'CONT' },
  { id: 'resistance', label: 'Resistencia (Ω)', short: 'Ω' },
  { id: 'current', label: 'Corriente (mA)', short: 'mA' },
];

const NODES: { id: CircuitNodeId; label: string; xPct: string; yPct: string }[] = [
  { id: 'VCC', label: 'VCC (+5V)', xPct: '16%', yPct: '24%' },
  { id: 'N1', label: 'N1 (Antes LED)', xPct: '52%', yPct: '24%' },
  { id: 'N2', label: 'N2 (Después LED)', xPct: '82%', yPct: '56%' },
  { id: 'GND', label: 'GND (0V)', xPct: '26%', yPct: '78%' },
];

export function MultimeterStage({
  scenario,
  mode,
  redProbe,
  blackProbe,
  soundEnabled,
  presentationMode,
  onScenarioChange,
  onModeChange,
  onRedProbeChange,
  onBlackProbeChange,
  onToggleSound,
}: MultimeterStageProps) {
  const measurement = measureMultimeter(scenario, mode, redProbe, blackProbe);
  const meta = DIAGNOSTIC_SCENARIO_META[scenario];

  return (
    <div className="flex flex-col gap-4">
      {/* Scenario Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(Object.keys(DIAGNOSTIC_SCENARIO_META) as DiagnosticScenario[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onScenarioChange(key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                scenario === key
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {DIAGNOSTIC_SCENARIO_META[key].title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          )}
          {soundEnabled ? 'Sonido pitido activo' : 'Sonido silenciado'}
        </button>
      </div>

      {/* Circuit Under Test + Digital Multimeter */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Test Circuit with clickable test nodes */}
        <div className="lab-grid-bg relative rounded-xl border border-slate-200 p-4 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-700">Circuito bajo prueba</span>
            <span className="text-slate-500">{meta.summary}</span>
          </div>

          <div className="relative">
            <svg
              viewBox="0 0 460 250"
              className="h-auto w-full"
              role="img"
              aria-label={`Circuito de diagnóstico: ${meta.title}`}
            >
              {/* Main loop */}
              <path
                d="M 74 60 L 240 60 L 380 60 L 380 195 L 120 195 L 74 195 L 74 60"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="5"
              />

              {/* Fault markers */}
              {scenario === 'broken-wire' && (
                <g>
                  <rect x="210" y="185" width="46" height="20" fill="#FFFFFF" />
                  <line x1="210" y1="195" x2="222" y2="184" stroke="#DC2626" strokeWidth="3" />
                  <line x1="244" y1="184" x2="256" y2="195" stroke="#DC2626" strokeWidth="3" />
                  <text x="233" y="176" textAnchor="middle" className="fill-red-700 text-[11px] font-semibold">
                    Cable roto
                  </text>
                </g>
              )}

              {scenario === 'short-circuit' && (
                <g>
                  <line
                    x1="240"
                    y1="60"
                    x2="240"
                    y2="195"
                    stroke="#DC2626"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />
                  <text x="248" y="132" className="fill-red-700 text-[11px] font-semibold">
                    Corto a GND
                  </text>
                </g>
              )}

              {/* 5V Battery */}
              <g transform="translate(46, 98)">
                <rect x="0" y="0" width="56" height="62" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                <text x="28" y="24" textAnchor="middle" className="fill-red-600 font-mono text-xs font-semibold">
                  +5V
                </text>
                <text x="28" y="46" textAnchor="middle" className="fill-slate-700 font-mono text-xs">
                  GND
                </text>
              </g>

              {/* 330 ohm resistor */}
              <g transform="translate(120, 44)">
                <rect x="0" y="0" width="84" height="32" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
                <text x="42" y="20" textAnchor="middle" className="fill-amber-900 font-mono text-xs font-semibold">
                  330 Ω
                </text>
              </g>

              {/* LED on right */}
              <g transform="translate(352, 66)">
                {meta.ledLit && <circle cx="28" cy="34" r="24" fill="#6EE7B7" opacity="0.5" />}
                <circle
                  cx="28"
                  cy="34"
                  r="16"
                  fill={meta.ledLit ? '#10B981' : '#E2E8F0'}
                  stroke="#475569"
                  strokeWidth="2"
                />
                <text x="28" y="66" textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
                  {scenario === 'reversed-led' ? 'LED (al revés)' : meta.ledLit ? 'LED ON' : 'LED OFF'}
                </text>
              </g>

              {/* Node Labels */}
              <circle cx="74" cy="60" r="7" fill={redProbe === 'VCC' ? '#DC2626' : blackProbe === 'VCC' ? '#0F172A' : '#FFFFFF'} stroke="#0284C7" strokeWidth="2.5" />
              <text x="74" y="42" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold">
                VCC
              </text>

              <circle cx="240" cy="60" r="7" fill={redProbe === 'N1' ? '#DC2626' : blackProbe === 'N1' ? '#0F172A' : '#FFFFFF'} stroke="#0284C7" strokeWidth="2.5" />
              <text x="240" y="42" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold">
                N1
              </text>

              <circle cx="380" cy="172" r="7" fill={redProbe === 'N2' ? '#DC2626' : blackProbe === 'N2' ? '#0F172A' : '#FFFFFF'} stroke="#0284C7" strokeWidth="2.5" />
              <text x="410" y="176" className="fill-slate-900 font-mono text-[11px] font-semibold">
                N2
              </text>

              <circle cx="120" cy="195" r="7" fill={redProbe === 'GND' ? '#DC2626' : blackProbe === 'GND' ? '#0F172A' : '#FFFFFF'} stroke="#0284C7" strokeWidth="2.5" />
              <text x="120" y="222" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold">
                GND
              </text>
            </svg>
          </div>

          {/* Accessible Probe Selectors */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <span className="mb-1.5 block text-[11px] font-semibold text-red-700">
                Punta Roja (+)
              </span>
              <div className="flex flex-wrap gap-1">
                {NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => onRedProbeChange(node.id)}
                    aria-label={`Colocar punta roja en ${node.id}`}
                    className={`rounded px-2 py-1 font-mono text-xs font-medium transition-colors ${
                      redProbe === node.id
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {node.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <span className="mb-1.5 block text-[11px] font-semibold text-slate-800">
                Punta Negra (COM)
              </span>
              <div className="flex flex-wrap gap-1">
                {NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => onBlackProbeChange(node.id)}
                    aria-label={`Colocar punta negra en ${node.id}`}
                    className={`rounded px-2 py-1 font-mono text-xs font-medium transition-colors ${
                      blackProbe === node.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {node.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Digital Multimeter Instrument */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-4 text-white lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span className="font-medium text-slate-200">Multímetro digital</span>
              <span className="font-mono">
                {redProbe} → {blackProbe}
              </span>
            </div>

            {/* LCD Screen */}
            <div className="rounded-lg bg-emerald-50 p-4 text-slate-900">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>{MODES.find((m) => m.id === mode)?.label}</span>
                {measurement.continuityBeep && (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Pitido activo
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-3xl font-bold tracking-tight">{measurement.display}</span>
                <span className="text-sm font-medium text-slate-700">{measurement.unit}</span>
              </div>
            </div>

            {/* Mode Dial Buttons */}
            <div className="mt-4">
              <span className="mb-2 block text-xs font-medium text-slate-300">
                Selector de medición
              </span>
              <div className="grid grid-cols-2 gap-2">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onModeChange(m.id)}
                    className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      mode === m.id
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span className="mr-1.5 font-mono font-bold">{m.short}</span>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-slate-700 bg-slate-800/80 p-3">
            <div className="flex items-start gap-2">
              {measurement.status === 'fault' ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              )}
              <p className={`text-slate-200 ${presentationMode ? 'text-sm' : 'text-xs'}`}>
                {measurement.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
