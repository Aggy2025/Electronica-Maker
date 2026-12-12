import { useMemo, useState } from 'react';
import {
  Check,
  CheckSquare,
  Code2,
  Copy,
  Download,
  Eye,
  HelpCircle,
  PlayCircle,
  ShieldAlert,
  Square,
} from 'lucide-react';
import {
  GUIDED_PRACTICES,
  type GuidedPractice,
  type MakerLevel,
  type SimulatorPreset,
} from '../data/guidedPractices';
import { generatePracticeMarkdown } from '../sim/markdownExport';
import {
  evaluateMaterialBridge,
  evaluatePcbDesign,
  measureMultimeter,
  TEST_MATERIALS,
  type DiagnosticScenario,
  type SolderJointQuality,
  type TestMaterialId,
} from '../sim/electronics';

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
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    esquema: false,
    polaridad: false,
    resistencia: false,
    corto: false,
    fuente: false,
  });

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

            {/* Pasos guiados con Simulador */}
            <div className="border-b border-slate-100 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Secuencia guiada y simulación
                </h3>
                <button
                  type="button"
                  onClick={() => onLaunchPreset(activePractice.simulatorPreset)}
                  className="text-xs font-semibold text-sky-700 hover:underline underline-offset-4"
                >
                  {activePractice.simulatorPreset.label} →
                </button>
              </div>
              <div className="mt-3 flex flex-col gap-4">
                <EmbeddedPracticeSim
                  preset={activePractice.simulatorPreset}
                  onLaunchFull={() => onLaunchPreset(activePractice.simulatorPreset)}
                />
                <div className="space-y-3">
                  {activePractice.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 bg-white p-3.5"
                    >
                      <h4 className="text-sm font-semibold text-slate-900">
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
                  ))}
                </div>
              </div>
            </div>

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

