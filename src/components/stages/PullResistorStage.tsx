import { AlertCircle, CheckCircle2, Hand, ToggleLeft, ToggleRight } from 'lucide-react';
import { calculatePullCircuit, type PullMode } from '../../sim/electronics';

interface PullResistorStageProps {
  mode: PullMode;
  isPressed: boolean;
  presentationMode: boolean;
  onModeChange: (mode: PullMode) => void;
  onSetPressed: (pressed: boolean) => void;
}

const MODE_LABELS: { id: PullMode; label: string }[] = [
  { id: 'switch', label: 'Switch fijo' },
  { id: 'pushbutton', label: 'Pulsador sin resistencia' },
  { id: 'pull-down', label: 'Pull-Down (10 kΩ)' },
  { id: 'pull-up', label: 'Pull-Up (10 kΩ)' },
];

export function PullResistorStage({
  mode,
  isPressed,
  presentationMode,
  onModeChange,
  onSetPressed,
}: PullResistorStageProps) {
  const result = calculatePullCircuit(mode, isPressed, 5);

  const signalBadge =
    result.nodeState === 'HIGH'
      ? {
          icon: CheckCircle2,
          text: `HIGH · ${result.nodeVoltage?.toFixed(1)} V`,
          cls: 'text-emerald-700',
        }
      : result.nodeState === 'LOW'
        ? {
            icon: CheckCircle2,
            text: `LOW · ${result.nodeVoltage?.toFixed(1)} V`,
            cls: 'text-sky-700',
          }
        : {
            icon: AlertCircle,
            text: 'FLOTANTE · Señal indefinida',
            cls: 'text-amber-700',
          };

  const SignalIcon = signalBadge.icon;

  return (
    <div className="flex flex-col gap-4">
      {/* Mode selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {MODE_LABELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onModeChange(item.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                mode === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${signalBadge.cls}`}>
          <SignalIcon className="h-4 w-4" aria-hidden="true" />
          {signalBadge.text}
        </span>
      </div>

      {/* Interactive Circuit Diagram */}
      <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
        <svg
          viewBox="0 0 560 275"
          className="h-auto w-full"
          role="img"
          aria-label={`Diagrama interactivo de ${mode}`}
        >
          {/* VCC Top Rail */}
          <line x1="60" y1="36" x2="500" y2="36" stroke="#DC2626" strokeWidth="3" />
          <text x="64" y="24" className="fill-red-700 font-mono text-xs font-semibold">
            + 5.0 V (VCC)
          </text>

          {/* GND Bottom Rail */}
          <line x1="60" y1="242" x2="500" y2="242" stroke="#334155" strokeWidth="3" />
          <text x="64" y="262" className="fill-slate-700 font-mono text-xs font-semibold">
            0.0 V (GND / Tierra)
          </text>

          {/* Left Branch depending on mode */}
          {mode === 'switch' || mode === 'pushbutton' ? (
            <>
              {/* Wire from VCC down to switch/button */}
              <line x1="160" y1="36" x2="160" y2="92" stroke="#DC2626" strokeWidth="3" />
              {/* Interactive Switch / Button Arm */}
              <circle cx="160" cy="92" r="5" fill="#0F172A" />
              <circle cx="160" cy="144" r="5" fill="#0F172A" />
              <line
                x1="160"
                y1="92"
                x2={isPressed ? 160 : 188}
                y2={isPressed ? 144 : 132}
                stroke={isPressed ? '#059669' : '#D97706'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text x="200" y="122" className="fill-slate-700 text-xs font-medium">
                {mode === 'switch'
                  ? isPressed
                    ? 'Switch cerrado'
                    : 'Switch abierto'
                  : isPressed
                    ? 'Pulsador presionado'
                    : 'Pulsador suelto'}
              </text>
              {/* Wire from switch bottom to Signal Node */}
              <line
                x1="160"
                y1="144"
                x2="310"
                y2="144"
                stroke={
                  result.nodeState === 'HIGH'
                    ? '#059669'
                    : result.nodeState === 'FLOATING'
                      ? '#D97706'
                      : '#64748B'
                }
                strokeWidth="3"
                strokeDasharray={result.nodeState === 'FLOATING' ? '6 5' : undefined}
              />
            </>
          ) : mode === 'pull-down' ? (
            <>
              {/* Button at top (VCC -> Node) */}
              <line x1="160" y1="36" x2="160" y2="76" stroke="#DC2626" strokeWidth="3" />
              <circle cx="160" cy="76" r="5" fill="#0F172A" />
              <circle cx="160" cy="124" r="5" fill="#0F172A" />
              <line
                x1="160"
                y1="76"
                x2={isPressed ? 160 : 186}
                y2={isPressed ? 124 : 112}
                stroke={isPressed ? '#059669' : '#64748B'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text x="196" y="102" className="fill-slate-700 text-xs font-medium">
                Pulsador
              </text>

              {/* Node junction at y=144 */}
              <line x1="160" y1="124" x2="160" y2="160" stroke="#0284C7" strokeWidth="3" />
              <line x1="160" y1="144" x2="310" y2="144" stroke="#0284C7" strokeWidth="3" />

              {/* 10k Pull-Down resistor to GND */}
              <rect x="142" y="160" width="36" height="58" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
              <text x="160" y="193" textAnchor="middle" className="fill-amber-900 font-mono text-[11px] font-semibold">
                10kΩ
              </text>
              <text x="190" y="193" className="fill-slate-600 text-xs">
                Pull-Down a GND
              </text>
              <line x1="160" y1="218" x2="160" y2="242" stroke="#334155" strokeWidth="3" />
            </>
          ) : (
            <>
              {/* Pull-Up: 10k resistor from VCC to Node */}
              <line x1="160" y1="36" x2="160" y2="56" stroke="#DC2626" strokeWidth="3" />
              <rect x="142" y="56" width="36" height="58" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
              <text x="160" y="89" textAnchor="middle" className="fill-amber-900 font-mono text-[11px] font-semibold">
                10kΩ
              </text>
              <text x="190" y="89" className="fill-slate-600 text-xs">
                Pull-Up a VCC
              </text>
              <line x1="160" y1="114" x2="160" y2="156" stroke="#0284C7" strokeWidth="3" />
              <line x1="160" y1="144" x2="310" y2="144" stroke="#0284C7" strokeWidth="3" />

              {/* Button at bottom (Node -> GND) */}
              <circle cx="160" cy="156" r="5" fill="#0F172A" />
              <circle cx="160" cy="204" r="5" fill="#0F172A" />
              <line
                x1="160"
                y1="156"
                x2={isPressed ? 160 : 186}
                y2={isPressed ? 204 : 192}
                stroke={isPressed ? '#0284C7' : '#64748B'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text x="196" y="184" className="fill-slate-700 text-xs font-medium">
                Pulsador a GND
              </text>
              <line x1="160" y1="204" x2="160" y2="242" stroke="#334155" strokeWidth="3" />
            </>
          )}

          {/* Measurement Node + Output LED */}
          <circle cx="310" cy="144" r="7" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <text x="310" y="128" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-semibold">
            Nodo de señal
          </text>

          {/* Wire from signal node to LED and Multimeter box */}
          <line x1="310" y1="144" x2="430" y2="144" stroke="#94A3B8" strokeWidth="2.5" />

          {/* LED indicator */}
          <g transform="translate(415, 144)">
            <line x1="25" y1="0" x2="25" y2="24" stroke="#94A3B8" strokeWidth="2.5" />
            {result.ledOn && (
              <circle cx="25" cy="40" r="26" fill="#6EE7B7" opacity="0.45" />
            )}
            <circle
              cx="25"
              cy="40"
              r="14"
              fill={result.ledOn ? '#10B981' : '#E2E8F0'}
              stroke="#475569"
              strokeWidth="2"
            />
            <line x1="25" y1="54" x2="25" y2="98" stroke="#334155" strokeWidth="2.5" />
            <text x="50" y="44" className="fill-slate-700 text-xs font-medium">
              {result.ledOn ? 'LED encendido' : 'LED apagado'}
            </text>
          </g>

          {/* Digital State Meter Card inside SVG */}
          <g transform="translate(320, 56)">
            <rect x="0" y="0" width="176" height="58" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="12" y="20" className="fill-slate-500 text-[11px] font-medium">
              Lectura del pin / multímetro
            </text>
            <text
              x="12"
              y="44"
              className={`font-mono text-base font-semibold ${
                result.nodeState === 'HIGH'
                  ? 'fill-emerald-700'
                  : result.nodeState === 'LOW'
                    ? 'fill-sky-700'
                    : 'fill-amber-700'
              }`}
            >
              {result.nodeVoltage !== null
                ? `${result.nodeVoltage.toFixed(2)} V (${result.nodeState})`
                : '??? V (FLOTANTE)'}
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Switch/Button Controls + Clear Explanation */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          {mode === 'switch' ? (
            <button
              type="button"
              onClick={() => onSetPressed(!isPressed)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                isPressed
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isPressed ? (
                <ToggleRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ToggleLeft className="h-4 w-4" aria-hidden="true" />
              )}
              {isPressed ? 'Apagar switch' : 'Encender switch'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onPointerDown={() => onSetPressed(true)}
                onPointerUp={() => onSetPressed(false)}
                onPointerLeave={() => onSetPressed(false)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') onSetPressed(true);
                }}
                onKeyUp={() => onSetPressed(false)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isPressed
                    ? 'bg-sky-700 text-white'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                <Hand className="h-4 w-4" aria-hidden="true" />
                Mantener presionado
              </button>
              <button
                type="button"
                onClick={() => onSetPressed(!isPressed)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
              >
                {isPressed ? 'Soltar botón' : 'Fijar presionado'}
              </button>
            </>
          )}
        </div>

        <p className={`max-w-md text-slate-600 ${presentationMode ? 'text-sm' : 'text-xs'}`}>
          {result.explanation}
        </p>
      </div>
    </div>
  );
}
