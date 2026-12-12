import { AlertTriangle, CheckCircle2, Flame, RotateCw, ShieldAlert } from 'lucide-react';
import {
  calculateLedCircuit,
  getResistorColorBands,
  LED_SPECS,
  type LedColor,
} from '../../sim/electronics';

interface LedCircuitStageProps {
  supplyVoltage: number;
  resistance: number;
  ledColor: LedColor;
  polarity: 'forward' | 'reverse';
  isBurnedOut: boolean;
  flowRunning: boolean;
  presentationMode: boolean;
  onTogglePolarity: () => void;
  onReplaceLed: () => void;
}

export function LedCircuitStage({
  supplyVoltage,
  resistance,
  ledColor,
  polarity,
  isBurnedOut,
  flowRunning,
  presentationMode,
  onTogglePolarity,
  onReplaceLed,
}: LedCircuitStageProps) {
  const result = calculateLedCircuit({
    supplyVoltage,
    resistance,
    ledColor,
    polarity,
    isBurnedOut,
  });

  const ledSpec = LED_SPECS[ledColor];
  const bands = getResistorColorBands(resistance);
  const effectiveBurned = isBurnedOut || result.status === 'overload';
  const flowActive =
    flowRunning &&
    !effectiveBurned &&
    polarity === 'forward' &&
    result.currentMa > 0.2;

  const flowDuration = Math.max(0.35, Math.min(3.2, 24 / Math.max(5, result.currentMa)));
  const gaugePct = Math.min(100, (result.currentMa / 40) * 100);

  return (
    <div className="flex flex-col gap-4">
      {/* Stage action & state bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePolarity}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 whitespace-nowrap hover:bg-slate-50 transition-colors"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            {polarity === 'forward' ? 'Invertir polaridad del LED' : 'Restaurar polaridad directa'}
          </button>

          {effectiveBurned && (
            <button
              type="button"
              onClick={onReplaceLed}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-sky-700 transition-colors"
            >
              Reemplazar LED
            </button>
          )}
        </div>

        {/* Explicit Icon + Text Status (never hue-only) */}
        <div className="flex items-center gap-2 text-xs font-medium">
          {effectiveBurned ? (
            <span className="inline-flex items-center gap-1.5 text-red-700">
              <Flame className="h-4 w-4" aria-hidden="true" />
              {result.statusLabel}
            </span>
          ) : result.status === 'warning' ? (
            <span className="inline-flex items-center gap-1.5 text-amber-700">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              {result.statusLabel}
            </span>
          ) : result.status === 'reverse' || result.status === 'insufficient' ? (
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              {result.statusLabel}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {result.statusLabel}
            </span>
          )}
        </div>
      </div>

      {/* Main SVG Circuit */}
      <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
        <svg
          viewBox="0 0 600 280"
          className="h-auto w-full"
          role="img"
          aria-label={`Circuito LED ${ledSpec.label} con resistencia de ${resistance} ohmios`}
        >
          <defs>
            <filter id="shadow3d" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.18" />
            </filter>
            <radialGradient id="ledGloss" cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="35%" stopColor={ledSpec.glowHex} stopOpacity="0.85" />
              <stop offset="100%" stopColor={ledSpec.hex} stopOpacity="1" />
            </radialGradient>
            <linearGradient id="resistorBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>

          {/* Outer loop */}
          <rect
            x="64"
            y="52"
            width="368"
            height="176"
            rx="16"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="6"
            filter="url(#shadow3d)"
          />

          {flowActive && (
            <rect
              x="64"
              y="52"
              width="368"
              height="176"
              rx="16"
              fill="none"
              stroke="#0284C7"
              strokeWidth="4"
              strokeLinecap="round"
              className="electron-flow"
              style={{ ['--flow-duration' as string]: `${flowDuration}s` }}
            />
          )}

          {/* Battery */}
          <g transform="translate(32, 100)" filter="url(#shadow3d)">
            <rect x="0" y="0" width="64" height="80" rx="8" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
            <text x="32" y="20" textAnchor="middle" className="fill-red-600 font-mono text-[11px] font-semibold">
              + VCC
            </text>
            <line x1="18" y1="34" x2="46" y2="34" stroke="#0F172A" strokeWidth="3" />
            <line x1="23" y1="44" x2="41" y2="44" stroke="#475569" strokeWidth="2" />
            <text x="32" y="66" textAnchor="middle" className="fill-slate-900 font-mono text-sm font-semibold">
              {supplyVoltage.toFixed(1)} V
            </text>
          </g>

          {/* Color-coded Resistor on Top Wire */}
          <g transform="translate(168, 28)" filter="url(#shadow3d)">
            <rect x="0" y="6" width="136" height="36" rx="10" fill="url(#resistorBody)" stroke="#B45309" strokeWidth="2.5" />
            {/* 4 Color Bands */}
            <rect x="20" y="7" width="12" height="34" fill={bands[0].hex} />
            <rect x="44" y="7" width="12" height="34" fill={bands[1].hex} />
            <rect x="68" y="7" width="12" height="34" fill={bands[2].hex} />
            <rect x="104" y="7" width="10" height="34" fill={bands[3].hex} />
            <text x="68" y="60" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-semibold">
              R = {resistance} Ω
            </text>
          </g>

          {/* Polarized LED on Right Branch */}
          <g transform="translate(380, 86)" filter="url(#shadow3d)">
            {/* Glow halo when lit */}
            {!effectiveBurned && polarity === 'forward' && result.brightness > 0 && (
              <circle
                cx="52"
                cy="54"
                r={28 + result.brightness * 22}
                fill={ledSpec.glowHex}
                opacity={0.25 + result.brightness * 0.5}
              />
            )}

            {/* Anode / Cathode leads */}
            {polarity === 'forward' ? (
              <>
                {/* Top leg: Longer Anode (+) */}
                <line x1="52" y1="0" x2="52" y2="28" stroke="#DC2626" strokeWidth="3" />
                <text x="72" y="18" className="fill-red-700 text-[11px] font-semibold">
                  + Ánodo (pata larga)
                </text>
                {/* Bottom leg: Shorter Cathode (-) */}
                <line x1="52" y1="78" x2="52" y2="108" stroke="#475569" strokeWidth="3" />
                <text x="72" y="96" className="fill-slate-600 text-[11px] font-medium">
                  − Cátodo (pata corta)
                </text>
              </>
            ) : (
              <>
                {/* Reversed: Cathode on top */}
                <line x1="52" y1="0" x2="52" y2="28" stroke="#475569" strokeWidth="3" />
                <text x="72" y="18" className="fill-slate-700 text-[11px] font-semibold">
                  − Cátodo (invertido)
                </text>
                <line x1="52" y1="78" x2="52" y2="108" stroke="#DC2626" strokeWidth="3" />
                <text x="72" y="96" className="fill-red-700 text-[11px] font-medium">
                  + Ánodo abajo
                </text>
              </>
            )}

            {/* LED dome with volumetric gloss */}
            <path
              d="M 30 56 C 30 34, 74 34, 74 56 L 74 74 L 30 74 Z"
              fill={
                effectiveBurned
                  ? '#334155'
                  : polarity === 'forward' && result.brightness > 0
                    ? 'url(#ledGloss)'
                    : '#E2E8F0'
              }
              stroke={effectiveBurned ? '#0F172A' : '#475569'}
              strokeWidth="2"
              opacity={
                effectiveBurned
                  ? 1
                  : polarity === 'forward' && result.brightness > 0
                    ? 0.95
                    : 0.75
              }
            />
            <rect x="26" y="72" width="52" height="7" rx="2" fill="#64748B" />

            {/* Burned X mark */}
            {effectiveBurned && (
              <g stroke="#F87171" strokeWidth="3" strokeLinecap="round">
                <line x1="42" y1="45" x2="62" y2="65" />
                <line x1="62" y1="45" x2="42" y2="65" />
              </g>
            )}

            {/* Blocked sign */}
            {polarity === 'reverse' && !effectiveBurned && (
              <text x="52" y="60" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">
                BLOQ
              </text>
            )}
          </g>

          {/* Bottom live values */}
          <g transform="translate(170, 212)">
            <rect x="0" y="0" width="220" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="110" y="20" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-semibold">
              I = {result.currentMa.toFixed(1)} mA · Vf = {result.vf.toFixed(1)} V
            </text>
          </g>
        </svg>
      </div>

      {/* Current Safety Gauge + Resistor Color Band Legend */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Corriente en el LED</span>
            <span
              className={`font-mono tabular-nums font-semibold ${
                presentationMode ? 'text-base' : 'text-sm'
              } text-slate-900`}
            >
              {result.currentMa.toFixed(1)} mA / 20 mA ideal
            </span>
          </div>
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full transition-all duration-150 ${
                effectiveBurned
                  ? 'bg-red-600'
                  : result.status === 'warning'
                    ? 'bg-amber-500'
                    : 'bg-emerald-600'
              }`}
              style={{ width: `${gaugePct}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500">
            <span>0 mA</span>
            <span>20 mA seguro</span>
            <span>35 mA límite</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Código de colores ({resistance} Ω)</span>
            <span className="text-slate-500">4 bandas</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
            {bands.map((band, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span
                  className="inline-block h-3.5 w-3.5 rounded-sm border border-slate-300"
                  style={{ backgroundColor: band.hex }}
                  aria-hidden="true"
                />
                <span>{band.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
