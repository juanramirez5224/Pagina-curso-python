import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { InlineCodeText } from '../InlineCodeText';
import type { QuizQuestion } from '../../types/practice';

interface QuizExamViewProps {
  bank: QuizQuestion[];
  moduleLabel?: string;
}

interface PreparedQuestion {
  question: QuizQuestion;
  shuffledOptions: string[];
  correctShuffledIndex: number;
}

type QuizPhase = 'setup' | 'active' | 'results';
type QuizMode = 'practica' | 'examen';
type QuestionCountMode = '10' | '20' | 'all' | 'custom';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuiz(
  bank: QuizQuestion[],
  topic: string,
  count: number
): PreparedQuestion[] {
  const pool =
    topic === 'todos' ? bank : bank.filter((q) => q.topic === topic);
  const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

  return picked.map((q) => {
    const indices = shuffle([0, 1, 2, 3]);
    const shuffledOptions = indices.map((i) => q.options[i]);
    const correctShuffledIndex = indices.indexOf(q.correctIndex);
    return { question: q, shuffledOptions, correctShuffledIndex };
  });
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizExamView({
  bank,
  moduleLabel = 'Módulo 1',
}: QuizExamViewProps) {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [topic, setTopic] = useState<string>('todos');
  const [countMode, setCountMode] = useState<QuestionCountMode>('10');
  const [customCountInput, setCustomCountInput] = useState<string>('15');
  const [mode, setMode] = useState<QuizMode>('practica');

  const [prepared, setPrepared] = useState<PreparedQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const topics = useMemo(
    () =>
      Array.from(new Set(bank.map((q) => q.topic))).sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true })
      ),
    [bank]
  );

  const availablePoolCount = useMemo(
    () =>
      topic === 'todos'
        ? bank.length
        : bank.filter((q) => q.topic === topic).length,
    [bank, topic]
  );

  useEffect(() => {
    if (
      (countMode === '10' && availablePoolCount < 10) ||
      (countMode === '20' && availablePoolCount < 20)
    ) {
      setCountMode('all');
    }
  }, [availablePoolCount, countMode]);

  const parsedCustom = Number.parseInt(customCountInput, 10);
  const isCustomValid =
    Number.isInteger(parsedCustom) &&
    parsedCustom >= 1 &&
    parsedCustom <= availablePoolCount;

  const effectiveCount =
    countMode === '10'
      ? Math.min(10, availablePoolCount)
      : countMode === '20'
        ? Math.min(20, availablePoolCount)
        : countMode === 'all'
          ? availablePoolCount
          : isCustomValid
            ? parsedCustom
            : 0;

  const startQuiz = () => {
    if (effectiveCount < 1) return;
    const quiz = buildQuiz(bank, topic, effectiveCount);
    setPrepared(quiz);
    setCurrentIndex(0);
    setAnswers({});
    setPhase('active');
  };

  if (phase === 'setup') {
    const canStart = effectiveCount >= 1;
    const handleSelectCustom = () => {
      setCountMode('custom');
      const parsed = Number.parseInt(customCountInput, 10);
      if (!Number.isInteger(parsed) || parsed < 1) {
        setCustomCountInput(String(Math.min(15, availablePoolCount)));
      } else if (parsed > availablePoolCount) {
        setCustomCountInput(String(availablePoolCount));
      }
    };

    return (
      <div className="thin-scrollbar flex h-full min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Examen del {moduleLabel}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Banco de {bank.length} preguntas de opción múltiple (teoría, salida de código y errores)
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {/* Topic selector dropdown */}
              <div>
                <label
                  htmlFor="quiz-topic-select"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Temas a incluir
                </label>
                <select
                  id="quiz-topic-select"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="todos">
                    Todo el {moduleLabel} ({bank.length})
                  </option>
                  {topics.map((t) => {
                    const count = bank.filter((q) => q.topic === t).length;
                    return (
                      <option key={t} value={t}>
                        Tema {t} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Count selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Número de preguntas
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <button
                    type="button"
                    disabled={availablePoolCount < 10}
                    onClick={() => setCountMode('10')}
                    className={[
                      'cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                      countMode === '10' && availablePoolCount >= 10
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
                    ].join(' ')}
                  >
                    10 preguntas
                  </button>

                  <button
                    type="button"
                    disabled={availablePoolCount < 20}
                    onClick={() => setCountMode('20')}
                    className={[
                      'cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                      countMode === '20' && availablePoolCount >= 20
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
                    ].join(' ')}
                  >
                    20 preguntas
                  </button>

                  <button
                    type="button"
                    onClick={() => setCountMode('all')}
                    className={[
                      'cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors',
                      countMode === 'all'
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
                    ].join(' ')}
                  >
                    Todas ({availablePoolCount})
                  </button>

                  <button
                    type="button"
                    onClick={handleSelectCustom}
                    className={[
                      'cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors',
                      countMode === 'custom'
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
                    ].join(' ')}
                  >
                    Manual
                  </button>
                </div>

                {countMode === 'custom' && (
                  <div className="mt-2.5 flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-800/60">
                    <label
                      htmlFor="quiz-custom-count"
                      className="text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Cantidad personalizada (1–{availablePoolCount}):
                    </label>
                    <input
                      id="quiz-custom-count"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={availablePoolCount}
                      value={customCountInput}
                      onChange={(e) => setCustomCountInput(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-900 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 sm:w-28 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                )}

                {countMode === 'custom' && !isCustomValid && (
                  <p className="mt-1.5 text-[11px] font-medium text-red-600 dark:text-red-400">
                    Ingresa un número entre 1 y {availablePoolCount}.
                  </p>
                )}
              </div>

              {/* Mode selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Modalidad
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setMode('practica')}
                    className={[
                      'cursor-pointer rounded-xl border p-3 text-left transition-colors',
                      mode === 'practica'
                        ? 'border-teal-600 bg-teal-50/70 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700/80',
                    ].join(' ')}
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Práctica guiada
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      Muestra si acertaste y la explicación al instante.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('examen')}
                    className={[
                      'cursor-pointer rounded-xl border p-3 text-left transition-colors',
                      mode === 'examen'
                        ? 'border-teal-600 bg-teal-50/70 ring-1 ring-inset ring-teal-600/20 dark:border-teal-500 dark:bg-teal-950/60 dark:ring-teal-500/30'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700/80',
                    ].join(' ')}
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Modo examen
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      Califica y muestra explicaciones al finalizar todo.
                    </p>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={startQuiz}
                disabled={!canStart}
                className="w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {canStart
                  ? `Comenzar (${effectiveCount} ${effectiveCount === 1 ? 'pregunta' : 'preguntas'})`
                  : 'Comenzar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const correctCount = prepared.reduce((sum, item) => {
      const chosen = answers[item.question.id];
      return sum + (chosen === item.correctShuffledIndex ? 1 : 0);
    }, 0);
    const total = prepared.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    return (
      <div className="thin-scrollbar flex h-full min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
          {/* Summary card */}
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div
              className={[
                'flex h-14 w-14 items-center justify-center rounded-2xl',
                pct >= 70
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
              ].join(' ')}
            >
              <Award className="h-7 w-7" />
            </div>
            <div>
              <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {pct}%
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Respondiste correctamente <strong className="text-slate-900 dark:text-slate-100">{correctCount}</strong> de{' '}
                <strong className="text-slate-900 dark:text-slate-100">{total}</strong> preguntas
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={startQuiz}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Nuevo intento</span>
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <span>Volver a configurar</span>
              </button>
            </div>
          </div>

          {/* Review list */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Revisión detallada
            </h3>
            {prepared.map((item, idx) => {
              const chosen = answers[item.question.id];
              const isCorrect = chosen === item.correctShuffledIndex;
              return (
                <div
                  key={item.question.id}
                  className={[
                    'rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-900',
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900/70'
                      : 'border-red-200 dark:border-red-900/70',
                  ].join(' ')}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                      )}
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Pregunta {idx + 1}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.question.topic}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                    <InlineCodeText text={item.question.question} />
                  </p>

                  {item.question.code && (
                    <pre className="thin-scrollbar mt-2 overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-100">
                      <code>{item.question.code}</code>
                    </pre>
                  )}

                  <div className="mt-2.5 space-y-1 text-xs">
                    <p
                      className={
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-700 dark:text-red-400'
                      }
                    >
                      <strong>Tu respuesta:</strong>{' '}
                      {chosen !== undefined ? (
                        <InlineCodeText text={item.shuffledOptions[chosen]} />
                      ) : (
                        'Sin responder'
                      )}
                    </p>
                    {!isCorrect && (
                      <p className="text-emerald-700 dark:text-emerald-400">
                        <strong>Respuesta correcta:</strong>{' '}
                        <InlineCodeText
                          text={item.shuffledOptions[item.correctShuffledIndex]}
                        />
                      </p>
                    )}
                    <p className="mt-1.5 rounded-lg bg-slate-50 px-3 py-2 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <InlineCodeText text={item.question.explanation} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active phase
  const current = prepared[currentIndex];
  const chosenIndex = answers[current.question.id];
  const hasAnswered = chosenIndex !== undefined;
  const showInstantFeedback = mode === 'practica' && hasAnswered;
  const answeredCount = Object.keys(answers).length;
  const progressPct = prepared.length > 0 ? Math.round((answeredCount / prepared.length) * 100) : 0;

  const kindLabel =
    current.question.kind === 'codigo'
      ? 'Salida de código'
      : current.question.kind === 'error'
        ? 'Identificar error'
        : 'Teoría';

  return (
    <div className="thin-scrollbar flex h-full min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        {/* Progress bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Pregunta {currentIndex + 1} / {prepared.length}
            </span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 sm:w-36 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
              {answeredCount} respondidas
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPhase('results')}
            className="cursor-pointer rounded-lg bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Finalizar
          </button>
        </div>

        {/* Question card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Tema {current.question.topic}
            </span>
            <span className="rounded-md bg-teal-50 px-2 py-0.5 text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30">
              {kindLabel}
            </span>
          </div>

          <h3 className="mt-3 text-base font-semibold leading-snug text-slate-900 sm:text-lg dark:text-slate-100">
            <InlineCodeText text={current.question.question} />
          </h3>

          {current.question.code && (
            <pre className="thin-scrollbar mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-[13px] leading-relaxed text-slate-100">
              <code>{current.question.code}</code>
            </pre>
          )}

          {/* Options */}
          <div className="mt-4 space-y-2">
            {current.shuffledOptions.map((option, optIdx) => {
              const isSelected = chosenIndex === optIdx;
              const isCorrectOption = optIdx === current.correctShuffledIndex;

              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-teal-500/70 dark:hover:bg-slate-800';
              if (showInstantFeedback) {
                if (isCorrectOption) {
                  styleClass =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500/30 dark:border-emerald-500/80 dark:bg-emerald-950/60 dark:text-emerald-200 dark:ring-emerald-500/30';
                } else if (isSelected) {
                  styleClass =
                    'border-red-400 bg-red-50 text-red-900 ring-1 ring-red-400/30 dark:border-red-500/80 dark:bg-red-950/60 dark:text-red-200 dark:ring-red-500/30';
                } else {
                  styleClass =
                    'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-500';
                }
              } else if (isSelected) {
                styleClass =
                  'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600/30 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={showInstantFeedback}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [current.question.id]: optIdx,
                    }))
                  }
                  className={[
                    'flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all disabled:cursor-default',
                    styleClass,
                  ].join(' ')}
                >
                  <span
                    className={[
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold',
                      showInstantFeedback && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : showInstantFeedback && isSelected && !isCorrectOption
                          ? 'bg-red-600 text-white'
                          : isSelected
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
                    ].join(' ')}
                  >
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span className="flex-1 leading-snug">
                    <InlineCodeText text={option} />
                  </span>
                  {showInstantFeedback && isCorrectOption && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {showInstantFeedback && isSelected && !isCorrectOption && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant explanation in practice mode */}
          {showInstantFeedback && (
            <div
              className={[
                'mt-4 rounded-xl border p-3.5 text-xs leading-relaxed',
                chosenIndex === current.correctShuffledIndex
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200',
              ].join(' ')}
            >
              <strong className="font-semibold">
                {chosenIndex === current.correctShuffledIndex
                  ? '¡Correcto! '
                  : 'No exactamente. '}
              </strong>
              <InlineCodeText text={current.question.explanation} />
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Anterior</span>
          </button>

          {currentIndex < prepared.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((prev) => Math.min(prepared.length - 1, prev + 1))
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              <span>Siguiente</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPhase('results')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
            >
              <span>Ver resultados</span>
            </button>
          )}
        </div>

        {/* Compact question navigator */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          {prepared.map((item, idx) => {
            const ans = answers[item.question.id];
            const isCurrent = idx === currentIndex;
            let pillClass =
              'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
            if (ans !== undefined) {
              if (mode === 'practica') {
                pillClass =
                  ans === item.correctShuffledIndex
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300';
              } else {
                pillClass =
                  'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300';
              }
            }
            return (
              <button
                key={item.question.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={[
                  'h-7 w-7 cursor-pointer rounded-md font-mono text-[11px] font-semibold transition-all',
                  pillClass,
                  isCurrent
                    ? 'ring-2 ring-slate-900 ring-offset-1 dark:ring-slate-100 dark:ring-offset-slate-900'
                    : '',
                ].join(' ')}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
