import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Maximize2, Minimize2, Pause, Play, RotateCcw } from 'lucide-react';
import { CURRICULUM_MODULES } from './data/curriculum';
import {
  measureMultimeter,
  type CircuitNodeId,
  type DiagnosticScenario,
  type GerberLayer,
  type LedColor,
  type ModuleId,
  type MultimeterMode,
  type PcbRevision,
  type PcbViewMode,
  type PullMode,
  type SolderJointQuality,
} from './sim/electronics';
import { ConceptDeck } from './components/ConceptDeck';
import { OhmsLawStage, type OhmAuxView } from './components/stages/OhmsLawStage';
import { LedCircuitStage } from './components/stages/LedCircuitStage';
import { PullResistorStage } from './components/stages/PullResistorStage';
import { SensorsStage, type SensorType } from './components/stages/SensorsStage';
import { ProtoboardStage } from './components/stages/ProtoboardStage';
import { MultimeterStage } from './components/stages/MultimeterStage';
import { PcbStage } from './components/stages/PcbStage';
import { GuidedPracticesView } from './components/GuidedPracticesView';
import { GUIDED_PRACTICES, type SimulatorPreset } from './data/guidedPractices';

type WorkspaceTab = ModuleId | 'guided-practices';

export default function App() {
  const [activeModule, setActiveModule] = useState<WorkspaceTab>('ohms-law');
  const [presentationMode, setPresentationMode] = useState(false);
  const [flowRunning, setFlowRunning] = useState(true);
  const [activePracticeLabel, setActivePracticeLabel] = useState<string | null>(null);

  // Module 1: Ohm's Law & Materials Bridge
  const [ohmVoltage, setOhmVoltage] = useState(5.0);
  const [ohmResistance, setOhmResistance] = useState(250);
  const [ohmAuxView, setOhmAuxView] = useState<OhmAuxView>('hydraulic');

  // Module 2: LED & Resistor
  const [ledVoltage, setLedVoltage] = useState(5.0);
  const [ledResistance, setLedResistance] = useState(330);
  const [ledColor, setLedColor] = useState<LedColor>('red');
  const [ledPolarity, setLedPolarity] = useState<'forward' | 'reverse'>('forward');
  const [ledBurnedOut, setLedBurnedOut] = useState(false);

  // Module 3: Pull-Up / Pull-Down
  const [pullMode, setPullMode] = useState<PullMode>('pull-up');
  const [pullPressed, setPullPressed] = useState(false);

  // Module 4: Sensors
  const [sensorType, setSensorType] = useState<SensorType>('ldr');
  const [lightPercent, setLightPercent] = useState(65);
  const [tempCelsius, setTempCelsius] = useState(25);

  // Module 6: Multimeter
  const [diagScenario, setDiagScenario] = useState<DiagnosticScenario>('healthy');
  const [meterMode, setMeterMode] = useState<MultimeterMode>('voltage');
  const [redProbe, setRedProbe] = useState<CircuitNodeId>('VCC');
  const [blackProbe, setBlackProbe] = useState<CircuitNodeId>('GND');
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Module 7: PCB & Soldering
  const [pcbViewMode, setPcbViewMode] = useState<PcbViewMode>('representations');
  const [pcbRevision, setPcbRevision] = useState<PcbRevision>('v2-fixed');
  const [pcbLayers, setPcbLayers] = useState<GerberLayer[]>([
    'copper',
    'mask',
    'silkscreen',
    'drill',
  ]);
  const [solderJoint, setSolderJoint] = useState<SolderJointQuality>('good');

  const playBeepIfNeeded = useCallback(
    (scenario: DiagnosticScenario, mode: MultimeterMode, r: CircuitNodeId, b: CircuitNodeId) => {
      if (!soundEnabled) return;
      const result = measureMultimeter(scenario, mode, r, b);
      if (!result.continuityBeep) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 1040;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setTimeout(() => {
          osc.stop();
          ctx.close().catch(() => {});
        }, 160);
      } catch {
        // Ignore audio restrictions in headless or locked contexts
      }
    },
    [soundEnabled]
  );

  // Persist LED burnout if overloaded once
  useEffect(() => {
    if (ledPolarity === 'forward') {
      const vf =
        ledColor === 'blue' || ledColor === 'white'
          ? 3.2
          : ledColor === 'green'
            ? 2.2
            : ledColor === 'yellow'
              ? 2.1
              : 2.0;
      const ma = ledVoltage > vf ? ((ledVoltage - vf) / Math.max(1, ledResistance)) * 1000 : 0;
      if (ma > 35) {
        setLedBurnedOut(true);
      }
    }
  }, [ledVoltage, ledResistance, ledColor, ledPolarity]);

  const handleResetModule = () => {
    setActivePracticeLabel(null);
    if (activeModule === 'ohms-law') {
      setOhmVoltage(5.0);
      setOhmResistance(250);
      setOhmAuxView('hydraulic');
      setFlowRunning(true);
    } else if (activeModule === 'led-resistor') {
      setLedVoltage(5.0);
      setLedResistance(330);
      setLedColor('red');
      setLedPolarity('forward');
      setLedBurnedOut(false);
      setFlowRunning(true);
    } else if (activeModule === 'pull-resistors') {
      setPullMode('pull-up');
      setPullPressed(false);
    } else if (activeModule === 'sensors') {
      setLightPercent(65);
      setTempCelsius(25);
    } else if (activeModule === 'multimeter') {
      setDiagScenario('healthy');
      setMeterMode('voltage');
      setRedProbe('VCC');
      setBlackProbe('GND');
    } else if (activeModule === 'pcb-soldering') {
      setPcbViewMode('representations');
      setPcbRevision('v2-fixed');
      setPcbLayers(['copper', 'mask', 'silkscreen', 'drill']);
      setSolderJoint('good');
    }
  };

  const handleLaunchPreset = (preset: SimulatorPreset) => {
    if (preset.ohmVoltage !== undefined) setOhmVoltage(preset.ohmVoltage);
    if (preset.ohmResistance !== undefined) setOhmResistance(preset.ohmResistance);
    setOhmAuxView(preset.ohmAuxView ?? 'hydraulic');

    if (preset.ledVoltage !== undefined) setLedVoltage(preset.ledVoltage);
    if (preset.ledResistance !== undefined) setLedResistance(preset.ledResistance);
    if (preset.ledColor !== undefined) setLedColor(preset.ledColor);
    if (preset.ledPolarity !== undefined) setLedPolarity(preset.ledPolarity);
    setLedBurnedOut(false);

    if (preset.pullMode !== undefined) setPullMode(preset.pullMode);
    if (preset.pullPressed !== undefined) setPullPressed(preset.pullPressed);

    if (preset.sensorType !== undefined) setSensorType(preset.sensorType);
    if (preset.lightPercent !== undefined) setLightPercent(preset.lightPercent);
    if (preset.tempCelsius !== undefined) setTempCelsius(preset.tempCelsius);

    if (preset.diagScenario !== undefined) setDiagScenario(preset.diagScenario);
    if (preset.meterMode !== undefined) setMeterMode(preset.meterMode);
    if (preset.redProbe !== undefined) setRedProbe(preset.redProbe);
    if (preset.blackProbe !== undefined) setBlackProbe(preset.blackProbe);

    if (preset.pcbViewMode !== undefined) setPcbViewMode(preset.pcbViewMode);
    if (preset.pcbRevision !== undefined) setPcbRevision(preset.pcbRevision);
    if (preset.pcbLayers !== undefined) setPcbLayers(preset.pcbLayers);
    if (preset.solderJoint !== undefined) setSolderJoint(preset.solderJoint);

    const matchedPractice = GUIDED_PRACTICES.find((p) => p.simulatorPreset === preset);
    setActivePracticeLabel(
      matchedPractice
        ? `Práctica ${String(matchedPractice.stageNumber).padStart(2, '0')}: ${matchedPractice.title}`
        : preset.label
    );

    setFlowRunning(true);
    setActiveModule(preset.moduleId);
  };

  const handleTogglePcbLayer = (layer: GerberLayer) => {
    setPcbLayers((prev) =>
      prev.includes(layer) ? prev.filter((l) => l !== layer) : [...prev, layer]
    );
  };

  const currentMeta =
    CURRICULUM_MODULES.find((m) => m.id === activeModule) ?? CURRICULUM_MODULES[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#laboratorio"
            onClick={(e) => {
              e.preventDefault();
              setActiveModule('ohms-law');
              setActivePracticeLabel(null);
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Electrónica Maker
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Bloques temáticos"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => {
                setActiveModule('ohms-law');
                setActivePracticeLabel(null);
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'ohms-law' ? 'text-sky-700 underline' : ''
              }`}
            >
              Fundamentos
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveModule('led-resistor');
                setActivePracticeLabel(null);
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'led-resistor' ||
                activeModule === 'pull-resistors' ||
                activeModule === 'sensors'
                  ? 'text-sky-700 underline'
                  : ''
              }`}
            >
              Circuitos Simples
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveModule('protoboard');
                setActivePracticeLabel(null);
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'protoboard' || activeModule === 'multimeter'
                  ? 'text-sky-700 underline'
                  : ''
              }`}
            >
              Protoboard y Medición
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveModule('pcb-soldering');
                setActivePracticeLabel(null);
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'pcb-soldering' ? 'text-sky-700 underline' : ''
              }`}
            >
              PCB y Soldadura
            </button>
            <button
              type="button"
              onClick={() => setActiveModule('guided-practices')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'guided-practices' ? 'text-sky-700 underline' : ''
              }`}
            >
              Prácticas Guiadas
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setPresentationMode(!presentationMode)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-slate-800 transition-colors"
            >
              {presentationMode ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {presentationMode ? 'Vista normal' : 'Modo presentación'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main id="laboratorio" className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        {/* Workspace Toolbar: 7 Progressive Concept Tabs + Guided Practices Tab */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Módulos de Electrónica Maker"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CURRICULUM_MODULES.map((mod) => {
              const selected = mod.id === activeModule;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveModule(mod.id);
                    setActivePracticeLabel(null);
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {mod.index}. {mod.shortTitle}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={activeModule === 'guided-practices'}
              onClick={() => setActiveModule('guided-practices')}
              className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeModule === 'guided-practices'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              08. Prácticas Guiadas (16)
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(activeModule === 'ohms-law' || activeModule === 'led-resistor') && (
              <button
                type="button"
                onClick={() => setFlowRunning(!flowRunning)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
              >
                {flowRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {flowRunning ? 'Pausar flujo' : 'Reanudar flujo'}
              </button>
            )}

            {activeModule !== 'guided-practices' && (
              <button
                type="button"
                onClick={handleResetModule}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reiniciar módulo
              </button>
            )}
          </div>
        </div>

        {/* Contextual return bar when launched directly from a Guided Practice */}
        {activeModule !== 'guided-practices' && activePracticeLabel && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2 text-xs text-sky-900">
            <span>
              Simulando escenario de <strong className="font-semibold">{activePracticeLabel}</strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveModule('guided-practices')}
              className="inline-flex items-center gap-1 font-semibold text-sky-800 hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Volver a Prácticas Guiadas
            </button>
          </div>
        )}

        {activeModule === 'guided-practices' ? (
          <GuidedPracticesView
            presentationMode={presentationMode}
            onLaunchPreset={handleLaunchPreset}
          />
        ) : (
          /* Two-Zone Sandbox Layout (65% Interactive Stage / 35% Concept & Controls Deck) */
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left Zone: Interactive Stage */}
            <section
              aria-label="Escenario interactivo del simulador"
              className="lg:col-span-8"
            >
              {activeModule === 'ohms-law' && (
                <OhmsLawStage
                  voltage={ohmVoltage}
                  resistance={ohmResistance}
                  flowRunning={flowRunning}
                  presentationMode={presentationMode}
                  auxView={ohmAuxView}
                  onAuxViewChange={setOhmAuxView}
                />
              )}

              {activeModule === 'led-resistor' && (
                <LedCircuitStage
                  supplyVoltage={ledVoltage}
                  resistance={ledResistance}
                  ledColor={ledColor}
                  polarity={ledPolarity}
                  isBurnedOut={ledBurnedOut}
                  flowRunning={flowRunning}
                  presentationMode={presentationMode}
                  onTogglePolarity={() =>
                    setLedPolarity((p) => (p === 'forward' ? 'reverse' : 'forward'))
                  }
                  onReplaceLed={() => {
                    setLedBurnedOut(false);
                    setLedVoltage(5.0);
                    setLedResistance(330);
                  }}
                />
              )}

              {activeModule === 'pull-resistors' && (
                <PullResistorStage
                  mode={pullMode}
                  isPressed={pullPressed}
                  presentationMode={presentationMode}
                  onModeChange={(m) => {
                    setPullMode(m);
                    setPullPressed(false);
                  }}
                  onSetPressed={setPullPressed}
                />
              )}

              {activeModule === 'sensors' && (
                <SensorsStage
                  sensorType={sensorType}
                  lightPercent={lightPercent}
                  tempCelsius={tempCelsius}
                  presentationMode={presentationMode}
                  onSensorTypeChange={setSensorType}
                />
              )}

              {activeModule === 'protoboard' && (
                <ProtoboardStage presentationMode={presentationMode} />
              )}

              {activeModule === 'multimeter' && (
                <MultimeterStage
                  scenario={diagScenario}
                  mode={meterMode}
                  redProbe={redProbe}
                  blackProbe={blackProbe}
                  soundEnabled={soundEnabled}
                  presentationMode={presentationMode}
                  onScenarioChange={(s) => {
                    setDiagScenario(s);
                    playBeepIfNeeded(s, meterMode, redProbe, blackProbe);
                  }}
                  onModeChange={(m) => {
                    setMeterMode(m);
                    playBeepIfNeeded(diagScenario, m, redProbe, blackProbe);
                  }}
                  onRedProbeChange={(n) => {
                    setRedProbe(n);
                    playBeepIfNeeded(diagScenario, meterMode, n, blackProbe);
                  }}
                  onBlackProbeChange={(n) => {
                    setBlackProbe(n);
                    playBeepIfNeeded(diagScenario, meterMode, redProbe, n);
                  }}
                  onToggleSound={() => setSoundEnabled((prev) => !prev)}
                />
              )}

              {activeModule === 'pcb-soldering' && (
                <PcbStage
                  viewMode={pcbViewMode}
                  revision={pcbRevision}
                  activeLayers={pcbLayers}
                  solderJoint={solderJoint}
                  presentationMode={presentationMode}
                  onViewModeChange={setPcbViewMode}
                  onRevisionChange={setPcbRevision}
                  onToggleLayer={handleTogglePcbLayer}
                  onSolderJointChange={setSolderJoint}
                />
              )}
            </section>

            {/* Right Zone: Control & Concept Deck */}
            <div className="lg:col-span-4">
              <ConceptDeck
                moduleMeta={currentMeta}
                activeModule={activeModule}
                presentationMode={presentationMode}
                ohmVoltage={ohmVoltage}
                ohmResistance={ohmResistance}
                onOhmVoltageChange={setOhmVoltage}
                onOhmResistanceChange={setOhmResistance}
                ledVoltage={ledVoltage}
                ledResistance={ledResistance}
                ledColor={ledColor}
                onLedVoltageChange={setLedVoltage}
                onLedResistanceChange={setLedResistance}
                onLedColorChange={setLedColor}
                onApplyLedPreset={(v, r) => {
                  setLedBurnedOut(false);
                  setLedPolarity('forward');
                  setLedVoltage(v);
                  setLedResistance(r);
                }}
                sensorType={sensorType}
                lightPercent={lightPercent}
                tempCelsius={tempCelsius}
                onLightPercentChange={setLightPercent}
                onTempCelsiusChange={setTempCelsius}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
