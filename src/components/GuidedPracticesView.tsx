import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  CheckSquare,
  ClipboardList,
  Code2,
  Copy,
  Download,
  Eye,
  HelpCircle,
  PlayCircle,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Square,
} from 'lucide-react';
import {
  GUIDED_PRACTICES,
  type GuidedPractice,
  type MakerLevel,
  type SimulatorPreset,
} from '../data/guidedPractices';
import { generatePracticeMarkdown } from '../sim/markdownExport';
import { PRACTICE_SCIENCE_MAP } from '../data/practiceScienceData';
import { PracticeCustomSimulator } from './practices/PracticeCustomSimulator';

interface GuidedPracticesViewProps {
  presentationMode: boolean;
  onLaunchPreset: (preset: SimulatorPreset) => void;
}

type LevelFilter = 'Todos' | MakerLevel;

const LEVEL_FILTERS: LevelFilter[] = [
  'Todos',
  'Exploradores Maker',
  'Inventores Maker',
  'Creadores Maker',
  'Diseñadores Maker',
  'Innovation Lab',
];

export function GuidedPracticesView({
  presentationMode,
  onLaunchPreset,
}: GuidedPracticesViewProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('Todos');
  const [selectedId, setSelectedId] = useState<string>(GUIDED_PRACTICES[0].id);
  const [viewMode, setViewMode] = useState<'classroom' | 'markdown' | 'quiz'>('classroom');
  const [copied, setCopied] = useState(false);
  const [revealedPredictions, setRevealedPredictions] = useState<Record<string, boolean>>({});
  const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});
  const [showScienceDetails, setShowScienceDetails] = useState<boolean>(true);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    esquema: false,
    polaridad: false,
    resistencia: false,
    corto: false,
    fuente: false,
  });

  const toggleStep = (practiceId: string, stepIdx: number) => {
    const key = `${practiceId}-step-${stepIdx}`;
    setStepProgress((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markAllPracticeSteps = (practiceId: string, stepsCount: number, done: boolean) => {
    setStepProgress((prev) => {
      const next = { ...prev };
      for (let i = 0; i < stepsCount; i++) {
        next[`${practiceId}-step-${i}`] = done;
      }
      return next;
    });
  };

  const filteredPractices = useMemo(() => {
    if (levelFilter === 'Todos') return GUIDED_PRACTICES;
    return GUIDED_PRACTICES.filter((p) => p.level === levelFilter);
  }, [levelFilter]);

  const activePractice: GuidedPractice =
    filteredPractices.find((p) => p.id === selectedId) ??
    filteredPractices[0] ??
    GUIDED_PRACTICES[0];

  const markdownText = useMemo(
    () => generatePracticeMarkdown(activePractice),
    [activePractice]
  );

  const scienceInsight = PRACTICE_SCIENCE_MAP[activePractice.stageNumber];
  const completedStepCount = activePractice.steps.filter(
    (_, idx) => stepProgress[`${activePractice.id}-step-${idx}`]
  ).length;
  const stepPercent = Math.round(
    (completedStepCount / Math.max(1, activePractice.steps.length)) * 100
  );

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy via textarea if clipboard permission is restricted
      const area = document.createElement('textarea');
      area.value = markdownText;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activePractice.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleChecklist = (key: string) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checklistItems = [
    { key: 'esquema', label: 'Esquema revisado por el equipo' },
    { key: 'polaridad', label: 'Polaridad verificada (+ / −)' },
    { key: 'resistencia', label: 'Resistencia adecuada instalada' },
    { key: 'corto', label: 'Sin contactos que provoquen cortocircuito' },
    { key: 'fuente', label: 'Fuente y componentes verificados por el docente' },
  ];

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Left Sidebar: Level Filter + Practice List */}
      <aside className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Colección de Prácticas Guiadas
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Alineadas con la plantilla y matriz de Maker Academy, listas para probar en clase o exportar a GitHub.
          </p>
        </div>

        {/* Interactive Level Filter */}
        <div
          role="group"
          aria-label="Filtrar por nivel Maker"
          className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >
          {LEVEL_FILTERS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                const first =
                  lvl === 'Todos'
                    ? GUIDED_PRACTICES[0]
                    : GUIDED_PRACTICES.find((p) => p.level === lvl);
                if (first) setSelectedId(first.id);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                levelFilter === lvl
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Practice Selector List */}
        <div className="flex flex-col divide-y divide-slate-100 max-h-[640px] overflow-y-auto pr-1">
          {filteredPractices.map((practice) => {
            const isSelected = practice.id === activePractice.id;
            const num = String(practice.stageNumber).padStart(2, '0');
            return (
              <button
                key={practice.id}
                type="button"
                onClick={() => {
                  setSelectedId(practice.id);
                  setCopied(false);
                }}
                className={`flex flex-col items-start gap-1 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  isSelected ? 'bg-sky-50' : 'hover:bg-slate-50'
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    isSelected ? 'text-sky-900' : 'text-slate-900'
                  }`}
                >
                  <span className="mr-1.5 font-mono text-xs text-sky-700">{num}.</span>
                  {practice.title}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                  <span>{practice.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{practice.grades}</span>
                  <span aria-hidden="true">·</span>
                  <span>{practice.duration}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Main Area: Practice Content OR GitHub Markdown Export */}
      <section
        aria-label="Detalle de práctica guiada"
        className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8"
      >
        {/* Top Header + Action Buttons */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Práctica {String(activePractice.stageNumber).padStart(2, '0')} de 16</span>
              <span aria-hidden="true">·</span>
              <span>{activePractice.level}</span>
              <span aria-hidden="true">·</span>
              <span>{activePractice.grades}</span>
              <span aria-hidden="true">·</span>
              <span>{activePractice.duration}</span>
            </div>
            <h1
              className={`mt-1 font-display font-bold tracking-tight text-slate-900 ${
                presentationMode ? 'text-3xl' : 'text-2xl'
              }`}
            >
              {activePractice.title}
            </h1>
            <p className="mt-1 font-mono text-[11px] text-slate-500 break-all">
              {activePractice.repoPath}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLaunchPreset(activePractice.simulatorPreset)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-sky-700 transition-colors"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              Abrir en el simulador
            </button>

            <button
              type="button"
              onClick={() => {
                if (viewMode === 'classroom') setViewMode('quiz');
                else if (viewMode === 'quiz') setViewMode('markdown');
                else setViewMode('classroom');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
            >
              {viewMode === 'classroom' ? (
                <>
                  <HelpCircle className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  🧠 Cuestionario (Quiz)
                </>
              ) : viewMode === 'quiz' ? (
                <>
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ver Markdown (.md)
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Vista de aula
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Descargar .md
            </button>
          </div>
        </div>

        {viewMode === 'quiz' ? (
          <QuizSection practice={activePractice} />
        ) : viewMode === 'markdown' ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3">
              <p className="text-xs text-slate-600">
                Formato compatible con <span className="font-mono font-medium">02. Plantilla de Práctica Guiada.md</span> listo para copiar o subir al repositorio.
              </p>
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Markdown copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copiar Markdown
                  </>
                )}
              </button>
            </div>

            <pre className="max-h-[560px] overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
              {markdownText}
            </pre>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Learning Outcome & Ficha */}
            <div className="grid grid-cols-1 gap-4 border-b border-slate-100 pb-5 md:grid-cols-3">
              <div className="md:col-span-2">
                <h3 className="text-xs font-semibold text-slate-500">
                  Resultado de aprendizaje
                </h3>
                <p
                  className={`mt-1 leading-relaxed text-slate-800 ${
                    presentationMode ? 'text-base' : 'text-sm'
                  }`}
                >
                  {activePractice.learningOutcome}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-500">
                  Modalidad y ruta
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {activePractice.modality} · {activePractice.positionInPath}
                </p>
              </div>
            </div>

            {/* Misión creativa */}
            <div className="border-b border-slate-100 pb-5">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Misión creativa
              </h3>
              <p
                className={`mt-1.5 leading-relaxed text-slate-700 ${
                  presentationMode ? 'text-base' : 'text-sm'
                }`}
              >
                {activePractice.mission}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {activePractice.missionQuestions.map((q, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono text-sky-600">?</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Predicción antes de simular */}
            <div className="border-b border-slate-100 pb-5">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Predicción (antes de simular)
              </h3>
              <div className="mt-3 space-y-3">
                {activePractice.predictions.map((pred, idx) => {
                  const key = `${activePractice.id}-${idx}`;
                  const revealed = Boolean(revealedPredictions[key]);
                  return (
                    <div
                      key={key}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <p className="text-sm font-medium text-slate-900">
                          {pred.prompt}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedPredictions((prev) => ({
                              ...prev,
                              [key]: !prev[key],
                            }))
                          }
                          className="shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 whitespace-nowrap hover:bg-slate-100"
                        >
                          {revealed ? 'Ocultar explicación' : 'Ver razón esperada'}
                        </button>
                      </div>
                      {revealed && (
                        <p className="mt-2 text-xs leading-relaxed text-sky-900">
                          {pred.expectedReason}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Simulador interactivo dedicado a esta práctica */}
            <div className="border-b border-slate-100 pb-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Simulación interactiva de la práctica
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchPreset(activePractice.simulatorPreset)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline underline-offset-4"
                >
                  Abrir entorno completo en banco de pruebas →
                </button>
              </div>

              {/* Dedicated authentic simulator for this specific practice */}
              <PracticeCustomSimulator
                practice={activePractice}
                onLaunchFullWorkspace={() => onLaunchPreset(activePractice.simulatorPreset)}
              />
            </div>

            {/* Fundamento Científico y Pedagógico Maker Academy */}
            {scienceInsight && (
              <div className="rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50/50 via-white to-blue-50/30 p-4 border-b border-slate-100">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      Fundamento Científico y Pedagógico Maker
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowScienceDetails((s) => !s)}
                    className="text-xs font-medium text-sky-700 hover:underline"
                  >
                    {showScienceDetails ? 'Ocultar explicación' : 'Ver explicación científica'}
                  </button>
                </div>

                {showScienceDetails && (
                  <div className="mt-3 flex flex-col gap-3 text-xs leading-relaxed">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-lg bg-white/90 p-2.5 border border-sky-100 shadow-xs">
                        <span className="font-semibold text-slate-800">Principio físico:</span>{' '}
                        <span className="text-slate-600">{scienceInsight.principle}</span>
                      </div>
                      <div className="rounded-lg bg-white/90 p-2.5 border border-sky-100 shadow-xs">
                        <span className="font-semibold text-slate-800">Ley / Ecuación:</span>{' '}
                        <span className="font-mono text-sky-800">{scienceInsight.formula}</span>
                      </div>
                    </div>

                    <p className="text-slate-700">
                      <strong className="font-semibold text-slate-900">¿Por qué funciona así?</strong>{' '}
                      {scienceInsight.explanation}
                    </p>

                    <div className="rounded-lg bg-amber-50/80 p-2.5 border border-amber-200/60 text-amber-900 text-xs">
                      <strong className="font-semibold">💡 Enfoque pedagógico Maker:</strong>{' '}
                      {scienceInsight.makerPedagogy}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Secuencia guiada de pasos con seguimiento interactivo */}
            <div className="border-b border-slate-100 pb-5">
              <div className="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Secuencia guiada paso a paso
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Marca cada paso conforme lo verifiques en el simulador interactivo o en tu protoboard real.
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() =>
                      markAllPracticeSteps(
                        activePractice.id,
                        activePractice.steps.length,
                        completedStepCount < activePractice.steps.length
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {completedStepCount === activePractice.steps.length
                      ? 'Desmarcar todos'
                      : 'Marcar todos listos'}
                  </button>
                  {completedStepCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        markAllPracticeSteps(activePractice.id, activePractice.steps.length, false)
                      }
                      title="Reiniciar progreso de pasos"
                      className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Barra de progreso visual */}
              <div className="mb-4 rounded-lg bg-slate-50 p-3 border border-slate-100">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    Progreso: {completedStepCount} de {activePractice.steps.length} pasos completados
                  </span>
                  <span className="font-mono font-semibold text-sky-700">
                    {stepPercent}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${stepPercent}%` }}
                  />
                </div>
                {completedStepCount === activePractice.steps.length && (
                  <div className="mt-2.5 flex items-center justify-between rounded-md bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                    <span className="font-medium">
                      🎉 ¡Completaste todos los pasos de esta práctica!
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewMode('quiz')}
                      className="font-semibold underline hover:text-emerald-900"
                    >
                      Evaluar entendimiento en el Quiz →
                    </button>
                  </div>
                )}
              </div>

              {/* Tarjetas de pasos */}
              <div className="space-y-3">
                {activePractice.steps.map((step, idx) => {
                  const stepKey = `${activePractice.id}-step-${idx}`;
                  const isDone = Boolean(stepProgress[stepKey]);
                  return (
                    <div
                      key={idx}
                      className={`rounded-lg border p-3.5 transition-all ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/30'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <button
                            type="button"
                            onClick={() => toggleStep(activePractice.id, idx)}
                            className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 transition-colors"
                            aria-label={isDone ? 'Marcar paso como pendiente' : 'Marcar paso como completado'}
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                            ) : (
                              <Square className="h-4 w-4 text-slate-400" aria-hidden="true" />
                            )}
                          </button>
                          <div>
                            <h4
                              className={`text-sm font-semibold ${
                                isDone ? 'text-slate-700 line-through' : 'text-slate-900'
                              }`}
                            >
                              <span className="font-mono text-xs text-slate-400 mr-1.5">
                                Paso {idx + 1}.
                              </span>
                              {step.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700">
                              {step.instruction}
                            </p>
                            <p className="mt-1.5 text-xs text-slate-500">
                              <strong className="font-medium text-slate-700">Qué observar:</strong>{' '}
                              {step.observe}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStep(activePractice.id, idx)}
                          className={`shrink-0 rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            isDone
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {isDone ? 'Realizado' : 'Marcar listo'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Observación y Registro en Bitácora */}
            {scienceInsight && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 border-b border-slate-100">
                <div className="mb-2 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-slate-900">
                    🔬 Observación y Registro en Bitácora de Clase
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {scienceInsight.labPrompt}
                </p>
              </div>
            )}

            {/* Seguridad + Punto de revisión antes de energizar */}
            <div className="grid grid-cols-1 gap-5 border-b border-slate-100 pb-5 md:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-1.5 font-display text-base font-semibold text-slate-900">
                  <ShieldAlert className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  Seguridad y materiales
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  {activePractice.safety}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                  {activePractice.materials.map((mat, i) => (
                    <li key={i}>
                      <strong className="font-medium text-slate-800">{mat.name}</strong> ({mat.qty} · {mat.scope})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Revisión antes de energizar
                </h3>
                <div className="mt-2 space-y-2">
                  {checklistItems.map((item) => {
                    const checked = Boolean(checklist[item.key]);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleChecklist(item.key)}
                        className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs text-slate-700 hover:bg-slate-50"
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                        )}
                        <span className={checked ? 'line-through text-slate-400' : ''}>
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Errores frecuentes y Reflexión */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Errores frecuentes
                </h3>
                <div className="mt-2 space-y-2.5">
                  {activePractice.commonErrors.map((err, i) => (
                    <div key={i} className="text-xs leading-relaxed text-slate-600">
                      <p className="font-semibold text-slate-800">{err.symptom}</p>
                      <p className="mt-0.5">Causa: {err.cause}</p>
                      <p className="mt-0.5 text-sky-800">Corrección: {err.fix}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Preguntas de reflexión
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                  {activePractice.reflectionQuestions.map((q, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono text-sky-600">{i + 1}.</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function QuizSection({ practice }: { practice: GuidedPractice }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const questions = useMemo(() => {
    return [
      {
        question: `¿Cuál es el resultado de aprendizaje o misión central de "${practice.title}"?`,
        options: [
          practice.learningOutcome,
          'Dejar el circuito abierto permanentemente para ahorrar energía.',
          'Medir la temperatura sin conectar la fuente de voltaje.',
        ],
        correctIdx: 0,
        explanation: `Correcto. Esta práctica se enfoca en: ${practice.learningOutcome}`,
      },
      {
        question: `Según las notas de seguridad y predicción, ¿qué medida es fundamental?`,
        options: [
          practice.predictions[0]?.expectedReason ?? 'Verificar polaridad y protección antes de energizar.',
          'Conectar componentes directamente a la red eléctrica del edificio.',
          'Ignorar las resistencias de protección en circuitos con LEDs.',
        ],
        correctIdx: 0,
        explanation: `Correcto. ${practice.predictions[0]?.expectedReason ?? 'La seguridad y el respeto de los límites eléctricos son clave en Maker Academy.'}`,
      },
      {
        question: `Ante el error frecuente "${practice.commonErrors[0]?.symptom ?? 'El LED no enciende'}", ¿cuál es la solución correcta?`,
        options: [
          practice.commonErrors[0]?.fix ?? 'Revisar conexiones y polaridad de los componentes.',
          'Cambiar la tarjeta por una nueva sin revisar.',
          'Aumentar el voltaje de la fuente hasta 24V.',
        ],
        correctIdx: 0,
        explanation: `Correcto. ${practice.commonErrors[0]?.fix ?? 'La corrección sistemática garantiza el funcionamiento seguro.'}`,
      },
    ];
  }, [practice]);

  const q = questions[currentIdx];

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    if (selectedOption === q.correctIdx) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmitted(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-display text-2xl font-bold">
          {score}/{questions.length}
        </div>
        <h3 className="font-display text-xl font-bold text-slate-900">
          ¡Cuestionario completado!
        </h3>
        <p className="max-w-md text-xs leading-relaxed text-slate-600">
          Has demostrado tu comprensión de los conceptos clave de la práctica <strong className="font-semibold text-slate-900">{practice.title}</strong>.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors"
        >
          Repetir cuestionario
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="font-mono text-xs font-semibold text-sky-700">
          Pregunta {currentIdx + 1} de {questions.length}
        </span>
        <span className="text-xs text-slate-500">
          Puntaje actual: {score}
        </span>
      </div>

      <div>
        <h3 className="font-display text-base font-semibold text-slate-900">
          {q.question}
        </h3>
        <div className="mt-4 space-y-2.5">
          {q.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === q.correctIdx;
            let btnStyle = 'border-slate-200 bg-white text-slate-800 hover:border-slate-300';
            if (submitted) {
              if (isCorrect) {
                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'border-red-400 bg-red-50 text-red-900';
              }
            } else if (isSelected) {
              btnStyle = 'border-sky-600 bg-sky-50 text-sky-900';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={submitted}
                className={`w-full rounded-xl border p-3.5 text-left text-xs transition-all ${btnStyle}`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="font-mono font-semibold text-slate-400">{String.fromCharCode(65 + idx)}.</span>
                  <span>{opt}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {submitted && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
          <p className="font-semibold text-slate-900">
            {selectedOption === q.correctIdx ? '¡Respuesta correcta!' : 'Respuesta incorrecta.'}
          </p>
          <p className="mt-1">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-end pt-2">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className={`rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors ${
              selectedOption === null
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-sky-600 hover:bg-sky-700'
            }`}
          >
            Comprobar respuesta
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors"
          >
            {currentIdx + 1 < questions.length ? 'Siguiente pregunta' : 'Ver resultado final'}
          </button>
        )}
      </div>
    </div>
  );
}
