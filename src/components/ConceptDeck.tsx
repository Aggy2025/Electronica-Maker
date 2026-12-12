import { useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, Sparkles } from 'lucide-react';
import { LED_SPECS, type LedColor, type ModuleId } from '../sim/electronics';
import type { ModuleMeta } from '../data/curriculum';
import type { SensorType } from './stages/SensorsStage';

interface ConceptDeckProps {
  moduleMeta: ModuleMeta;
  activeModule: ModuleId;
  presentationMode: boolean;
  // Ohm's Law
  ohmVoltage: number;
  ohmResistance: number;
  onOhmVoltageChange: (v: number) => void;
  onOhmResistanceChange: (r: number) => void;
  // LED
  ledVoltage: number;
  ledResistance: number;
  ledColor: LedColor;
  onLedVoltageChange: (v: number) => void;
  onLedResistanceChange: (r: number) => void;
  onLedColorChange: (c: LedColor) => void;
  onApplyLedPreset: (v: number, r: number) => void;
  // Sensors
  sensorType: SensorType;
  lightPercent: number;
  tempCelsius: number;
  onLightPercentChange: (val: number) => void;
  onTempCelsiusChange: (val: number) => void;
}

export function ConceptDeck({
  moduleMeta,
  activeModule,
  presentationMode,
  ohmVoltage,
  ohmResistance,
  onOhmVoltageChange,
  onOhmResistanceChange,
  ledVoltage,
  ledResistance,
  ledColor,
  onLedVoltageChange,
  onLedResistanceChange,
  onLedColorChange,
  onApplyLedPreset,
  sensorType,
  lightPercent,
  tempCelsius,
  onLightPercentChange,
  onTempCelsiusChange,
}: ConceptDeckProps) {
  const [showTips, setShowTips] = useState(true);

  return (
    <aside className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5">
      {/* Module Header */}
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>{moduleMeta.blockName}</span>
          <span aria-hidden="true">·</span>
          <span>Módulo {moduleMeta.index}</span>
        </div>
        <h2
          className={`mt-1 font-display font-semibold tracking-tight text-slate-900 ${
            presentationMode ? 'text-2xl' : 'text-xl'
          }`}
        >
          {moduleMeta.title}
        </h2>
      </div>

      {/* Dynamic Parameter Controls per Module */}
      {activeModule === 'ohms-law' && (
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="ohm-voltage" className="font-medium text-slate-700">
                Voltaje de la fuente
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {ohmVoltage.toFixed(1)} V
              </span>
            </div>
            <input
              id="ohm-voltage"
              type="range"
              min={1.5}
              max={12}
              step={0.5}
              value={ohmVoltage}
              onChange={(e) => onOhmVoltageChange(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
              <span>1.5 V</span>
              <span>5.0 V</span>
              <span>9.0 V</span>
              <span>12.0 V</span>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="ohm-resistance" className="font-medium text-slate-700">
                Resistencia del circuito
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {ohmResistance} Ω
              </span>
            </div>
            <input
              id="ohm-resistance"
              type="range"
              min={100}
              max={2200}
              step={50}
              value={ohmResistance}
              onChange={(e) => onOhmResistanceChange(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
              <span>100 Ω</span>
              <span>1000 Ω</span>
              <span>2200 Ω</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onOhmVoltageChange(3.0);
                onOhmResistanceChange(1000);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Corriente baja (3 V / 1 kΩ)
            </button>
            <button
              type="button"
              onClick={() => {
                onOhmVoltageChange(9.0);
                onOhmResistanceChange(300);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Corriente media (9 V / 300 Ω)
            </button>
          </div>
        </div>
      )}

      {activeModule === 'led-resistor' && (
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="mb-1.5 block text-xs font-medium text-slate-700">
              Color del LED (voltaje directo)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(LED_SPECS) as LedColor[]).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => onLedColorChange(color)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    ledColor === color
                      ? 'border-sky-600 bg-sky-50 text-sky-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: LED_SPECS[color].hex }}
                    aria-hidden="true"
                  />
                  {LED_SPECS[color].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="led-voltage" className="font-medium text-slate-700">
                Voltaje de batería
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {ledVoltage.toFixed(1)} V
              </span>
            </div>
            <input
              id="led-voltage"
              type="range"
              min={1.5}
              max={12}
              step={0.5}
              value={ledVoltage}
              onChange={(e) => onLedVoltageChange(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label htmlFor="led-resistance" className="font-medium text-slate-700">
                Resistencia limitadora
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {ledResistance} Ω
              </span>
            </div>
            <input
              id="led-resistance"
              type="range"
              min={47}
              max={2200}
              step={10}
              value={ledResistance}
              onChange={(e) => onLedResistanceChange(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onApplyLedPreset(5, 330)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Seguro (5 V · 330 Ω)
            </button>
            <button
              type="button"
              onClick={() => onApplyLedPreset(9, 47)}
              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-800 hover:bg-red-100"
            >
              Probar sobrecarga (9 V · 47 Ω)
            </button>
          </div>
        </div>
      )}

      {activeModule === 'sensors' && (
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4">
          {sensorType === 'ldr' ? (
            <>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label htmlFor="ldr-light" className="font-medium text-slate-700">
                    Nivel de luz ambiental
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-slate-900">
                    {lightPercent} %
                  </span>
                </div>
                <input
                  id="ldr-light"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={lightPercent}
                  onChange={(e) => onLightPercentChange(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onLightPercentChange(10)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Oscuridad (10%)
                </button>
                <button
                  type="button"
                  onClick={() => onLightPercentChange(90)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Luz directa (90%)
                </button>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label htmlFor="tmp-celsius" className="font-medium text-slate-700">
                    Temperatura detectada
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-slate-900">
                    {tempCelsius} °C
                  </span>
                </div>
                <input
                  id="tmp-celsius"
                  type="range"
                  min={-10}
                  max={100}
                  step={1}
                  value={tempCelsius}
                  onChange={(e) => onTempCelsiusChange(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onTempCelsiusChange(0)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Hielo (0 °C)
                </button>
                <button
                  type="button"
                  onClick={() => onTempCelsiusChange(25)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Ambiente (25 °C)
                </button>
                <button
                  type="button"
                  onClick={() => onTempCelsiusChange(60)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Calor (60 °C)
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Pedagogical Concept Cards (clean whitespace & hairlines, no nested boxes) */}
      <div className="flex flex-col gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Idea clave</span>
          </div>
          <p className={`mt-1 leading-relaxed text-slate-800 ${presentationMode ? 'text-base' : 'text-sm'}`}>
            {moduleMeta.keyIdea}
          </p>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>Analogía cotidiana</span>
          </div>
          <p className={`mt-1 leading-relaxed text-slate-600 ${presentationMode ? 'text-sm' : 'text-xs'}`}>
            {moduleMeta.analogy}
          </p>
        </div>

        {moduleMeta.formula && (
          <div className="rounded-lg bg-slate-50 px-3 py-2.5 font-mono text-xs font-medium text-slate-800">
            {moduleMeta.formula}
          </div>
        )}

        {/* Presenter Tips Collapsible */}
        <div className="border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setShowTips(!showTips)}
            aria-expanded={showTips}
            className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-800 hover:text-sky-700"
          >
            <span>Cómo explicarlo en clase</span>
            {showTips ? (
              <ChevronUp className="h-4 w-4 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
          </button>
          {showTips && (
            <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-600">
              {moduleMeta.presenterTips.map((tip, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-mono text-sky-600">{idx + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
