import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  Code2,
  GraduationCap,
  Lightbulb,
  PenLine,
  Target,
} from 'lucide-react';
import { InlineCodeText } from './InlineCodeText';
import type { Lesson, ModuleTheme } from '../types/course';

interface LessonPanelProps {
  moduleLabel: string;
  moduleTitle: string;
  moduleTheme?: ModuleTheme;
  lesson: Lesson;
  onLoadCode: (code: string) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoToPractice?: () => void;
}

export function LessonPanel({
  moduleLabel,
  moduleTitle,
  moduleTheme = 'default',
  lesson,
  onLoadCode,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onGoToPractice,
}: LessonPanelProps) {
  const isChemistry = moduleTheme === 'chemistry';
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
    setLoadedKey(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [lesson.id]);

  const handleLoad = (key: string, code: string) => {
    onLoadCode(code);
    setLoadedKey(key);
    window.setTimeout(() => {
      setLoadedKey((current) => (current === key ? null : current));
    }, 1500);
  };

  return (
    <article className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Scrollable lesson content */}
      <div
        ref={scrollContainerRef}
        className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8"
      >
        <div className="mx-auto max-w-4xl">
        {/* Lesson header */}
        <header
          className={[
            'border-b pb-4',
            isChemistry
              ? 'border-violet-200/80 dark:border-violet-900/60'
              : 'border-slate-200 dark:border-slate-800',
          ].join(' ')}
        >
          <div
            className={[
              'flex flex-wrap items-center gap-2 text-xs font-medium',
              isChemistry
                ? 'text-violet-700 dark:text-violet-300'
                : 'text-teal-700 dark:text-teal-300',
            ].join(' ')}
          >
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 ring-1 ring-inset',
                isChemistry
                  ? 'bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-950/70 dark:text-violet-300 dark:ring-violet-500/30'
                  : 'bg-teal-50 text-teal-700 ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30',
              ].join(' ')}
            >
              {isChemistry && <Atom className="h-3.5 w-3.5 shrink-0" />}
              <span>
                {moduleLabel} · Lección {lesson.number}
              </span>
            </span>
            <span className="text-slate-400 dark:text-slate-600">·</span>
            <span className="text-slate-500 dark:text-slate-400">{moduleTitle}</span>
          </div>

          <h2 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {lesson.title}
          </h2>
          {lesson.summary && (
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <InlineCodeText text={lesson.summary} />
            </p>
          )}

          {lesson.objectives && lesson.objectives.length > 0 && (
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <Target
                  className={[
                    'h-3.5 w-3.5',
                    isChemistry
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-teal-600 dark:text-teal-400',
                  ].join(' ')}
                />
                <span>Objetivos</span>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {lesson.objectives.map((objective, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-snug">
                    <span
                      className={[
                        'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                        isChemistry ? 'bg-violet-500' : 'bg-teal-500',
                      ].join(' ')}
                    />
                    <span>
                      <InlineCodeText text={objective} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </header>

        {/* Lesson sections */}
        <div className="mt-5 space-y-6">
          {lesson.sections.length === 0 && !lesson.exercise && (
            <div
              className={[
                'flex flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center',
                isChemistry
                  ? 'border-violet-200 bg-violet-50/40 dark:border-violet-800/60 dark:bg-violet-950/30'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-800/40',
              ].join(' ')}
            >
              <div
                className={[
                  'mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-inset dark:bg-slate-900',
                  isChemistry
                    ? 'text-violet-600 ring-violet-200 dark:text-violet-400 dark:ring-violet-800/70'
                    : 'text-slate-500 ring-slate-200 dark:text-slate-400 dark:ring-slate-700',
                ].join(' ')}
              >
                {isChemistry ? (
                  <Atom className="h-5 w-5" />
                ) : (
                  <BookOpen className="h-5 w-5" />
                )}
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Lección vacía · En preparación
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Este espacio está listo para agregar los temas, librerías y
                ejemplos de código de esta lección.
              </p>
            </div>
          )}

          {lesson.sections.map((section, idx) => {
            const examples =
              section.codeExamples ??
              (section.codeExample ? [section.codeExample] : []);

            return (
              <section key={idx} className="space-y-3">
                {section.heading && (
                  <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                    {section.heading}
                  </h3>
                )}

                {section.paragraphs?.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <InlineCodeText text={paragraph} />
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-1.5 pl-1 text-sm text-slate-700 dark:text-slate-300">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                        <span>
                          <InlineCodeText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {examples.map((example, exIdx) => {
                  const exampleKey = `section-${idx}-${exIdx}`;
                  const isLoaded = loadedKey === exampleKey;
                  return (
                    <div
                      key={exampleKey}
                      className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
                        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-300">
                          <Code2
                            className={[
                              'h-3.5 w-3.5 shrink-0',
                              isChemistry ? 'text-violet-400' : 'text-teal-400',
                            ].join(' ')}
                          />
                          <span className="truncate">
                            {example.title ?? 'Ejemplo en Python'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleLoad(exampleKey, example.code)}
                          className={[
                            'inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors',
                            isLoaded
                              ? 'bg-emerald-600/20 text-emerald-300'
                              : isChemistry
                                ? 'bg-slate-800 text-slate-200 hover:bg-violet-600 hover:text-white'
                                : 'bg-slate-800 text-slate-200 hover:bg-teal-600 hover:text-white',
                          ].join(' ')}
                        >
                          {isLoaded ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Cargado</span>
                            </>
                          ) : (
                            <span>Cargar en el editor</span>
                          )}
                        </button>
                      </div>
                      {example.description && (
                        <p className="border-b border-slate-800/80 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-400">
                          {example.description}
                        </p>
                      )}
                      <pre className="thin-scrollbar overflow-x-auto p-3 font-mono text-[12.5px] leading-relaxed text-slate-100">
                        <code>{example.code.trimEnd()}</code>
                      </pre>
                    </div>
                  );
                })}

                {section.tip && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/35 dark:text-amber-200">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <p>
                      <InlineCodeText text={section.tip} />
                    </p>
                  </div>
                )}
              </section>
            );
          })}

          {/* Practice exercise */}
          {lesson.exercise && (
            <section
              className={[
                'rounded-xl border p-4',
                isChemistry
                  ? 'border-violet-200 bg-violet-50/50 dark:border-violet-800/60 dark:bg-violet-950/30'
                  : 'border-teal-200 bg-teal-50/50 dark:border-teal-800/60 dark:bg-teal-950/30',
              ].join(' ')}
            >
              <div
                className={[
                  'flex items-center gap-2 text-xs font-semibold uppercase tracking-wider',
                  isChemistry
                    ? 'text-violet-800 dark:text-violet-300'
                    : 'text-teal-800 dark:text-teal-300',
                ].join(' ')}
              >
                <PenLine
                  className={[
                    'h-4 w-4',
                    isChemistry
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-teal-600 dark:text-teal-400',
                  ].join(' ')}
                />
                <span>Práctica sugerida</span>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {lesson.exercise.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <InlineCodeText text={lesson.exercise.prompt} />
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {lesson.exercise.starterCode && (
                  <button
                    type="button"
                    onClick={() => handleLoad('exercise', lesson.exercise!.starterCode!)}
                    className={[
                      'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                      loadedKey === 'exercise'
                        ? 'bg-emerald-600 text-white'
                        : isChemistry
                          ? 'bg-violet-600 text-white hover:bg-violet-500'
                          : 'bg-teal-600 text-white hover:bg-teal-500',
                    ].join(' ')}
                  >
                    {loadedKey === 'exercise' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Plantilla cargada</span>
                      </>
                    ) : (
                      <span>Cargar plantilla</span>
                    )}
                  </button>
                )}

                {lesson.exercise.hint && (
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className={[
                      'inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium transition-colors dark:bg-slate-900',
                      isChemistry
                        ? 'border-violet-200 text-violet-800 hover:bg-violet-50 dark:border-violet-800 dark:text-violet-300 dark:hover:bg-violet-950/60'
                        : 'border-teal-200 text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:text-teal-300 dark:hover:bg-teal-950/60',
                    ].join(' ')}
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                    <span>{showHint ? 'Ocultar pista' : 'Ver pista'}</span>
                  </button>
                )}
              </div>

              {lesson.exercise.hint && showHint && (
                <p
                  className={[
                    'mt-3 rounded-lg border bg-white px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300',
                    isChemistry
                      ? 'border-violet-200/80 dark:border-violet-800/70'
                      : 'border-teal-200/80 dark:border-teal-800/70',
                  ].join(' ')}
                >
                  <strong
                    className={[
                      'font-semibold',
                      isChemistry
                        ? 'text-violet-800 dark:text-violet-300'
                        : 'text-teal-800 dark:text-teal-300',
                    ].join(' ')}
                  >
                    Pista:{' '}
                  </strong>
                  <InlineCodeText text={lesson.exercise.hint} />
                </p>
              )}
            </section>
          )}
        </div>
        </div>
      </div>

      {/* Footer navigation */}
      <footer className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Anterior</span>
        </button>

        {onGoToPractice ? (
          <button
            type="button"
            onClick={onGoToPractice}
            className={[
              'inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors',
              isChemistry
                ? 'bg-violet-600 hover:bg-violet-500'
                : 'bg-teal-600 hover:bg-teal-500',
            ].join(' ')}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Ir a Practicar</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            <span>Siguiente</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </footer>
    </article>
  );
}
