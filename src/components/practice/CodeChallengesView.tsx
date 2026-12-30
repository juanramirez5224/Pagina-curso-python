import { useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  EyeOff,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { InlineCodeText } from '../InlineCodeText';
import type {
  ChallengeDifficulty,
  CodingChallenge,
  TestRunSummary,
} from '../../types/practice';
import type { PyodideStatus, RunTestsParams } from '../../hooks/usePyodide';

interface CodeChallengesViewProps {
  challenges: CodingChallenge[];
  solvedIds: Set<string>;
  onMarkSolved: (id: string) => void;
  codeById: Record<string, string>;
  onCodeChange: (challengeId: string, code: string) => void;
  resultsById: Record<string, TestRunSummary>;
  onResultsChange: (challengeId: string, summary: TestRunSummary) => void;
  status: PyodideStatus;
  onRunTests: (params: RunTestsParams) => void;
  onStop: () => void;
}

const DIFFICULTY_META: Record<
  ChallengeDifficulty,
  { label: string; badgeClass: string }
> = {
  facil: {
    label: 'Fácil',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  },
  intermedio: {
    label: 'Intermedio',
    badgeClass:
      'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  },
  reto: {
    label: 'Reto',
    badgeClass:
      'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
  },
};

function formatPythonLiteral(value: unknown): string {
  if (value === null || value === undefined) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map((item) => formatPythonLiteral(item)).join(', ')}]`;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).map(
      ([k, v]) => `${JSON.stringify(k)}: ${formatPythonLiteral(v)}`
    );
    return `{${entries.join(', ')}}`;
  }
  return String(value);
}

function formatExpectedDisplay(expectedJson: string): string {
  try {
    return formatPythonLiteral(JSON.parse(expectedJson));
  } catch {
    return expectedJson;
  }
}

function formatArgsDisplay(argsJson: string): string {
  try {
    const parsed = JSON.parse(argsJson) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.map((arg) => formatPythonLiteral(arg)).join(', ');
    }
    return formatPythonLiteral(parsed);
  } catch {
    return argsJson;
  }
}

export function CodeChallengesView({
  challenges,
  solvedIds,
  onMarkSolved,
  codeById,
  onCodeChange,
  resultsById,
  onResultsChange,
  status,
  onRunTests,
  onStop,
}: CodeChallengesViewProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<'todos' | ChallengeDifficulty>('todos');
  const [selectedId, setSelectedId] = useState<string>(challenges[0]?.id ?? '');
  const [showHint, setShowHint] = useState(false);
  const [mobileListOpen, setMobileListOpen] = useState(false);

  useEffect(() => {
    if (!mobileListOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileListOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileListOpen]);

  const filtered = useMemo(
    () =>
      difficultyFilter === 'todos'
        ? challenges
        : challenges.filter((c) => c.difficulty === difficultyFilter),
    [challenges, difficultyFilter]
  );

  const active =
    challenges.find((c) => c.id === selectedId) ?? challenges[0] ?? null;

  const currentCode = active
    ? codeById[active.id] ?? active.starterCode
    : '';
  const currentResults = active ? resultsById[active.id] ?? null : null;

  const canRun = status === 'ready' && active !== null;
  const isRunning =
    status === 'running' ||
    status === 'waiting_input' ||
    status === 'loading_packages';

  const handleRun = () => {
    if (!canRun || !active) return;
    const challengeId = active.id;
    onRunTests({
      code: currentCode,
      functionName: active.functionName,
      tests: active.tests.map((t) => ({
        argsJson: t.argsJson,
        expectedJson: t.expectedJson,
        floatTolerance: t.floatTolerance,
      })),
      onResults: (summary) => {
        onResultsChange(challengeId, summary);
        const allPassed =
          !summary.compileError &&
          summary.results.length > 0 &&
          summary.results.every((r) => r.passed);
        if (allPassed) {
          onMarkSolved(challengeId);
        }
      },
    });
  };

  const latestRunRef = useRef({ handleRun, canRun });
  latestRunRef.current = { handleRun, canRun };

  const extensions = useMemo(() => {
    const runShortcut = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            if (latestRunRef.current.canRun) {
              latestRunRef.current.handleRun();
            }
            return true;
          },
        },
      ])
    );
    return [python(), runShortcut];
  }, []);

  if (!active) return null;

  const visibleTests = active.tests.filter((t) => !t.hidden);
  const diffMeta = DIFFICULTY_META[active.difficulty];
  const passedCount = currentResults
    ? currentResults.results.filter((r) => r.passed).length
    : 0;
  const totalTests = currentResults ? currentResults.results.length : active.tests.length;
  const allPassed =
    Boolean(currentResults) &&
    !currentResults!.compileError &&
    totalTests > 0 &&
    passedCount === totalTests;

  const solvedInListCount = challenges.filter((c) => solvedIds.has(c.id)).length;

  const challengeFilterBar = (
    <div className="flex flex-wrap gap-1">
      {(['todos', 'facil', 'intermedio', 'reto'] as const).map((diff) => (
        <button
          key={diff}
          type="button"
          onClick={() => setDifficultyFilter(diff)}
          className={[
            'cursor-pointer rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors',
            difficultyFilter === diff
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
          ].join(' ')}
        >
          {diff === 'todos' ? 'Todos' : DIFFICULTY_META[diff].label}
        </button>
      ))}
    </div>
  );

  const challengeListItems = (
    <ul className="thin-scrollbar min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
      {filtered.map((ch) => {
        const isSelected = ch.id === active.id;
        const isSolved = solvedIds.has(ch.id);
        const meta = DIFFICULTY_META[ch.difficulty];
        return (
          <li key={ch.id}>
            <button
              type="button"
              onClick={() => {
                setSelectedId(ch.id);
                setShowHint(false);
                setMobileListOpen(false);
              }}
              className={[
                'flex w-full cursor-pointer items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors',
                isSelected
                  ? 'bg-teal-50 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/60 dark:ring-teal-500/30'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              <div className="min-w-0">
                <p
                  className={[
                    'truncate text-xs font-semibold',
                    isSelected
                      ? 'text-teal-900 dark:text-teal-200'
                      : 'text-slate-800 dark:text-slate-200',
                  ].join(' ')}
                >
                  {ch.title}
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span
                    className={[
                      'rounded px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset',
                      meta.badgeClass,
                    ].join(' ')}
                  >
                    {meta.label}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                    {ch.topic}
                  </span>
                </div>
              </div>
              {isSolved && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-hidden p-3 sm:p-4 lg:grid-cols-12">
      {/* Desktop left challenge list (hidden on mobile) */}
      <aside className="hidden flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-3 lg:flex dark:border-slate-800 dark:bg-slate-900">
        <div className="shrink-0 space-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Ejercicios
            </span>
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              {solvedInListCount}/{challenges.length}
            </span>
          </div>

          {challengeFilterBar}
        </div>

        {challengeListItems}
      </aside>

      {/* Right workspace: problem + editor + test results */}
      <div className="thin-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto lg:col-span-9">
        {/* Mobile-only trigger button to open exercises popup */}
        <button
          type="button"
          onClick={() => setMobileListOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={mobileListOpen}
          className="flex w-full shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left shadow-sm transition-colors hover:border-teal-500/60 hover:bg-slate-50 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/60 dark:hover:bg-slate-800"
        >
          <span className="flex min-w-0 items-center gap-2">
            <ListChecks className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Ejercicios
            </span>
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              {solvedInListCount}/{challenges.length}
            </span>
          </span>
          <span className="shrink-0 text-xs font-semibold text-teal-700 dark:text-teal-400">
            Ver lista
          </span>
        </button>
        {/* Problem description */}
        <section className="shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {active.title}
              </h2>
              <span
                className={[
                  'rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset',
                  diffMeta.badgeClass,
                ].join(' ')}
              >
                {diffMeta.label}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                Tema {active.topic}
              </span>
              {solvedIds.has(active.id) && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Resuelto
                </span>
              )}
            </div>

            {active.hint && (
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950"
              >
                <Lightbulb className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <span>{showHint ? 'Ocultar pista' : 'Ver pista'}</span>
              </button>
            )}
          </div>

          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <InlineCodeText text={active.description} />
          </p>

          {showHint && active.hint && (
            <p className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
              <strong>Pista: </strong>
              <InlineCodeText text={active.hint} />
            </p>
          )}

          {visibleTests.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleTests.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11.5px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  <span className="text-slate-500 dark:text-slate-400">
                    {active.functionName}({formatArgsDisplay(t.argsJson)})
                  </span>
                  <span className="mx-1.5 text-slate-400 dark:text-slate-500">→</span>
                  <span className="font-semibold text-teal-700 dark:text-teal-400">
                    {formatExpectedDisplay(t.expectedJson)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Code editor */}
        <section className="flex min-h-[260px] shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#282c34] shadow-sm dark:border-slate-800">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 bg-slate-900 px-3 py-2">
            <span className="font-mono text-xs font-medium text-slate-300">
              solucion.py
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onCodeChange(active.id, active.starterCode)}
                title="Restaurar plantilla inicial"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reiniciar</span>
              </button>

              {isRunning ? (
                <button
                  type="button"
                  onClick={onStop}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>Detener</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={!canRun}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Ejecutar pruebas</span>
                  <kbd className="ml-0.5 hidden rounded bg-teal-700/80 px-1 py-0.5 text-[10px] font-medium text-teal-100 sm:inline">
                    Ctrl+Enter
                  </kbd>
                </button>
              )}
            </div>
          </div>

          <div className="h-[250px] overflow-hidden sm:h-[270px]">
            <CodeMirror
              key={active.id}
              value={currentCode}
              height="100%"
              theme={oneDark}
              extensions={extensions}
              onChange={(val) => onCodeChange(active.id, val)}
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                highlightActiveLine: true,
                bracketMatching: true,
                closeBrackets: true,
                indentOnInput: true,
                tabSize: 4,
              }}
              className="h-full"
            />
          </div>
        </section>

        {/* Test results */}
        <section className="shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Resultados de las pruebas ({active.tests.length} casos)
            </h3>
            {currentResults && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <Clock className="h-3 w-3" />
                {currentResults.elapsedMs} ms
              </span>
            )}
          </div>

          {!currentResults ? (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Escribe tu solución en la función <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-800 dark:bg-slate-800 dark:text-slate-200">{active.functionName}()</code> y pulsa <strong>Ejecutar pruebas</strong> para validar todos los casos (incluyendo pruebas ocultas).
            </p>
          ) : currentResults.compileError ? (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900/70 dark:bg-red-950/40">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-red-800 dark:text-red-300">
                <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                <span>Error al cargar tu solución</span>
              </div>
              <pre className="thin-scrollbar mt-2 overflow-x-auto rounded bg-slate-950 p-2.5 font-mono text-xs text-red-300">
                {currentResults.compileError}
              </pre>
            </div>
          ) : (
            <div className="mt-3 space-y-2.5">
              <div
                className={[
                  'flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold',
                  allPassed
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200',
                ].join(' ')}
              >
                {allPassed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      ¡Todas las pruebas pasaron! ({passedCount}/{totalTests})
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span>
                      Pasaron {passedCount} de {totalTests} pruebas. Revisa los casos fallidos.
                    </span>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {active.tests.map((test, idx) => {
                  const res = currentResults.results[idx];
                  if (!res) return null;
                  return (
                    <div
                      key={test.id}
                      className={[
                        'rounded-lg border p-2.5 text-xs',
                        res.passed
                          ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/70 dark:bg-emerald-950/30'
                          : 'border-red-200 bg-red-50/40 dark:border-red-900/70 dark:bg-red-950/30',
                      ].join(' ')}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-semibold">
                          {res.passed ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                          )}
                          <span
                            className={
                              res.passed
                                ? 'text-emerald-900 dark:text-emerald-200'
                                : 'text-red-900 dark:text-red-200'
                            }
                          >
                            {test.hidden ? `Caso oculto #${idx + 1}` : `Caso #${idx + 1}`}
                          </span>
                        </div>
                        {test.hidden && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
                            <EyeOff className="h-3 w-3" />
                            Oculto
                          </span>
                        )}
                      </div>

                      {!test.hidden ? (
                        <div className="mt-1.5 space-y-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                          <p>
                            <span className="text-slate-500 dark:text-slate-400">Entrada:</span>{' '}
                            {active.functionName}({formatArgsDisplay(test.argsJson)})
                          </p>
                          <p>
                            <span className="text-slate-500 dark:text-slate-400">Esperado:</span>{' '}
                            <span className="text-emerald-700 dark:text-emerald-400">{res.expectedRepr}</span>
                          </p>
                          {!res.error && (
                            <p>
                              <span className="text-slate-500 dark:text-slate-400">Obtenido:</span>{' '}
                              <span
                                className={
                                  res.passed
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-red-700 dark:text-red-400'
                                }
                              >
                                {res.actualRepr}
                              </span>
                            </p>
                          )}
                        </div>
                      ) : (
                        !res.passed &&
                        !res.error && (
                          <p className="mt-1.5 text-[11px] text-red-800 dark:text-red-300">
                            No cumplió un caso oculto; revisa casos borde como 0, negativos o entradas vacías.
                          </p>
                        )
                      )}

                      {res.error && (
                        <pre className="thin-scrollbar mt-1.5 overflow-x-auto rounded bg-slate-950 p-2 font-mono text-[11px] text-red-300">
                          {res.error}
                        </pre>
                      )}

                      {res.stdout && (
                        <pre className="thin-scrollbar mt-1.5 overflow-x-auto rounded bg-slate-900 p-2 font-mono text-[11px] text-slate-200">
                          {res.stdout}
                        </pre>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Mobile-only Exercises Modal Popup */}
      {mobileListOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Lista de ejercicios"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMobileListOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[2px] lg:hidden dark:bg-black/70"
        >
          <div className="flex max-h-[82dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="shrink-0 space-y-2.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Ejercicios
                  </h2>
                  <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                    {solvedInListCount}/{challenges.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileListOpen(false)}
                  aria-label="Cerrar lista de ejercicios"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {challengeFilterBar}
            </div>

            {challengeListItems}
          </div>
        </div>
      )}
    </div>
  );
}
