import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import {
  getProtoboardConnectedGroup,
  getProtoboardHoleId,
  type ProtoboardHole,
} from '../../sim/electronics';

export type ProtoboardDemo = 'explore' | 'led-correct' | 'short-mistake';

interface ProtoboardStageProps {
  presentationMode: boolean;
}

const COLS = Array.from({ length: 20 }, (_, i) => i + 1);
const TOP_ROWS = ['A', 'B', 'C', 'D', 'E'];
const BOTTOM_ROWS = ['F', 'G', 'H', 'I', 'J'];

export function ProtoboardStage({ presentationMode }: ProtoboardStageProps) {
  const [xray, setXray] = useState(true);
  const [demo, setDemo] = useState<ProtoboardDemo>('explore');
  const [selectedHole, setSelectedHole] = useState<ProtoboardHole>({
    zone: 'TOP',
    row: 'E',
    col: 8,
  });

  const connectedIds = new Set(getProtoboardConnectedGroup(selectedHole));
  const selectedId = getProtoboardHoleId(selectedHole);

  const selectionDescription =
    selectedHole.zone === 'TP' || selectedHole.zone === 'BP'
      ? `Riel positivo (+) horizontal: todos los orificios de esta línea comparten alimentación.`
      : selectedHole.zone === 'TN' || selectedHole.zone === 'BN'
        ? `Riel negativo (−) horizontal: todos los orificios de esta línea comparten tierra (GND).`
        : `Columna ${selectedHole.col} (${selectedHole.zone === 'TOP' ? 'A–E' : 'F–J'}): estos 5 orificios están unidos verticalmente, aislados de la otra mitad por la zanja central.`;

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setDemo('explore')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              demo === 'explore'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Explorar pistas
          </button>
          <button
            type="button"
            onClick={() => {
              setDemo('led-correct');
              setSelectedHole({ zone: 'TOP', row: 'D', col: 11 });
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              demo === 'led-correct'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Montaje correcto (LED)
          </button>
          <button
            type="button"
            onClick={() => {
              setDemo('short-mistake');
              setSelectedHole({ zone: 'TOP', row: 'C', col: 8 });
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              demo === 'short-mistake'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Error común (corto)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setXray(!xray)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 whitespace-nowrap hover:bg-slate-50"
        >
          {xray ? (
            <Eye className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          )}
          {xray ? 'Ocultar pistas internas' : 'Ver pistas internas (Rayos X)'}
        </button>
      </div>

      {/* Interactive Breadboard Surface */}
      <div className="overflow-x-auto rounded-xl border border-slate-300 bg-slate-100 p-4">
        <div className="relative mx-auto min-w-[620px] max-w-[700px] rounded-xl border border-slate-300 bg-white p-4 shadow-sm">
          {/* Top Power Rails */}
          <div className="mb-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="relative mb-1.5 flex items-center gap-2">
              <span className="w-6 font-mono text-xs font-bold text-red-600">+</span>
              {xray && (
                <div
                  className="pointer-events-none absolute left-8 right-2 top-1/2 h-1 -translate-y-1/2 rounded bg-red-300/70"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 grid flex-1 grid-cols-20 gap-1">
                {COLS.map((col) => {
                  const hole: ProtoboardHole = { zone: 'TP', row: 'TP', col };
                  const id = getProtoboardHoleId(hole);
                  const active = connectedIds.has(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedHole(hole)}
                      aria-label={`Orificio riel positivo superior ${col}`}
                      className={`mx-auto h-3.5 w-3.5 rounded-sm border transition-transform ${
                        id === selectedId
                          ? 'scale-125 border-sky-700 bg-sky-500 ring-2 ring-sky-200'
                          : active
                            ? 'border-sky-600 bg-sky-200'
                            : 'border-slate-400 bg-slate-800 hover:border-sky-500'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="relative flex items-center gap-2">
              <span className="w-6 font-mono text-xs font-bold text-sky-700">−</span>
              {xray && (
                <div
                  className="pointer-events-none absolute left-8 right-2 top-1/2 h-1 -translate-y-1/2 rounded bg-sky-300/70"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 grid flex-1 grid-cols-20 gap-1">
                {COLS.map((col) => {
                  const hole: ProtoboardHole = { zone: 'TN', row: 'TN', col };
                  const id = getProtoboardHoleId(hole);
                  const active = connectedIds.has(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedHole(hole)}
                      aria-label={`Orificio riel negativo superior ${col}`}
                      className={`mx-auto h-3.5 w-3.5 rounded-sm border transition-transform ${
                        id === selectedId
                          ? 'scale-125 border-sky-700 bg-sky-500 ring-2 ring-sky-200'
                          : active
                            ? 'border-sky-600 bg-sky-200'
                            : 'border-slate-400 bg-slate-800 hover:border-sky-500'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column Numbers */}
          <div className="mb-1 flex items-center gap-2 px-3">
            <span className="w-6" />
            <div className="grid flex-1 grid-cols-20 gap-1 text-center font-mono text-[10px] text-slate-400">
              {COLS.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          {/* Top Terminal Strip A-E */}
          <div className="relative rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
            {/* Vertical X-ray copper bus bars */}
            {xray && (
              <div className="pointer-events-none absolute inset-y-2 left-11 right-3 grid grid-cols-20 gap-1">
                {COLS.map((col) => {
                  const isHighlighted =
                    selectedHole.zone === 'TOP' && selectedHole.col === col;
                  return (
                    <div
                      key={col}
                      className={`mx-auto h-full w-2 rounded-full ${
                        isHighlighted ? 'bg-sky-400/70' : 'bg-amber-400/35'
                      }`}
                    />
                  );
                })}
              </div>
            )}

            <div className="relative z-10 flex flex-col gap-1.5">
              {TOP_ROWS.map((row) => (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-6 font-mono text-[11px] font-semibold text-slate-500">
                    {row}
                  </span>
                  <div className="grid flex-1 grid-cols-20 gap-1">
                    {COLS.map((col) => {
                      const hole: ProtoboardHole = { zone: 'TOP', row, col };
                      const id = getProtoboardHoleId(hole);
                      const active = connectedIds.has(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedHole(hole)}
                          aria-label={`Orificio ${id}`}
                          className={`mx-auto h-3.5 w-3.5 rounded-sm border transition-transform ${
                            id === selectedId
                              ? 'scale-125 border-sky-700 bg-sky-500 ring-2 ring-sky-200'
                              : active
                                ? 'border-sky-600 bg-sky-300'
                                : 'border-slate-400 bg-slate-800 hover:border-sky-500'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Overlay components for demo presets */}
            {demo === 'led-correct' && (
              <div
                className="pointer-events-none absolute -top-3 left-[18%] right-[35%] z-20 flex items-center justify-between rounded-md border border-emerald-700/40 bg-emerald-50/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 shadow-sm"
                aria-hidden="true"
              >
                <span>R (Col 4 → Col 11) · LED (Col 11 + → Col 12 −)</span>
              </div>
            )}

            {demo === 'short-mistake' && (
              <div
                className="pointer-events-none absolute -top-3 left-[20%] z-20 rounded-md border border-red-700/50 bg-red-50/95 px-2.5 py-1 text-[11px] font-semibold text-red-900 shadow-sm"
                aria-hidden="true"
              >
                Patas en B8 y E8 (misma columna 8): la lámina interna hace corto
              </div>
            )}
          </div>

          {/* Central Ravine / Gap */}
          <div className="my-2 flex items-center justify-center rounded bg-slate-200/80 py-1 text-[11px] font-medium text-slate-600">
            Zanja central aislante (separa las filas A–E de las filas F–J)
          </div>

          {/* Bottom Terminal Strip F-J */}
          <div className="relative rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
            {xray && (
              <div className="pointer-events-none absolute inset-y-2 left-11 right-3 grid grid-cols-20 gap-1">
                {COLS.map((col) => {
                  const isHighlighted =
                    selectedHole.zone === 'BOTTOM' && selectedHole.col === col;
                  return (
                    <div
                      key={col}
                      className={`mx-auto h-full w-2 rounded-full ${
                        isHighlighted ? 'bg-sky-400/70' : 'bg-amber-400/35'
                      }`}
                    />
                  );
                })}
              </div>
            )}

            <div className="relative z-10 flex flex-col gap-1.5">
              {BOTTOM_ROWS.map((row) => (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-6 font-mono text-[11px] font-semibold text-slate-500">
                    {row}
                  </span>
                  <div className="grid flex-1 grid-cols-20 gap-1">
                    {COLS.map((col) => {
                      const hole: ProtoboardHole = { zone: 'BOTTOM', row, col };
                      const id = getProtoboardHoleId(hole);
                      const active = connectedIds.has(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedHole(hole)}
                          aria-label={`Orificio ${id}`}
                          className={`mx-auto h-3.5 w-3.5 rounded-sm border transition-transform ${
                            id === selectedId
                              ? 'scale-125 border-sky-700 bg-sky-500 ring-2 ring-sky-200'
                              : active
                                ? 'border-sky-600 bg-sky-300'
                                : 'border-slate-400 bg-slate-800 hover:border-sky-500'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inspection Readout */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-semibold text-sky-700">
              Seleccionado: {selectedId}
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-slate-500">
              Haz clic en cualquier orificio del protoboard
            </span>
          </div>
          <p className={`mt-1 text-slate-700 ${presentationMode ? 'text-sm' : 'text-xs'}`}>
            {selectionDescription}
          </p>
        </div>

        {demo === 'short-mistake' ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-red-700">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Error: patas en la misma columna
          </span>
        ) : demo === 'led-correct' ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Montaje en columnas separadas
          </span>
        ) : null}
      </div>
    </div>
  );
}
