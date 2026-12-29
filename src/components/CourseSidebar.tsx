import { useEffect, useState } from 'react';
import {
  Atom,
  BookOpen,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Layers,
  PanelLeftOpen,
  Terminal,
} from 'lucide-react';
import type { CourseModule, Lesson } from '../types/course';

interface CourseSidebarProps {
  modules: CourseModule[];
  selectedLessonId: string | null;
  activePracticeModuleId: string | null;
  isPlaygroundActive: boolean;
  onSelectLesson: (lesson: Lesson) => void;
  onSelectPractice: (module: CourseModule) => void;
  onOpenPlayground: () => void;
  open: boolean;
  onOpenSidebar: () => void;
  onCloseMobile: () => void;
}

export function CourseSidebar({
  modules,
  selectedLessonId,
  activePracticeModuleId,
  isPlaygroundActive,
  onSelectLesson,
  onSelectPractice,
  onOpenPlayground,
  open,
  onOpenSidebar,
  onCloseMobile,
}: CourseSidebarProps) {
  const effectiveSelectedLessonId =
    isPlaygroundActive || activePracticeModuleId !== null ? null : selectedLessonId;
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    const activeMod = modules.find((mod) =>
      mod.lessons.some((lesson) => lesson.id === selectedLessonId)
    );
    const defaultMod = activeMod ?? modules[0];
    if (defaultMod) {
      initial[defaultMod.id] = true;
    }
    return initial;
  });

  // Mantener expandido el módulo que contiene la lección seleccionada
  useEffect(() => {
    if (!selectedLessonId) return;
    const activeMod = modules.find((mod) =>
      mod.lessons.some((lesson) => lesson.id === selectedLessonId)
    );
    if (activeMod) {
      setExpandedModules((prev) =>
        prev[activeMod.id] ? prev : { ...prev, [activeMod.id]: true }
      );
    }
  }, [modules, selectedLessonId]);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const handleOpenModuleFromRail = (moduleId: string) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: true }));
    onOpenSidebar();
  };

  const activeModuleId =
    activePracticeModuleId ??
    modules.find((mod) =>
      mod.lessons.some((lesson) => lesson.id === effectiveSelectedLessonId)
    )?.id ??
    null;

  return (
    <>
      {/* Overlay for mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/20 backdrop-blur-[1px] lg:hidden dark:bg-black/60"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Compact persistent module mini-rail (always visible when sidebar is collapsed on desktop, and underneath drawer on mobile) */}
      <div
        className={[
          'z-10 flex w-12 shrink-0 flex-col items-center border-r border-slate-200 bg-white py-2.5 sm:w-14 dark:border-slate-800 dark:bg-slate-900',
          open ? 'lg:hidden' : 'lg:flex',
        ].join(' ')}
        aria-label="Acceso rápido a módulos"
      >
        <button
          type="button"
          onClick={onOpenSidebar}
          title="Expandir contenido del curso"
          aria-label="Expandir contenido del curso"
          className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>

        <div className="thin-scrollbar flex w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-1">
          <button
            type="button"
            onClick={onOpenPlayground}
            title="Práctica libre (pantalla completa)"
            aria-label="Abrir práctica libre en pantalla completa"
            aria-current={isPlaygroundActive ? 'page' : undefined}
            className={[
              'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border bg-slate-900 text-teal-400 shadow-sm transition-colors hover:bg-slate-800 sm:h-10 sm:w-10 dark:bg-slate-950 dark:hover:bg-slate-800',
              isPlaygroundActive
                ? 'border-teal-500 ring-2 ring-teal-500/40'
                : 'border-slate-800 dark:border-slate-700',
            ].join(' ')}
          >
            <Terminal className="h-4 w-4" />
          </button>

          <div className="my-0.5 h-px w-6 shrink-0 bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

          {modules.map((mod) => {
            const isActiveModule = mod.id === activeModuleId;
            const moduleLabel = mod.label ?? `Módulo ${mod.number}`;
            const shortLabel = mod.shortLabel ?? `M${mod.number}`;
            const isChemistry = mod.theme === 'chemistry';
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleOpenModuleFromRail(mod.id)}
                title={`${moduleLabel}: ${mod.title}`}
                aria-label={`Abrir ${moduleLabel}: ${mod.title}`}
                className={[
                  'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs font-bold text-white shadow-sm transition-all sm:h-10 sm:w-10',
                  isChemistry
                    ? isActiveModule
                      ? 'border-violet-400 bg-violet-800 ring-2 ring-violet-500/40 hover:bg-violet-700'
                      : 'border-violet-700 bg-violet-800 hover:bg-violet-700'
                    : isActiveModule
                      ? 'border-teal-400 bg-slate-800 ring-2 ring-teal-500/40 hover:bg-slate-700'
                      : 'border-slate-700 bg-slate-800 hover:bg-slate-700',
                ].join(' ')}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full expanded sidebar */}
      <aside
        className={[
          'fixed inset-y-14 left-0 z-20 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out lg:static lg:inset-auto lg:z-0 lg:shrink-0 dark:border-slate-800 dark:bg-slate-900',
          open
            ? 'translate-x-0 shadow-lg lg:flex lg:w-72 lg:shadow-none'
            : '-translate-x-full lg:hidden',
        ].join(' ')}
      >
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-slate-200 px-4 dark:border-slate-800">
          <BookOpen className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Contenido del curso
          </h2>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto p-3">
          {/* Full-tab free practice section above Module 1 */}
          <div className="mb-3">
            <button
              type="button"
              onClick={() => {
                onOpenPlayground();
                onCloseMobile();
              }}
              aria-current={isPlaygroundActive ? 'page' : undefined}
              className={[
                'group flex w-full cursor-pointer items-center gap-3 rounded-xl border bg-slate-900 px-3 py-2.5 text-left text-white shadow-sm transition-all hover:border-teal-600/60 hover:bg-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800',
                isPlaygroundActive
                  ? 'border-teal-500 ring-2 ring-teal-500/40'
                  : 'border-slate-800 dark:border-slate-700',
              ].join(' ')}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-teal-400 ring-1 ring-inset ring-slate-700 transition-colors group-hover:bg-teal-600 group-hover:text-white group-hover:ring-teal-500">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-tight">
                  Práctica libre
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-slate-400 group-hover:text-slate-300">
                  Terminal en pantalla completa
                </span>
              </span>
            </button>
          </div>

          {modules.length === 0 ? (
            <div className="flex flex-col items-start gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-left dark:border-slate-700 dark:bg-slate-800/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-400 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-500 dark:ring-slate-700">
                <Layers className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Sin módulos aún
              </p>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                La estructura base está lista. Cuando agregues temas o prácticas en{' '}
                <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  src/data/modules.ts
                </code>
                , aparecerán aquí.
              </p>
            </div>
          ) : (
            <nav className="space-y-2.5" aria-label="Módulos del curso">
              {modules.map((mod) => {
                const isExpanded = Boolean(expandedModules[mod.id]);
                const isActiveModule = mod.id === activeModuleId;
                const moduleLabel = mod.label ?? `Módulo ${mod.number}`;
                const isChemistry = mod.theme === 'chemistry';

                return (
                  <section
                    key={mod.id}
                    className={[
                      'overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-slate-900',
                      isChemistry
                        ? isActiveModule
                          ? 'border-violet-600 ring-2 ring-violet-500/30'
                          : 'border-violet-200 dark:border-violet-800/60'
                        : isActiveModule
                          ? 'border-slate-700 ring-2 ring-teal-500/30 dark:border-slate-600'
                          : 'border-slate-200 dark:border-slate-800',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      aria-expanded={isExpanded}
                      className={[
                        'flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left text-white transition-colors',
                        isChemistry
                          ? 'bg-violet-800 hover:bg-violet-700'
                          : 'bg-slate-800 hover:bg-slate-700',
                      ].join(' ')}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={[
                              'inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider',
                              isChemistry ? 'text-violet-200' : 'text-teal-300',
                            ].join(' ')}
                          >
                            {isChemistry && <Atom className="h-3.5 w-3.5 shrink-0" />}
                            <span>{moduleLabel}</span>
                          </span>
                          <span
                            className={[
                              'rounded px-1.5 py-0.5 text-[10px] font-semibold',
                              isChemistry
                                ? 'bg-violet-700 text-violet-100'
                                : 'bg-slate-700 text-slate-200',
                            ].join(' ')}
                          >
                            {mod.lessons.length}
                          </span>
                        </div>
                        <h3 className="truncate text-xs font-semibold text-white">
                          {mod.title}
                        </h3>
                      </div>

                      {isExpanded ? (
                        <ChevronDown
                          className={[
                            'h-4 w-4 shrink-0',
                            isChemistry ? 'text-violet-200' : 'text-slate-300',
                          ].join(' ')}
                        />
                      ) : (
                        <ChevronRight
                          className={[
                            'h-4 w-4 shrink-0',
                            isChemistry ? 'text-violet-200' : 'text-slate-300',
                          ].join(' ')}
                        />
                      )}
                    </button>

                    {isExpanded && (
                      <ul
                        className={[
                          'space-y-0.5 border-t bg-white p-1.5 dark:bg-slate-900',
                          isChemistry
                            ? 'border-violet-100 dark:border-violet-900/60'
                            : 'border-slate-200/70 dark:border-slate-800',
                        ].join(' ')}
                      >
                        {mod.lessons.map((lesson) => {
                          const isActive = lesson.id === effectiveSelectedLessonId;
                          return (
                            <li key={lesson.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectLesson(lesson);
                                  onCloseMobile();
                                }}
                                className={[
                                  'flex w-full cursor-pointer items-start gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                                  isChemistry
                                    ? isActive
                                      ? 'bg-violet-50 font-medium text-violet-950 ring-1 ring-inset ring-violet-600/25 dark:bg-violet-950/70 dark:text-violet-200 dark:ring-violet-500/35'
                                      : 'text-slate-700 hover:bg-violet-50/70 hover:text-violet-950 dark:text-slate-300 dark:hover:bg-violet-950/40 dark:hover:text-violet-100'
                                    : isActive
                                      ? 'bg-teal-50 font-medium text-teal-900 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100',
                                ].join(' ')}
                              >
                                <span
                                  className={[
                                    'mt-0.5 shrink-0 font-mono text-[11px] font-semibold',
                                    isChemistry
                                      ? isActive
                                        ? 'text-violet-700 dark:text-violet-300'
                                        : 'text-violet-400 dark:text-violet-400/80'
                                      : isActive
                                        ? 'text-teal-700 dark:text-teal-300'
                                        : 'text-slate-400 dark:text-slate-500',
                                  ].join(' ')}
                                >
                                  {lesson.number}
                                </span>
                                <span className="leading-snug">{lesson.title}</span>
                              </button>
                            </li>
                          );
                        })}
                        {mod.practice && (
                          <li className="mt-1 border-t border-slate-100 pt-1 dark:border-slate-800">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectPractice(mod);
                                onCloseMobile();
                              }}
                              className={[
                                'flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors',
                                isChemistry
                                  ? activePracticeModuleId === mod.id
                                    ? 'bg-violet-600 text-white shadow-sm'
                                    : 'bg-violet-50/70 text-violet-800 hover:bg-violet-100 dark:bg-violet-950/50 dark:text-violet-300 dark:hover:bg-violet-950/80'
                                  : activePracticeModuleId === mod.id
                                    ? 'bg-teal-600 text-white shadow-sm'
                                    : 'bg-teal-50/70 text-teal-800 hover:bg-teal-100 dark:bg-teal-950/50 dark:text-teal-300 dark:hover:bg-teal-950/80',
                              ].join(' ')}
                            >
                              <GraduationCap
                                className={[
                                  'h-4 w-4 shrink-0',
                                  isChemistry
                                    ? activePracticeModuleId === mod.id
                                      ? 'text-violet-100'
                                      : 'text-violet-600 dark:text-violet-400'
                                    : activePracticeModuleId === mod.id
                                      ? 'text-teal-100'
                                      : 'text-teal-600 dark:text-teal-400',
                                ].join(' ')}
                              />
                              <span>Practicar</span>
                            </button>
                          </li>
                        )}
                      </ul>
                    )}
                  </section>
                );
              })}
            </nav>
          )}
        </div>
      </aside>
    </>
  );
}
