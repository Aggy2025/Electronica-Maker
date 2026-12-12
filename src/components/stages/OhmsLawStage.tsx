import { useState } from 'react';
import { Droplets, Activity, Triangle, Zap } from 'lucide-react';
import {
  calculateOhmsLaw,
  evaluateMaterialBridge,
  TEST_MATERIALS,
  type TestMaterialId,
} from '../../sim/electronics';

export type OhmAuxView = 'hydraulic' | 'curve' | 'materials' | 'none';

interface OhmsLawStageProps {
  voltage: number;
  resistance: number;
  flowRunning: boolean;
  presentationMode: boolean;
  auxView: OhmAuxView;
  onAuxViewChange: (view: OhmAuxView) => void;
}

type TriangleFocus = 'V' | 'I' | 'R';

export function OhmsLawStage({
  voltage,
  resistance,
  flowRunning,
  presentationMode,
  auxView,
  onAuxViewChange,
}: OhmsLawStageProps) {
  const [triangleFocus, setTriangleFocus] = useState<TriangleFocus>('I');
  const [selectedMaterial, setSelectedMaterial] = useState<TestMaterialId>('copper');

  const result = calculateOhmsLaw(voltage, resistance);
  const materialResult = evaluateMaterialBridge(selectedMaterial, voltage);
  const flowActive = flowRunning && result.flowDurationSec > 0;

  // Hydraulic visual proportions
  const waterHeightPct = Math.min(100, Math.max(10, (voltage / 12) * 100));
  const valveOpeningPct = Math.min(100, Math.max(12, 100 - ((resistance - 100) / 2100) * 85));

  // I-V Curve SVG coordinates (V: 0..12, I: 0..120mA)
  const curveMaxMa = 120;
  const xEnd = 240;
  const iAt12V = (12 / resistance) * 1000;
  const clampedVForCurve = iAt12V > curveMaxMa ? (curveMaxMa / 1000) * resistance : 12;
  const curveX2 = 30 + (clampedVForCurve / 12) * (xEnd - 30);
  const curveY2 = 150 - Math.min(curveMaxMa, (clampedVForCurve / resistance) * 1000) * (120 / curveMaxMa);

  const dotX = 30 + (voltage / 12) * (xEnd - 30);
  const dotY = 150 - Math.min(curveMaxMa, result.currentMa) * (120 / curveMaxMa);

  const formulaMap: Record<TriangleFocus, { expr: string; note: string }> = {
    V: {
      expr: `V = ${result.currentMa.toFixed(1)} mA × ${resistance} Ω = ${voltage.toFixed(1)} V`,
      note: 'Tapa la V: Voltaje = Corriente × Resistencia',
    },
    I: {
      expr: `I = ${voltage.toFixed(1)} V ÷ ${resistance} Ω = ${result.currentMa.toFixed(1)} mA`,
      note: 'Tapa la I: Corriente = Voltaje ÷ Resistencia',
    },
    R: {
      expr: `R = ${voltage.toFixed(1)} V ÷ ${(result.currentAmps || 0.001).toFixed(3)} A = ${resistance} Ω`,
      note: 'Tapa la R: Resistencia = Voltaje ÷ Corriente',
    },
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Stage sub-toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="font-medium text-slate-900">Vista complementaria:</span>
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onAuxViewChange('hydraulic')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                auxView === 'hydraulic'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              Analogía hidráulica
            </button>
            <button
              type="button"
              onClick={() => onAuxViewChange('curve')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                auxView === 'curve'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Curva V–I
            </button>
            <button
              type="button"
              onClick={() => onAuxViewChange('materials')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                auxView === 'materials'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Puente de materiales
            </button>
            <button
              type="button"
              onClick={() => onAuxViewChange('none')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                auxView === 'none'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Solo circuito
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs tabular-nums text-slate-600">
          <span>
            V = <strong className="text-slate-900">{voltage.toFixed(1)} V</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            R = <strong className="text-slate-900">{resistance} Ω</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            I ={' '}
            <strong className="text-sky-700">
              {result.currentMa.toFixed(1)} mA
            </strong>
          </span>
        </div>
      </div>

      {/* Main SVG Grid */}
      <div
        className={`grid gap-4 ${
          auxView === 'none' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* Electric Circuit SVG */}
        <div
          className={`lab-grid-bg rounded-xl border border-slate-200 p-4 ${
            auxView === 'none' ? 'col-span-1' : 'lg:col-span-7'
          }`}
        >
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">Circuito eléctrico cerrado</span>
            <span className="font-mono tabular-nums">
              Potencia: {result.powerWatts.toFixed(2)} W
            </span>
          </div>

          <svg
            viewBox="0 0 480 280"
            className="h-auto w-full"
            role="img"
            aria-label={`Circuito de Ley de Ohm con ${voltage} voltios y ${resistance} ohmios`}
          >
            {/* Base wire loop */}
            <rect
              x="72"
              y="48"
              width="336"
              height="184"
              rx="14"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="6"
            />

            {/* Animated electron / conventional current flow */}
            {flowActive && (
              <rect
                x="72"
                y="48"
                width="336"
                height="184"
                rx="14"
                fill="none"
                stroke="#0284C7"
                strokeWidth="4"
                strokeLinecap="round"
                className="electron-flow"
                style={{ ['--flow-duration' as string]: `${result.flowDurationSec}s` }}
              />
            )}

            {/* Voltage source on left */}
            <g transform="translate(40, 100)">
              <rect
                x="0"
                y="0"
                width="64"
                height="80"
                rx="8"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <text
                x="32"
                y="24"
                textAnchor="middle"
                className="fill-red-600 font-mono text-xs font-semibold"
              >
                + Ánodo
              </text>
              <line x1="16" y1="36" x2="48" y2="36" stroke="#0F172A" strokeWidth="3" />
              <line x1="22" y1="46" x2="42" y2="46" stroke="#475569" strokeWidth="2" />
              <text
                x="32"
                y="68"
                textAnchor="middle"
                className="fill-slate-900 font-mono text-sm font-semibold"
              >
                {voltage.toFixed(1)} V
              </text>
            </g>

            {/* Ammeter at top */}
            <g transform="translate(200, 22)">
              <circle
                cx="40"
                cy="26"
                r="24"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              <text
                x="40"
                y="22"
                textAnchor="middle"
                className="fill-sky-700 font-mono text-xs font-semibold"
              >
                A
              </text>
              <text
                x="40"
                y="36"
                textAnchor="middle"
                className="fill-slate-900 font-mono text-[11px] font-semibold"
              >
                {result.currentMa.toFixed(1)}
              </text>
              <text
                x="40"
                y="62"
                textAnchor="middle"
                className="fill-slate-500 text-[11px]"
              >
                Corriente (mA)
              </text>
            </g>

            {/* Resistor on right */}
            <g transform="translate(376, 94)">
              <rect
                x="10"
                y="0"
                width="44"
                height="92"
                rx="8"
                fill="#FEF3C7"
                stroke="#B45309"
                strokeWidth="2"
              />
              {/* Resistor constriction lines visually reflecting resistance */}
              <path
                d="M 32 10 L 32 22 L 22 28 L 42 36 L 22 44 L 42 52 L 22 60 L 42 68 L 32 74 L 32 82"
                fill="none"
                stroke="#92400E"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <text
                x="32"
                y="112"
                textAnchor="middle"
                className="fill-slate-900 font-mono text-xs font-semibold"
              >
                {resistance} Ω
              </text>
              <text
                x="32"
                y="126"
                textAnchor="middle"
                className="fill-slate-500 text-[11px]"
              >
                Resistencia
              </text>
            </g>

            {/* Direction arrow hint */}
            <g transform="translate(205, 224)">
              <rect x="0" y="0" width="70" height="22" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
              <text
                x="35"
                y="15"
                textAnchor="middle"
                className="fill-slate-600 text-[11px] font-medium"
              >
                ← retorno (−)
              </text>
            </g>
          </svg>
        </div>

        {/* Auxiliary View: Hydraulic Analogy OR I-V Curve */}
        {auxView === 'hydraulic' && (
          <div className="lab-grid-bg rounded-xl border border-slate-200 p-4 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-700">Analogía con agua</span>
              <span>Presión = Voltaje</span>
            </div>
            <svg
              viewBox="0 0 320 260"
              className="h-auto w-full"
              role="img"
              aria-label="Analogía hidráulica de la Ley de Ohm"
            >
              {/* Water tank (Voltage) */}
              <rect
                x="24"
                y="32"
                width="74"
                height="150"
                rx="6"
                fill="#F8FAFC"
                stroke="#64748B"
                strokeWidth="2"
              />
              <rect
                x="26"
                y={180 - (waterHeightPct / 100) * 140}
                width="70"
                height={(waterHeightPct / 100) * 140}
                rx="4"
                fill="#38BDF8"
                opacity="0.75"
              />
              <text x="61" y="20" textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
                Voltaje ({voltage.toFixed(1)} V)
              </text>

              {/* Pipe */}
              <rect x="98" y="146" width="170" height="28" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />

              {/* Valve constriction (Resistance) */}
              <rect
                x="166"
                y="132"
                width="32"
                height="56"
                rx="4"
                fill="#FEF3C7"
                stroke="#B45309"
                strokeWidth="2"
              />
              {/* Constriction gate */}
              <rect
                x="174"
                y="148"
                width="16"
                height={Math.max(2, 24 * (1 - valveOpeningPct / 100))}
                fill="#B45309"
              />
              <text x="182" y="122" textAnchor="middle" className="fill-amber-800 text-[11px] font-medium">
                Resistencia ({resistance} Ω)
              </text>

              {/* Output flow stream (Current) */}
              {flowActive && (
                <>
                  <line
                    x1="104"
                    y1="160"
                    x2="276"
                    y2="160"
                    stroke="#0284C7"
                    strokeWidth={Math.min(12, Math.max(2, result.currentMa / 8))}
                    strokeLinecap="round"
                    className="electron-flow"
                    style={{ ['--flow-duration' as string]: `${result.flowDurationSec}s` }}
                  />
                  <line
                    x1="276"
                    y1="160"
                    x2="276"
                    y2="196"
                    stroke="#0284C7"
                    strokeWidth={Math.min(8, Math.max(2, result.currentMa / 10))}
                    strokeLinecap="round"
                    className="electron-flow"
                    style={{ ['--flow-duration' as string]: `${result.flowDurationSec}s` }}
                  />
                </>
              )}

              {/* Bucket / Meter */}
              <path d="M 255 186 L 298 186 L 292 228 L 261 228 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="276" y="246" textAnchor="middle" className="fill-sky-800 font-mono text-[11px] font-semibold">
                {result.currentMa.toFixed(1)} mA
              </text>
              <text x="276" y="140" textAnchor="middle" className="fill-slate-600 text-[11px]">
                Caudal
              </text>
            </svg>
          </div>
        )}

        {auxView === 'curve' && (
          <div className="lab-grid-bg rounded-xl border border-slate-200 p-4 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-700">Gráfica Corriente vs Voltaje</span>
              <span className="font-mono">R = {resistance} Ω</span>
            </div>
            <svg
              viewBox="0 0 270 190"
              className="h-auto w-full"
              role="img"
              aria-label="Curva característica corriente contra voltaje"
            >
              {/* Axes */}
              <line x1="30" y1="20" x2="30" y2="150" stroke="#475569" strokeWidth="1.5" />
              <line x1="30" y1="150" x2="250" y2="150" stroke="#475569" strokeWidth="1.5" />
              {/* Reference grid lines */}
              <line x1="30" y1="90" x2="250" y2="90" stroke="#E2E8F0" strokeDasharray="3 3" />
              <line x1="30" y1="30" x2="250" y2="30" stroke="#E2E8F0" strokeDasharray="3 3" />

              {/* Curve line */}
              <line
                x1="30"
                y1="150"
                x2={curveX2}
                y2={curveY2}
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              {/* Active operating point */}
              <circle cx={dotX} cy={dotY} r="5.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
              <text
                x={Math.min(205, dotX + 8)}
                y={Math.max(24, dotY - 8)}
                className="fill-slate-900 font-mono text-[10px] font-semibold"
              >
                ({voltage.toFixed(1)}V, {result.currentMa.toFixed(1)}mA)
              </text>

              <text x="140" y="175" textAnchor="middle" className="fill-slate-500 text-[11px]">
                Voltaje (0 – 12 V)
              </text>
              <text x="14" y="88" textAnchor="middle" transform="rotate(-90 14 88)" className="fill-slate-500 text-[11px]">
                mA (0 – 120)
              </text>
            </svg>
          </div>
        )}

        {auxView === 'materials' && (
          <div className="lab-grid-bg flex flex-col gap-3 rounded-xl border border-slate-200 p-4 lg:col-span-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-800">Puente de materiales</span>
              <span
                className={`font-semibold ${
                  materialResult.ledOn
                    ? materialResult.material.category === 'semiconductor'
                      ? 'text-amber-700'
                      : 'text-emerald-700'
                    : 'text-slate-500'
                }`}
              >
                {materialResult.material.categoryLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 320 155"
              className="h-auto w-full"
              role="img"
              aria-label={`Prueba de puente eléctrico con ${materialResult.material.name}`}
            >
              {/* Circuit loop left & right clips */}
              <path
                d="M 48 115 L 48 56 L 96 56"
                fill="none"
                stroke="#334155"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 224 56 L 272 56 L 272 115 L 48 115"
                fill="none"
                stroke="#334155"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Flowing electrons if conductor closes loop */}
              {flowRunning && materialResult.ledOn && (
                <path
                  d="M 48 115 L 48 56 L 272 56 L 272 115 L 48 115"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="electron-flow"
                  style={{ ['--flow-duration' as string]: materialResult.material.category === 'semiconductor' ? '2.4s' : '0.9s' }}
                />
              )}

              {/* Battery tag */}
              <rect x="26" y="72" width="44" height="30" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <text x="48" y="91" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold">
                {voltage.toFixed(1)}V
              </text>

              {/* Alligator clips */}
              <circle cx="96" cy="56" r="5" fill="#0F172A" />
              <circle cx="224" cy="56" r="5" fill="#0F172A" />

              {/* Test material specimen bridging the gap */}
              <rect
                x="98"
                y="43"
                width="124"
                height="26"
                rx="6"
                fill={materialResult.material.colorHex}
                stroke="#0F172A"
                strokeWidth="1.5"
              />
              <text
                x="160"
                y="28"
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-medium"
              >
                {materialResult.material.name}
              </text>

              {/* LED indicator on right */}
              {materialResult.ledOn && (
                <circle
                  cx="272"
                  cy="86"
                  r="18"
                  fill="#FCA5A5"
                  opacity={materialResult.brightness * 0.65}
                />
              )}
              <circle
                cx="272"
                cy="86"
                r="10"
                fill={materialResult.ledOn ? '#EF4444' : '#E2E8F0'}
                stroke="#334155"
                strokeWidth="1.5"
              />
              <text x="304" y="138" textAnchor="end" className="fill-slate-700 font-mono text-[11px] font-semibold">
                {materialResult.ledOn ? `LED ON · ${materialResult.currentMa.toFixed(1)} mA` : 'LED OFF · 0.0 mA'}
              </text>
            </svg>

            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(TEST_MATERIALS) as TestMaterialId[]).map((matId) => {
                const mat = TEST_MATERIALS[matId];
                const active = selectedMaterial === matId;
                return (
                  <button
                    key={matId}
                    type="button"
                    onClick={() => setSelectedMaterial(matId)}
                    className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] leading-tight font-medium transition-colors ${
                      active
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-300"
                      style={{ backgroundColor: mat.colorHex }}
                      aria-hidden="true"
                    />
                    <span>{mat.name}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs leading-relaxed text-slate-600">
              {materialResult.material.note}
            </p>
          </div>
        )}
      </div>

      {/* Interactive Ohm's Triangle & Live Formula */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5" role="group" aria-label="Triángulo de Ohm">
            <Triangle className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="text-xs font-medium text-slate-700 mr-1">Despejar:</span>
            {(['V', 'I', 'R'] as TriangleFocus[]).map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => setTriangleFocus(sym)}
                className={`h-8 w-8 rounded-lg font-mono text-xs font-semibold transition-colors ${
                  triangleFocus === sym
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {sym}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">{formulaMap[triangleFocus].note}</span>
        </div>

        <div
          className={`font-mono tabular-nums font-semibold text-slate-900 ${
            presentationMode ? 'text-lg' : 'text-sm'
          }`}
        >
          {formulaMap[triangleFocus].expr}
        </div>
      </div>
    </div>
  );
}
