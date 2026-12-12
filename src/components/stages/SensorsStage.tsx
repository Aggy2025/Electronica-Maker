import { Sun, Thermometer } from 'lucide-react';
import { calculateLdrCircuit, calculateTmp36Circuit } from '../../sim/electronics';

export type SensorType = 'ldr' | 'tmp36';

interface SensorsStageProps {
  sensorType: SensorType;
  lightPercent: number;
  tempCelsius: number;
  presentationMode: boolean;
  onSensorTypeChange: (type: SensorType) => void;
}

export function SensorsStage({
  sensorType,
  lightPercent,
  tempCelsius,
  presentationMode,
  onSensorTypeChange,
}: SensorsStageProps) {
  const ldr = calculateLdrCircuit(lightPercent, 5, 10000);
  const tmp = calculateTmp36Circuit(tempCelsius, 5);

  const formatOhms = (ohms: number) =>
    ohms >= 1000 ? `${(ohms / 1000).toFixed(1)} kΩ` : `${ohms} Ω`;

  return (
    <div className="flex flex-col gap-4">
      {/* Sensor Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onSensorTypeChange('ldr')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              sensorType === 'ldr'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            Fotoresistor (LDR)
          </button>
          <button
            type="button"
            onClick={() => onSensorTypeChange('tmp36')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              sensorType === 'tmp36'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
            Temperatura (TMP36)
          </button>
        </div>

        <span className="font-mono text-xs tabular-nums text-slate-700">
          {sensorType === 'ldr' ? ldr.conditionLabel : tmp.thermalLabel}
        </span>
      </div>

      {sensorType === 'ldr' ? (
        <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
          <svg
            viewBox="0 0 560 275"
            className="h-auto w-full"
            role="img"
            aria-label={`Fotoresistor LDR con ${lightPercent}% de luz`}
          >
            {/* Ambient light beam onto LDR */}
            <polygon
              points="46,42 150,96 150,148 46,118"
              fill="#FDE047"
              opacity={0.08 + (lightPercent / 100) * 0.45}
            />
            <circle
              cx="48"
              cy="68"
              r={16 + (lightPercent / 100) * 8}
              fill={lightPercent > 25 ? '#FACC15' : '#94A3B8'}
              opacity={0.35 + (lightPercent / 100) * 0.65}
            />
            <text x="48" y="108" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-semibold">
              {lightPercent}% luz
            </text>

            {/* VCC & GND rails */}
            <line x1="150" y1="32" x2="490" y2="32" stroke="#DC2626" strokeWidth="3" />
            <text x="150" y="22" className="fill-red-700 font-mono text-xs font-semibold">
              + 5.0 V (VCC)
            </text>
            <line x1="150" y1="242" x2="490" y2="242" stroke="#334155" strokeWidth="3" />
            <text x="150" y="262" className="fill-slate-700 font-mono text-xs font-semibold">
              0.0 V (GND)
            </text>

            {/* Divider vertical branch */}
            <line x1="210" y1="32" x2="210" y2="70" stroke="#DC2626" strokeWidth="3" />

            {/* LDR component */}
            <circle cx="210" cy="100" r="28" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <path
              d="M 192 92 Q 200 84, 210 92 T 228 92 M 192 108 Q 200 100, 210 108 T 228 108"
              fill="none"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            <text x="252" y="96" className="fill-slate-900 text-xs font-semibold">
              Fotoresistor (LDR)
            </text>
            <text x="252" y="114" className="fill-amber-800 font-mono text-xs font-semibold">
              R_LDR = {formatOhms(ldr.ldrOhms)}
            </text>

            {/* Vout node */}
            <line x1="210" y1="128" x2="210" y2="174" stroke="#0284C7" strokeWidth="3" />
            <circle cx="210" cy="148" r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="210" y1="148" x2="360" y2="148" stroke="#0284C7" strokeWidth="3" />

            {/* 10k fixed resistor to GND */}
            <rect x="192" y="174" width="36" height="46" rx="6" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            <text x="210" y="201" textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-semibold">
              10kΩ
            </text>
            <line x1="210" y1="220" x2="210" y2="242" stroke="#334155" strokeWidth="3" />

            {/* Output reading + LED */}
            <g transform="translate(360, 74)">
              <rect x="0" y="0" width="160" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="14" y="22" className="fill-slate-500 text-[11px]">
                Señal de salida (V_out)
              </text>
              <text x="14" y="48" className="fill-sky-700 font-mono text-lg font-semibold">
                {ldr.outputVoltage.toFixed(2)} V
              </text>
            </g>

            {/* LED responding to Vout */}
            <g transform="translate(415, 148)">
              <line x1="25" y1="0" x2="25" y2="26" stroke="#0284C7" strokeWidth="2.5" />
              {ldr.ledOn && (
                <circle
                  cx="25"
                  cy="42"
                  r={18 + ldr.ledBrightness * 14}
                  fill="#6EE7B7"
                  opacity={0.25 + ldr.ledBrightness * 0.45}
                />
              )}
              <circle
                cx="25"
                cy="42"
                r="14"
                fill={ldr.ledOn ? '#10B981' : '#E2E8F0'}
                stroke="#475569"
                strokeWidth="2"
              />
              <line x1="25" y1="56" x2="25" y2="94" stroke="#334155" strokeWidth="2.5" />
              <text x="48" y="46" className="fill-slate-700 text-xs font-medium">
                {ldr.ledOn ? 'LED activo' : 'LED apagado'}
              </text>
            </g>
          </svg>
        </div>
      ) : (
        <div className="lab-grid-bg rounded-xl border border-slate-200 p-4">
          <svg
            viewBox="0 0 560 275"
            className="h-auto w-full"
            role="img"
            aria-label={`Sensor TMP36 a ${tempCelsius} grados Celsius`}
          >
            {/* Thermometer Visual on Left */}
            <g transform="translate(46, 40)">
              <rect x="18" y="0" width="24" height="150" rx="12" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
              <circle cx="30" cy="162" r="20" fill="#DC2626" stroke="#64748B" strokeWidth="2" />
              {/* Mercury fill */}
              {(() => {
                const ratio = Math.max(0.05, Math.min(1, (tempCelsius + 10) / 110));
                const h = ratio * 136;
                return (
                  <rect
                    x="23"
                    y={146 - h}
                    width="14"
                    height={h + 10}
                    rx="7"
                    fill={tempCelsius >= 40 ? '#DC2626' : tempCelsius >= 20 ? '#EA580C' : '#0284C7'}
                  />
                );
              })()}
              <text x="30" y="204" textAnchor="middle" className="fill-slate-900 font-mono text-sm font-semibold">
                {tempCelsius} °C
              </text>
            </g>

            {/* TMP36 Package (3 pins: +Vs, Vout, GND) */}
            <g transform="translate(175, 62)">
              <path
                d="M 16 0 L 96 0 C 106 0, 112 10, 112 24 L 112 68 L 0 68 L 0 24 C 0 10, 6 0, 16 0 Z"
                fill="#1E293B"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <text x="56" y="42" textAnchor="middle" className="fill-white font-mono text-sm font-semibold">
                TMP36
              </text>

              {/* 3 pins */}
              <line x1="22" y1="68" x2="22" y2="148" stroke="#DC2626" strokeWidth="3.5" />
              <text x="22" y="166" textAnchor="middle" className="fill-red-700 font-mono text-[11px] font-semibold">
                +Vs (5V)
              </text>

              <line x1="56" y1="68" x2="56" y2="122" stroke="#0284C7" strokeWidth="3.5" />
              <line x1="56" y1="122" x2="180" y2="122" stroke="#0284C7" strokeWidth="3" />
              <text x="86" y="114" className="fill-sky-700 font-mono text-[11px] font-semibold">
                V_out
              </text>

              <line x1="90" y1="68" x2="90" y2="148" stroke="#334155" strokeWidth="3.5" />
              <text x="96" y="166" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-semibold">
                GND
              </text>
            </g>

            {/* Multimeter Readout Box */}
            <g transform="translate(352, 82)">
              <rect x="0" y="0" width="176" height="118" rx="10" fill="#0F172A" />
              <rect x="12" y="14" width="152" height="62" rx="6" fill="#ECFDF5" />
              <text x="22" y="34" className="fill-slate-600 text-[11px] font-medium">
                Voltaje TMP36 (DC)
              </text>
              <text x="22" y="62" className="fill-slate-900 font-mono text-xl font-bold">
                {tmp.outputVoltage.toFixed(2)} V
              </text>
              <text x="88" y="98" textAnchor="middle" className="fill-slate-300 font-mono text-xs">
                {tmp.outputMillivolts} mV
              </text>
            </g>
          </svg>
        </div>
      )}

      {/* Bottom Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        {sensorType === 'ldr' ? (
          <>
            <span className="text-xs text-slate-600">
              A mayor iluminación, menor resistencia del fotoresistor y mayor voltaje en el divisor.
            </span>
            <span
              className={`font-mono tabular-nums font-semibold text-slate-900 ${
                presentationMode ? 'text-base' : 'text-xs'
              }`}
            >
              Luz: {ldr.lightPercent}% · R_LDR: {formatOhms(ldr.ldrOhms)} · V_out:{' '}
              {ldr.outputVoltage.toFixed(2)} V
            </span>
          </>
        ) : (
          <>
            <span className="text-xs text-slate-600">
              Cada 1 °C de aumento suma exactamente 10 mV (0.01 V) a partir de 0.50 V a 0 °C.
            </span>
            <span
              className={`font-mono tabular-nums font-semibold text-slate-900 ${
                presentationMode ? 'text-base' : 'text-xs'
              }`}
            >
              V_out = 0.50 + (0.01 × {tmp.tempCelsius}) = {tmp.outputVoltage.toFixed(2)} V
            </span>
          </>
        )}
      </div>
    </div>
  );
}