function EmbeddedPracticeSim({
  preset,
  onLaunchFull,
}: {
  preset: SimulatorPreset;
  onLaunchFull: () => void;
}) {
  const [localState, setLocalState] = useState<{
    pressed: boolean;
    material: TestMaterialId;
    diag: DiagnosticScenario;
    solder: SolderJointQuality;
    light: number;
    temp: number;
  }>({
    pressed: preset.pullPressed ?? false,
    material: 'copper',
    diag: preset.diagScenario ?? 'healthy',
    solder: preset.solderJoint ?? 'good',
    light: preset.lightPercent ?? 65,
    temp: preset.tempCelsius ?? 25,
  });

  const matRes = evaluateMaterialBridge(localState.material, preset.ohmVoltage ?? 5);
  const diagRes = measureMultimeter(
    localState.diag,
    preset.meterMode ?? 'voltage',
    preset.redProbe ?? 'N2',
    preset.blackProbe ?? 'GND'
  );
  const pcbRes = evaluatePcbDesign({
    revision: preset.pcbRevision ?? 'v2-fixed',
    activeLayers: preset.pcbLayers ?? ['copper', 'mask', 'silkscreen', 'drill'],
    solderJoint: localState.solder,
  });

  return (
    <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50/70 to-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-sky-600 animate-pulse" />
          <span className="text-xs font-semibold text-sky-900">
            Simulador interactivo integrado de la práctica
          </span>
        </div>
        <button
          type="button"
          onClick={onLaunchFull}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors"
        >
          <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Abrir en pantalla completa
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {preset.moduleId === 'ohms-law' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-slate-700">
              Prueba los materiales para comprobar cuáles conducen electricidad (prueba de continuidad en vivo):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(TEST_MATERIALS) as TestMaterialId[]).map((matId) => {
                const mat = TEST_MATERIALS[matId];
                const active = localState.material === matId;
                return (
                  <button
                    key={matId}
                    type="button"
                    onClick={() => setLocalState((s) => ({ ...s, material: matId }))}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-sky-600 bg-white text-sky-900 shadow-sm'
                        : 'border-slate-200 bg-white/70 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: mat.colorHex }}
                    />
                    <span className="truncate">{mat.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white p-3 border border-slate-200 text-xs">
              <span className="font-medium text-slate-800">
                {matRes.material.name} ({matRes.material.categoryLabel})
              </span>
              <span
                className={`font-mono font-semibold ${
                  matRes.ledOn ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {matRes.ledOn
                  ? `LED ENCENDIDO · ${matRes.currentMa.toFixed(1)} mA`
                  : 'LED APAGADO · 0.0 mA (Aislante)'}
              </span>
            </div>
          </div>
        )}

        {(preset.moduleId === 'led-resistor' || preset.moduleId === 'pull-resistors') && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-lg bg-white p-4 border border-slate-200">
              <div className="flex items-center gap-3">
                <div
                  className={`h-12 w-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                    localState.pressed
                      ? 'bg-red-500 border-red-700 shadow-lg shadow-red-500/50'
                      : 'bg-slate-200 border-slate-400'
                  }`}
                >
                  <span className="text-[10px] font-bold text-white">
                    {localState.pressed ? 'ON' : 'OFF'}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Estado del pulsador o interruptor
                  </p>
                  <p className="text-xs text-slate-500">
                    {localState.pressed
                      ? 'Circuito cerrado (Señal HIGH / LED encendido)'
                      : 'Circuito abierto (Señal LOW / LED apagado)'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLocalState((s) => ({ ...s, pressed: !s.pressed }))}
                className="rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                {localState.pressed ? 'Soltar botón' : 'Presionar botón'}
              </button>
            </div>
          </div>
        )}

        {preset.moduleId === 'multimeter' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-slate-700">
              Selecciona el escenario de diagnóstico a investigar con el multímetro:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['healthy', 'broken-wire', 'reversed-led', 'short-circuit'] as DiagnosticScenario[]).map(
                (scen) => (
                  <button
                    key={scen}
                    type="button"
                    onClick={() => setLocalState((s) => ({ ...s, diag: scen }))}
                    className={`rounded-lg border p-2.5 text-left text-xs font-medium transition-colors ${
                      localState.diag === scen
                        ? 'border-sky-600 bg-white text-sky-900 shadow-sm font-semibold'
                        : 'border-slate-200 bg-white/70 text-slate-700'
                    }`}
                  >
                    {scen === 'healthy'
                      ? 'Circuito sano'
                      : scen === 'broken-wire'
                        ? 'Cable roto'
                        : scen === 'reversed-led'
                          ? 'LED al revés'
                          : 'Cortocircuito'}
                  </button>
                )
              )}
            </div>
            <div className="rounded-lg bg-slate-900 p-3.5 font-mono text-emerald-400 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span>
                LECTURA: {diagRes.display} {diagRes.unit}
              </span>
              <span className="text-xs text-slate-300">{diagRes.explanation}</span>
            </div>
          </div>
        )}

        {preset.moduleId === 'pcb-soldering' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-slate-700">Inspección de calidad de soldadura THT:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['good', 'cold', 'bridge', 'insufficient'] as SolderJointQuality[]).map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setLocalState((s) => ({ ...s, solder: j }))}
                  className={`rounded-lg border p-2.5 text-center text-xs font-medium transition-colors ${
                    localState.solder === j
                      ? 'border-sky-600 bg-white text-sky-900 shadow-sm font-semibold'
                      : 'border-slate-200 bg-white/70 text-slate-700'
                  }`}
                >
                  {j === 'good'
                    ? 'Correcta'
                    : j === 'cold'
                      ? 'Junta fría'
                      : j === 'bridge'
                        ? 'Puente'
                        : 'Insuficiente'}
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-200 text-xs text-slate-800">
              <strong className="font-semibold text-slate-900">{pcbRes.solderLabel}:</strong>{' '}
              {pcbRes.solderExplanation}
            </div>
          </div>
        )}

        {(preset.moduleId === 'sensors' || preset.moduleId === 'protoboard') && (
          <div className="flex items-center justify-between rounded-lg bg-white p-4 border border-slate-200 text-xs text-slate-700">
            <span>Esta práctica incluye su entorno interactivo completo en el banco de pruebas.</span>
            <button
              type="button"
              onClick={onLaunchFull}
              className="rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
            >
              Abrir banco de pruebas →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
