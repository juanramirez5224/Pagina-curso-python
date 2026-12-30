import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Code2,
  GraduationCap,
  HelpCircle,
  Layers,
  X,
  XCircle,
} from 'lucide-react';
import { FlashcardsView } from './practice/FlashcardsView';
import { QuizExamView } from './practice/QuizExamView';
import { CodeChallengesView } from './practice/CodeChallengesView';
import type { CourseModule } from '../types/course';
import type { TestRunSummary } from '../types/practice';
import type { PyodideStatus, RunTestsParams } from '../hooks/usePyodide';

export type PracticeTab = 'flashcards' | 'examen' | 'codigo';

interface PracticeHubProps {
  module: CourseModule;
  tab: PracticeTab;
  onTabChange: (tab: PracticeTab) => void;
  masteredCardIds: Set<string>;
  onToggleMastered: (id: string, mastered: boolean) => void;
  solvedChallengeIds: Set<string>;
  onMarkSolved: (id: string) => void;
  challengeCodeById: Record<string, string>;
  onChallengeCodeChange: (challengeId: string, code: string) => void;
  challengeResultsById: Record<string, TestRunSummary>;
  onChallengeResultsChange: (challengeId: string, summary: TestRunSummary) => void;
  status: PyodideStatus;
  onRunTests: (params: RunTestsParams) => void;
  onStop: () => void;
}

export function PracticeHub({
  module,
  tab,
  onTabChange,
  masteredCardIds,
  onToggleMastered,
  solvedChallengeIds,
  onMarkSolved,
  challengeCodeById,
  onChallengeCodeChange,
  challengeResultsById,
  onChallengeResultsChange,
  status,
  onRunTests,
  onStop,
}: PracticeHubProps) {
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (tab !== 'codigo') {
      setShowGuide(false);
    }
  }, [tab]);

  const practice = module.practice;
  if (!practice) return null;

  const moduleLabel = module.label ?? `Módulo ${module.number}`;
  const solvedInModuleCount = practice.challenges.filter((c) =>
    solvedChallengeIds.has(c.id)
  ).length;

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      {/* Header bar with 3 tabs */}
      <div className="flex shrink-0 flex-col gap-2 border-b border-slate-200 bg-white px-3 py-2 sm:px-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {moduleLabel}
              </p>
              <h2 className="text-sm font-bold leading-tight text-slate-900 dark:text-slate-100">
                Practicar
              </h2>
            </div>
          </div>

          {tab === 'codigo' && (
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 lg:hidden dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
            >
              <HelpCircle className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>
                Cómo resolver
                <span className="hidden sm:inline"> (ejemplo)</span>
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {tab === 'codigo' && (
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 lg:inline-flex dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
            >
              <HelpCircle className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              <span>Cómo resolver (ejemplo)</span>
            </button>
          )}

          <nav
            className="grid w-full grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 lg:flex lg:w-auto lg:items-center dark:border-slate-800 dark:bg-slate-950"
            aria-label="Modos de práctica"
          >
            <button
              type="button"
              onClick={() => onTabChange('flashcards')}
              className={[
                'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors lg:inline-flex lg:flex-row lg:gap-1.5 lg:px-3 lg:text-xs',
                tab === 'flashcards'
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
              ].join(' ')}
            >
              <span className="inline-flex items-center gap-1 lg:contents">
                <Layers className="h-3.5 w-3.5 shrink-0 text-teal-600 lg:order-1 dark:text-teal-400" />
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 lg:order-3 dark:bg-slate-900 dark:text-slate-300">
                  {practice.flashcards.length}
                </span>
              </span>
              <span className="leading-tight lg:order-2">Flashcards</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('examen')}
              className={[
                'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors lg:inline-flex lg:flex-row lg:gap-1.5 lg:px-3 lg:text-xs',
                tab === 'examen'
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
              ].join(' ')}
            >
              <span className="inline-flex items-center gap-1 lg:contents">
                <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-teal-600 lg:order-1 dark:text-teal-400" />
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 lg:order-3 dark:bg-slate-900 dark:text-slate-300">
                  {practice.quizBank.length}
                </span>
              </span>
              <span className="leading-tight lg:order-2">Examen</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('codigo')}
              className={[
                'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors lg:inline-flex lg:flex-row lg:gap-1.5 lg:px-3 lg:text-xs',
                tab === 'codigo'
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100',
              ].join(' ')}
            >
              <span className="inline-flex items-center gap-1 lg:contents">
                <Code2 className="h-3.5 w-3.5 shrink-0 text-teal-600 lg:order-1 dark:text-teal-400" />
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700 lg:order-3 dark:bg-emerald-950/70 dark:text-emerald-300">
                  {solvedInModuleCount}/{practice.challenges.length}
                </span>
              </span>
              <span className="leading-tight lg:order-2">Pruebas de código</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Active tab content */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {tab === 'flashcards' && (
          <FlashcardsView
            key={module.id}
            cards={practice.flashcards}
            masteredIds={masteredCardIds}
            onToggleMastered={onToggleMastered}
          />
        )}
        {tab === 'examen' && (
          <QuizExamView
            key={module.id}
            bank={practice.quizBank}
            moduleLabel={moduleLabel}
          />
        )}
        {tab === 'codigo' && (
          <CodeChallengesView
            key={module.id}
            challenges={practice.challenges}
            solvedIds={solvedChallengeIds}
            onMarkSolved={onMarkSolved}
            codeById={challengeCodeById}
            onCodeChange={onChallengeCodeChange}
            resultsById={challengeResultsById}
            onResultsChange={onChallengeResultsChange}
            status={status}
            onRunTests={onRunTests}
            onStop={onStop}
          />
        )}
      </div>

      {showGuide && (
        <CodeChallengeGuideModal onClose={() => setShowGuide(false)} />
      )}
    </main>
  );
}

function CodeChallengeGuideModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cómo resolver una prueba de código"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[2px] sm:p-4 dark:bg-black/70"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30">
              <HelpCircle className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
                Cómo resolver una prueba de código
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ejemplo completo paso a paso
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="thin-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 text-sm text-slate-700 dark:text-slate-300">
          {/* Step 1: Problem */}
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              1. Lee el enunciado
            </h4>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="font-medium text-slate-900 dark:text-slate-100">
                Implementa la función{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700">
                  triple(n)
                </code>{' '}
                que devuelva el número{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700">
                  n
                </code>{' '}
                multiplicado por 3.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  triple(4) → <strong className="text-teal-700 dark:text-teal-400">12</strong>
                </span>
                <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  triple(-2) → <strong className="text-teal-700 dark:text-teal-400">-6</strong>
                </span>
              </div>
            </div>
          </section>

          {/* Step 2: Starter code */}
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              2. Parte de la plantilla inicial
            </h4>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              En el editor aparecerá la función ya definida con{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                pass
              </code>
              . Conserva el nombre exacto de la función y sus parámetros, y reemplaza{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                pass
              </code>{' '}
              por tu solución.
            </p>
            <pre className="thin-scrollbar overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-100">
              <code>{`def triple(n):
    # Reemplaza pass con tu código
    pass`}</code>
            </pre>
          </section>

          {/* Step 3: Wrong vs Right */}
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              3. Usa return (no print ni input)
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col overflow-hidden rounded-xl border border-red-200 bg-red-50/40 dark:border-red-900/70 dark:bg-red-950/30">
                <div className="flex items-center gap-1.5 border-b border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 dark:border-red-900/70 dark:bg-red-950/60 dark:text-red-300">
                  <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  <span>Incorrecto</span>
                </div>
                <pre className="thin-scrollbar flex-1 overflow-x-auto bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{`def triple(n):
    n = int(input("Número: "))
    print(n * 3)`}</code>
                </pre>
                <p className="p-2.5 text-[11.5px] leading-snug text-red-800 dark:text-red-200">
                  Las pruebas ya envían{' '}
                  <code className="rounded bg-red-100 px-1 font-mono dark:bg-red-900/60 dark:text-red-100">n</code>{' '}
                  como parámetro y revisan lo que devuelve{' '}
                  <code className="rounded bg-red-100 px-1 font-mono dark:bg-red-900/60 dark:text-red-100">return</code>.
                  Con <code className="rounded bg-red-100 px-1 font-mono dark:bg-red-900/60 dark:text-red-100">print()</code>{' '}
                  la función devuelve{' '}
                  <code className="rounded bg-red-100 px-1 font-mono dark:bg-red-900/60 dark:text-red-100">None</code> y
                  las pruebas fallan.
                </p>
              </div>

              <div className="flex flex-col overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                <div className="flex items-center gap-1.5 border-b border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Correcto</span>
                </div>
                <pre className="thin-scrollbar flex-1 overflow-x-auto bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{`def triple(n):
    resultado = n * 3
    return resultado`}</code>
                </pre>
                <p className="p-2.5 text-[11.5px] leading-snug text-emerald-800 dark:text-emerald-200">
                  Usa el parámetro{' '}
                  <code className="rounded bg-emerald-100 px-1 font-mono dark:bg-emerald-900/60 dark:text-emerald-100">n</code>{' '}
                  directamente y entrega el resultado con{' '}
                  <code className="rounded bg-emerald-100 px-1 font-mono dark:bg-emerald-900/60 dark:text-emerald-100">return</code>.
                  También se puede escribir en una línea:{' '}
                  <code className="rounded bg-emerald-100 px-1 font-mono dark:bg-emerald-900/60 dark:text-emerald-100">
                    return n * 3
                  </code>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Step 4: Quick rules */}
          <section className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              4. Reglas rápidas
            </h4>
            <ul className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>
                  <strong>No uses <code>input()</code>:</strong> las pruebas pasan los
                  valores directamente a tu función.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>
                  <strong>Devuelve siempre con <code>return</code>:</strong> si olvidas{' '}
                  <code>return</code>, Python devuelve <code>None</code>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>
                  <strong>No cambies el nombre de la función:</strong> el verificador
                  la busca exactamente como aparece en la plantilla.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>
                  <strong>Casos visibles y ocultos:</strong> al pulsar{' '}
                  <strong>Ejecutar pruebas</strong> se comprueban todos; puedes usar{' '}
                  <code>print()</code> temporalmente para revisar valores intermedios.
                </span>
              </li>
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end border-t border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/90">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            ¡Entendido!
          </button>
        </div>
      </div>
    </div>
  );
}
