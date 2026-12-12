import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Layers,
  SplitSquareHorizontal,
  Wrench,
} from 'lucide-react';
import {
  evaluatePcbDesign,
  type GerberLayer,
  type PcbRevision,
  type PcbViewMode,
  type SolderJointQuality,
} from '../../sim/electronics';

interface PcbStageProps {
  viewMode: PcbViewMode;
  revision: PcbRevision;
  activeLayers: GerberLayer[];
  solderJoint: SolderJointQuality;
  presentationMode: boolean;
  onViewModeChange: (mode: PcbViewMode) => void;
  onRevisionChange: (rev: PcbRevision) => void;
  onToggleLayer: (layer: GerberLayer) => void;
  onSolderJointChange: (joint: SolderJointQuality) => void;
}

type HighlightPart = 'none' | 'R1' | 'D1' | 'SW1' | 'VCC';

const LAYER_LABELS: { id: GerberLayer; label: string; fileExt: string }[] = [
  { id: 'copper', label: 'Pistas de cobre', fileExt: '.GBL / B.Cu' },
  { id: 'mask', label: 'Máscara antisoldante', fileExt: '.GBS / B.Mask' },
  { id: 'silkscreen', label: 'Serigrafía', fileExt: '.GTO / F.SilkS' },
  { id: 'drill', label: 'Perforaciones THT', fileExt: '.DRL / Drill' },
];

const SOLDER_OPTIONS: { id: SolderJointQuality; label: string }[] = [
  { id: 'good', label: 'Junta correcta (cono)' },
  { id: 'cold', label: 'Junta fría' },
  { id: 'bridge', label: 'Puente de estaño' },
  { id: 'insufficient', label: 'Estaño insuficiente' },
];

export function PcbStage({
  viewMode,
  revision,
  activeLayers,
  solderJoint,
  presentationMode,
  onViewModeChange,
  onRevisionChange,
  onToggleLayer,
  onSolderJointChange,
}: PcbStageProps) {
  const [highlightPart, setHighlightPart] = useState<HighlightPart>('R1');

  const evalResult = evaluatePcbDesign({
    revision,
    activeLayers,
    solderJoint,
  });

  const hasCopper = activeLayers.includes('copper');
  const hasMask = activeLayers.includes('mask');
  const hasSilk = activeLayers.includes('silkscreen');
  const hasDrill = activeLayers.includes('drill');

  return (
    <div className="flex flex-col gap-4">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onViewModeChange('representations')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              viewMode === 'representations'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <SplitSquareHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Esquemático ↔ PCB
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('gerber-drc')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              viewMode === 'gerber-drc'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Capas Gerber y DRC
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('tht-soldering')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              viewMode === 'tht-soldering'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            Soldadura THT
          </button>
        </div>

        {viewMode === 'gerber-drc' && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              evalResult.gerberReady ? 'text-emerald-700' : 'text-red-700'
            }`}
          >
            {evalResult.gerberReady ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                DRC aprobado · Gerber listo
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                {!evalResult.drcPassed
                  ? `${evalResult.drcErrors.length} errores DRC en v1`
                  : `Faltan ${evalResult.missingLayers.length} capas Gerber`}
              </>
            )}
          </span>
        )}
      </div>

      {/* VIEW 1: Schematic <-> PCB Footprint Correspondence */}
      {viewMode === 'representations' && (
        <>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-slate-700">
              Resaltar correspondencia:
            </span>
            {(
              [
                { id: 'R1', label: 'Resistencia R1 (330 Ω)' },
                { id: 'D1', label: 'Diodo LED D1' },
                { id: 'SW1', label: 'Pulsador SW1' },
                { id: 'VCC', label: 'Pista +5V (VCC)' },
              ] as { id: HighlightPart; label: string }[]
            ).map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setHighlightPart(part.id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  highlightPart === part.id
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {part.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Schematic View */}
            <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium text-slate-800">
                  1. Esquemático (lógica eléctrica)
                </span>
                <span>Símbolos y netlist</span>
              </div>
              <svg
                viewBox="0 0 340 230"
                className="h-auto w-full"
                role="img"
                aria-label="Diagrama esquemático de circuito LED con pulsador"
              >
                {/* VCC Rail */}
                <line
                  x1="50"
                  y1="42"
                  x2="130"
                  y2="42"
                  stroke={highlightPart === 'VCC' ? '#0284C7' : '#334155'}
                  strokeWidth={highlightPart === 'VCC' ? 4 : 2.5}
                />
                <text x="50" y="32" className="fill-red-700 font-mono text-xs font-semibold">
                  +5V (J1)
                </text>

                {/* SW1 Symbol */}
                <g>
                  <circle
                    cx="130"
                    cy="42"
                    r="4"
                    fill={highlightPart === 'SW1' ? '#0284C7' : '#0F172A'}
                  />
                  <line
                    x1="130"
                    y1="42"
                    x2="170"
                    y2="28"
                    stroke={highlightPart === 'SW1' ? '#0284C7' : '#0F172A'}
                    strokeWidth="3"
                  />
                  <circle
                    cx="174"
                    cy="42"
                    r="4"
                    fill={highlightPart === 'SW1' ? '#0284C7' : '#0F172A'}
                  />
                  <text
                    x="152"
                    y="66"
                    textAnchor="middle"
                    className={`font-mono text-xs font-semibold ${
                      highlightPart === 'SW1' ? 'fill-sky-700' : 'fill-slate-700'
                    }`}
                  >
                    SW1
                  </text>
                </g>

                {/* Wire SW1 to R1 */}
                <line x1="174" y1="42" x2="215" y2="42" stroke="#334155" strokeWidth="2.5" />

                {/* R1 Zigzag */}
                <g>
                  <rect
                    x="210"
                    y="24"
                    width="68"
                    height="36"
                    rx="6"
                    fill={highlightPart === 'R1' ? '#E0F2FE' : 'transparent'}
                    stroke={highlightPart === 'R1' ? '#0284C7' : 'none'}
                  />
                  <path
                    d="M 215 42 L 222 34 L 230 50 L 238 34 L 246 50 L 254 34 L 262 50 L 270 42"
                    fill="none"
                    stroke={highlightPart === 'R1' ? '#0284C7' : '#B45309'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="244"
                    y="74"
                    textAnchor="middle"
                    className={`font-mono text-xs font-semibold ${
                      highlightPart === 'R1' ? 'fill-sky-700' : 'fill-slate-700'
                    }`}
                  >
                    R1 (330 Ω)
                  </text>
                </g>

                {/* Wire down to D1 */}
                <line x1="270" y1="42" x2="290" y2="42" stroke="#334155" strokeWidth="2.5" />
                <line x1="290" y1="42" x2="290" y2="105" stroke="#334155" strokeWidth="2.5" />

                {/* D1 Diode symbol */}
                <g>
                  <rect
                    x="252"
                    y="96"
                    width="74"
                    height="56"
                    rx="8"
                    fill={highlightPart === 'D1' ? '#E0F2FE' : 'transparent'}
                    stroke={highlightPart === 'D1' ? '#0284C7' : 'none'}
                  />
                  <polygon
                    points="276,108 304,108 290,132"
                    fill={highlightPart === 'D1' ? '#0284C7' : '#EF4444'}
                  />
                  <line x1="274" y1="134" x2="306" y2="134" stroke="#0F172A" strokeWidth="2.5" />
                  <text
                    x="244"
                    y="128"
                    textAnchor="end"
                    className={`font-mono text-xs font-semibold ${
                      highlightPart === 'D1' ? 'fill-sky-700' : 'fill-slate-700'
                    }`}
                  >
                    D1 (LED)
                  </text>
                </g>

                {/* Return to GND */}
                <path
                  d="M 290 134 L 290 185 L 50 185 L 50 42"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.5"
                />
                <text x="50" y="206" className="fill-slate-700 font-mono text-xs font-semibold">
                  GND (−)
                </text>
              </svg>
            </div>

            {/* PCB Layout View */}
            <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium text-slate-800">
                  2. Layout PCB (placa física y huellas)
                </span>
                <span>Pistas de cobre + pads</span>
              </div>
              <svg
                viewBox="0 0 340 230"
                className="h-auto w-full"
                role="img"
                aria-label="Layout de placa de circuito impreso PCB"
              >
                {/* Green FR4 Solder Mask Board */}
                <rect
                  x="22"
                  y="20"
                  width="296"
                  height="190"
                  rx="12"
                  fill="#065F46"
                  stroke="#064E3B"
                  strokeWidth="3"
                />

                {/* Copper traces */}
                <path
                  d="M 56 76 L 56 54 L 120 54"
                  fill="none"
                  stroke={highlightPart === 'VCC' ? '#38BDF8' : '#34D399'}
                  strokeWidth={highlightPart === 'VCC' ? 6 : 4}
                  strokeLinecap="round"
                />
                <path
                  d="M 164 54 L 204 54 L 204 72"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M 272 72 L 284 72 L 284 128"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M 284 158 L 284 178 L 56 178 L 56 112"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* J1 Power Header */}
                <g>
                  <rect x="40" y="62" width="32" height="64" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="56" cy="76" r="7" fill="#FBBF24" />
                  <circle cx="56" cy="76" r="3" fill="#0F172A" />
                  <circle cx="56" cy="112" r="7" fill="#FBBF24" />
                  <circle cx="56" cy="112" r="3" fill="#0F172A" />
                  <text x="56" y="144" textAnchor="middle" className="fill-white font-mono text-[10px]">
                    J1 (+/−)
                  </text>
                </g>

                {/* SW1 Footprint */}
                <g>
                  <rect
                    x="110"
                    y="38"
                    width="64"
                    height="40"
                    rx="4"
                    fill={highlightPart === 'SW1' ? 'rgba(56,189,248,0.28)' : 'none'}
                    stroke={highlightPart === 'SW1' ? '#38BDF8' : '#FFFFFF'}
                    strokeWidth={highlightPart === 'SW1' ? 2.5 : 1.5}
                  />
                  <circle cx="120" cy="54" r="7" fill="#FBBF24" />
                  <circle cx="120" cy="54" r="3" fill="#0F172A" />
                  <circle cx="164" cy="54" r="7" fill="#FBBF24" />
                  <circle cx="164" cy="54" r="3" fill="#0F172A" />
                  <text x="142" y="94" textAnchor="middle" className="fill-white font-mono text-[11px] font-semibold">
                    SW1
                  </text>
                </g>

                {/* R1 Footprint */}
                <g>
                  <rect
                    x="194"
                    y="56"
                    width="88"
                    height="32"
                    rx="4"
                    fill={highlightPart === 'R1' ? 'rgba(56,189,248,0.28)' : 'none'}
                    stroke={highlightPart === 'R1' ? '#38BDF8' : '#FFFFFF'}
                    strokeWidth={highlightPart === 'R1' ? 2.5 : 1.5}
                  />
                  <circle cx="204" cy="72" r="7" fill="#FBBF24" />
                  <circle cx="204" cy="72" r="3" fill="#0F172A" />
                  <circle cx="272" cy="72" r="7" fill="#FBBF24" />
                  <circle cx="272" cy="72" r="3" fill="#0F172A" />
                  <text x="238" y="104" textAnchor="middle" className="fill-white font-mono text-[11px] font-semibold">
                    R1 330Ω
                  </text>
                </g>

                {/* D1 LED Footprint */}
                <g>
                  <circle
                    cx="284"
                    cy="143"
                    r="24"
                    fill={highlightPart === 'D1' ? 'rgba(56,189,248,0.28)' : 'none'}
                    stroke={highlightPart === 'D1' ? '#38BDF8' : '#FFFFFF'}
                    strokeWidth={highlightPart === 'D1' ? 2.5 : 1.5}
                  />
                  <circle cx="284" cy="128" r="7" fill="#FBBF24" />
                  <circle cx="284" cy="128" r="3" fill="#0F172A" />
                  <circle cx="284" cy="158" r="7" fill="#FBBF24" />
                  <circle cx="284" cy="158" r="3" fill="#0F172A" />
                  <text x="242" y="147" textAnchor="end" className="fill-white font-mono text-[11px] font-semibold">
                    D1 (+)
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </>
      )}

      {/* VIEW 2: Gerber Layers & DRC Revision v1 vs v2 */}
      {viewMode === 'gerber-drc' && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => onRevisionChange('v1-flawed')}
                className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  revision === 'v1-flawed'
                    ? 'bg-white text-red-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Versión 1 (con fallos DRC)
              </button>
              <button
                type="button"
                onClick={() => onRevisionChange('v2-fixed')}
                className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  revision === 'v2-fixed'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Versión 2 (corregida)
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LAYER_LABELS.map((layer) => {
                const active = activeLayers.includes(layer.id);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => onToggleLayer(layer.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
            <svg
              viewBox="0 0 540 240"
              className="h-auto w-full"
              role="img"
              aria-label={`Visor de capas Gerber en ${revision}`}
            >
              {/* Bare fiberglass substrate (FR4) */}
              <rect
                x="60"
                y="22"
                width="420"
                height="196"
                rx="14"
                fill={hasMask ? '#065F46' : '#D6D3C4'}
                stroke="#334155"
                strokeWidth="2.5"
              />

              {/* Copper Layer */}
              {hasCopper && (
                <g>
                  <path
                    d="M 110 80 L 110 56 L 200 56"
                    fill="none"
                    stroke={hasMask ? '#34D399' : '#D97706'}
                    strokeWidth={revision === 'v1-flawed' ? 2 : 6}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 250 56 L 330 56 L 330 92"
                    fill="none"
                    stroke={hasMask ? '#34D399' : '#D97706'}
                    strokeWidth={revision === 'v1-flawed' ? 2 : 6}
                    strokeLinecap="round"
                  />
                  {/* Return GND trace */}
                  <path
                    d={
                      revision === 'v1-flawed'
                        ? 'M 330 154 L 330 176 L 110 176 L 110 132'
                        : 'M 330 154 L 330 184 L 110 184 L 110 132'
                    }
                    fill="none"
                    stroke={hasMask ? '#34D399' : '#D97706'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* v1 deliberate clearance violation */}
                  {revision === 'v1-flawed' && (
                    <path
                      d="M 110 80 L 185 170"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="3"
                    />
                  )}

                  {/* Copper Pads */}
                  {[
                    [110, 80],
                    [110, 132],
                    [200, 56],
                    [250, 56],
                    [330, 92],
                    [330, 154],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="9" fill="#FBBF24" />
                  ))}
                </g>
              )}

              {/* Drill holes */}
              {hasDrill && (
                <g>
                  {[
                    [110, 80],
                    [110, 132],
                    [200, 56],
                    [250, 56],
                    [330, 92],
                    [330, 154],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#0F172A" />
                  ))}
                </g>
              )}

              {/* Silkscreen */}
              {hasSilk && (
                <g
                  className="font-mono text-xs font-semibold"
                  fill={hasMask ? '#FFFFFF' : '#0F172A'}
                  stroke={hasMask ? '#FFFFFF' : '#0F172A'}
                >
                  <rect x="184" y="42" width="82" height="28" rx="4" fill="none" strokeWidth="1.5" />
                  <text x="225" y="88" textAnchor="middle" stroke="none">R1 330Ω</text>
                  <circle cx="330" cy="123" r="38" fill="none" strokeWidth="1.5" />
                  <text x="382" y="126" stroke="none">D1 {revision === 'v2-fixed' ? '(+ arriba)' : ''}</text>
                  <text x="86" y="110" textAnchor="end" stroke="none">J1</text>
                </g>
              )}

              {/* DRC Error Callouts on v1 */}
              {revision === 'v1-flawed' && (
                <g>
                  <circle cx="150" cy="125" r="20" fill="rgba(220,38,38,0.22)" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 3" />
                  <text x="176" y="122" className="fill-red-200 font-mono text-[11px] font-bold">
                    DRC: Corto
                  </text>
                  <text x="176" y="137" className="fill-red-200 font-mono text-[11px] font-bold">
                    sep. &lt; 0.2 mm
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* DRC Report */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            {evalResult.drcPassed ? (
              <p className="text-xs font-medium text-emerald-800">
                Verificación DRC limpia: separación correcta entre pistas, ancho suficiente (0.40 mm) y serigrafía de polaridad completa.
              </p>
            ) : (
              <ul className="space-y-1.5 text-xs text-red-800">
                {evalResult.drcErrors.map((err, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {/* VIEW 3: THT Soldering Technique Cross-Section */}
      {viewMode === 'tht-soldering' && (
        <>
          <div className="flex flex-wrap items-center gap-1.5">
            {SOLDER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSolderJointChange(opt.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  solderJoint === opt.id
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
            <svg
              viewBox="0 0 500 230"
              className="h-auto w-full"
              role="img"
              aria-label={`Corte transversal de junta de soldadura THT: ${evalResult.solderLabel}`}
            >
              {/* PCB Substrate (FR4) */}
              <rect x="60" y="136" width="380" height="36" rx="4" fill="#065F46" />
              <text x="74" y="159" className="fill-emerald-100 text-[11px] font-medium">
                Placa PCB (fibra de vidrio FR4)
              </text>

              {/* Copper Pad(s) */}
              <rect x="195" y="128" width="110" height="8" rx="2" fill="#F59E0B" />
              {solderJoint === 'bridge' && (
                <rect x="335" y="128" width="80" height="8" rx="2" fill="#F59E0B" />
              )}

              {/* Component Lead (Through-Hole) */}
              <rect x="242" y="34" width="16" height="162" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <text x="270" y="54" className="fill-slate-700 text-xs font-medium">
                Patita del componente (THT)
              </text>

              {/* Solder Joint Shape */}
              {solderJoint === 'good' && (
                <path
                  d="M 204 128 Q 238 118, 242 78 L 258 78 Q 262 118, 296 128 Z"
                  fill="#CBD5E1"
                  stroke="#64748B"
                  strokeWidth="2"
                />
              )}
              {solderJoint === 'cold' && (
                <ellipse
                  cx="250"
                  cy="108"
                  rx="24"
                  ry="22"
                  fill="#64748B"
                  stroke="#334155"
                  strokeWidth="2"
                />
              )}
              {solderJoint === 'bridge' && (
                <>
                  <rect x="368" y="64" width="14" height="128" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
                  <path
                    d="M 200 128 Q 230 92, 260 92 Q 315 88, 395 128 Z"
                    fill="#CBD5E1"
                    stroke="#DC2626"
                    strokeWidth="2.5"
                  />
                  <text x="320" y="82" textAnchor="middle" className="fill-red-700 font-mono text-xs font-bold">
                    Corto por puente
                  </text>
                </>
              )}
              {solderJoint === 'insufficient' && (
                <circle
                  cx="250"
                  cy="92"
                  r="13"
                  fill="#CBD5E1"
                  stroke="#D97706"
                  strokeWidth="2"
                />
              )}
            </svg>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4">
            {evalResult.solderStatus === 'nominal' ? (
              <Flame className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertTriangle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  evalResult.solderStatus === 'fault' ? 'text-red-600' : 'text-amber-600'
                }`}
                aria-hidden="true"
              />
            )}
            <div>
              <p className="text-xs font-semibold text-slate-900">
                {evalResult.solderLabel}
              </p>
              <p className={`mt-0.5 text-slate-600 ${presentationMode ? 'text-sm' : 'text-xs'}`}>
                {evalResult.solderExplanation}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
