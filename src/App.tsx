import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { CourseSidebar } from './components/CourseSidebar';
import { LessonPanel } from './components/LessonPanel';
import { usePyodide } from './hooks/usePyodide';
import { useTheme } from './hooks/useTheme';
import { courseModules } from './data/modules';
import {
  createInitialWorkspaceFiles,
  type WorkspaceFile,
} from './utils/workspaceFiles';
import type { CourseModule, Lesson } from './types/course';
import type { TestRunSummary } from './types/practice';
import type { PracticeTab } from './components/PracticeHub';

const PythonModal = lazy(() =>
  import('./components/PythonModal').then((m) => ({ default: m.PythonModal }))
);
const PlaygroundIDE = lazy(() =>
  import('./components/PlaygroundIDE').then((m) => ({ default: m.PlaygroundIDE }))
);
const PracticeHub = lazy(() =>
  import('./components/PracticeHub').then((m) => ({ default: m.PracticeHub }))
);

const FIRST_LESSON = courseModules[0]?.lessons[0] ?? null;

function PanelFallback({ label }: { label: string }) {
  return (
    <div className="flex flex-1 items-center justify-center gap-2 p-6 text-sm text-slate-500 dark:text-slate-400">
      <Loader2 className="h-4 w-4 animate-spin text-teal-600 dark:text-teal-400" />
      <span>{label}</span>
    </div>
  );
}

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [viewMode, setViewMode] = useState<'course' | 'practice' | 'playground'>(
    'course'
  );
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    FIRST_LESSON?.id ?? null
  );
  const [practiceModuleId, setPracticeModuleId] = useState<string | null>(null);
  const [popupCode, setPopupCode] = useState('');
  const [workspaceFiles, setWorkspaceFiles] = useState<WorkspaceFile[]>(() =>
    createInitialWorkspaceFiles()
  );

  // Estado persistente en sesión para la sección Practicar
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('flashcards');
  const [masteredCardIds, setMasteredCardIds] = useState<Set<string>>(
    () => new Set()
  );
  const [solvedChallengeIds, setSolvedChallengeIds] = useState<Set<string>>(
    () => new Set()
  );
  const [challengeCodeById, setChallengeCodeById] = useState<
    Record<string, string>
  >({});
  const [challengeResultsById, setChallengeResultsById] = useState<
    Record<string, TestRunSummary>
  >({});

  // Evitar mostrar salida vieja al cambiar entre popup y Práctica libre
  const lastOutputOriginRef = useRef<'popup' | 'playground' | null>(null);

  const {
    status,
    pythonVersion,
    errorMessage,
    output,
    elapsedMs,
    lastRunOk,
    runCode,
    runTests,
    submitInput,
    stopExecution,
    clearOutput,
  } = usePyodide();

  const hasUnsavedWork = useMemo(() => {
    // Solo advertir por trabajo real en Práctica libre o código escrito en retos
    if (Object.keys(challengeCodeById).length > 0) return true;
    if (workspaceFiles.length > 1) return true;
    const only = workspaceFiles[0];
    if (!only) return false;
    return (
      only.name !== 'main.py' ||
      only.content.trim().length > 0 ||
      only.kind === 'binary'
    );
  }, [challengeCodeById, workspaceFiles]);

  // Avisar al usuario antes de cerrar o recargar la pestaña si tiene código o archivos sin descargar
  useEffect(() => {
    if (!hasUnsavedWork) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedWork]);

  const flatLessons = useMemo(() => {
    const list: { module: CourseModule; lesson: Lesson }[] = [];
    for (const mod of courseModules) {
      for (const lesson of mod.lessons) {
        list.push({ module: mod, lesson });
      }
    }
    return list;
  }, []);

  const currentIndex = flatLessons.findIndex(
    (entry) => entry.lesson.id === selectedLessonId
  );
  const currentEntry = currentIndex >= 0 ? flatLessons[currentIndex] : null;
  const activePracticeModule =
    viewMode === 'practice'
      ? courseModules.find((m) => m.id === practiceModuleId) ?? null
      : null;
  const isPlayground = viewMode === 'playground';
  const isPractice = viewMode === 'practice' && activePracticeModule !== null;

  const isLastLessonOfModule = Boolean(
    currentEntry &&
      currentEntry.module.lessons[currentEntry.module.lessons.length - 1]?.id ===
        currentEntry.lesson.id
  );

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
    setViewMode('course');
  };

  const handleSelectPractice = (mod: CourseModule) => {
    setPracticeModuleId(mod.id);
    setEditorOpen(false);
    setViewMode('practice');
  };

  const handleToggleEditor = () => {
    setEditorOpen((prev) => {
      const next = !prev;
      if (next && lastOutputOriginRef.current === 'playground') {
        clearOutput();
        lastOutputOriginRef.current = 'popup';
      }
      return next;
    });
  };

  const handleLoadCode = (snippet: string) => {
    setPopupCode(snippet);
    clearOutput();
    lastOutputOriginRef.current = 'popup';
    setEditorOpen(true);
  };

  const handleOpenPlayground = () => {
    setEditorOpen(false);
    if (lastOutputOriginRef.current === 'popup') {
      clearOutput();
      lastOutputOriginRef.current = 'playground';
    }
    setViewMode('playground');
    setSidebarOpen(false);
  };

  const handlePrevLesson = () => {
    if (currentIndex > 0) {
      handleSelectLesson(flatLessons[currentIndex - 1].lesson);
    }
  };

  const handleNextLesson = () => {
    if (currentIndex >= 0 && currentIndex < flatLessons.length - 1) {
      handleSelectLesson(flatLessons[currentIndex + 1].lesson);
    }
  };

  const handleToggleMastered = (id: string, mastered: boolean) => {
    setMasteredCardIds((prev) => {
      const next = new Set(prev);
      if (mastered) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleMarkSolved = (id: string) => {
    setSolvedChallengeIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleChallengeCodeChange = (challengeId: string, code: string) => {
    setChallengeCodeById((prev) => ({ ...prev, [challengeId]: code }));
  };

  const handleChallengeResultsChange = (
    challengeId: string,
    summary: TestRunSummary
  ) => {
    setChallengeResultsById((prev) => ({ ...prev, [challengeId]: summary }));
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Header
        status={status}
        pythonVersion={pythonVersion}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        editorOpen={editorOpen}
        onToggleEditor={handleToggleEditor}
        disableEditorPopup={isPlayground}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <CourseSidebar
          modules={courseModules}
          selectedLessonId={selectedLessonId}
          activePracticeModuleId={isPractice ? activePracticeModule.id : null}
          isPlaygroundActive={isPlayground}
          onSelectLesson={handleSelectLesson}
          onSelectPractice={handleSelectPractice}
          onOpenPlayground={handleOpenPlayground}
          open={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        {isPlayground ? (
          <Suspense fallback={<PanelFallback label="Cargando Práctica libre..." />}>
            <PlaygroundIDE
              files={workspaceFiles}
              onFilesChange={setWorkspaceFiles}
              onBackToCourse={() => setViewMode('course')}
              status={status}
              errorMessage={errorMessage}
              output={output}
              elapsedMs={elapsedMs}
              lastRunOk={lastRunOk}
              onRun={(code, options) => {
                lastOutputOriginRef.current = 'playground';
                runCode(code, options);
              }}
              onSubmitInput={submitInput}
              onStop={stopExecution}
              onClearOutput={clearOutput}
            />
          </Suspense>
        ) : isPractice ? (
          <Suspense fallback={<PanelFallback label="Cargando Practicar..." />}>
            <PracticeHub
              module={activePracticeModule}
              tab={practiceTab}
              onTabChange={setPracticeTab}
              masteredCardIds={masteredCardIds}
              onToggleMastered={handleToggleMastered}
              solvedChallengeIds={solvedChallengeIds}
              onMarkSolved={handleMarkSolved}
              challengeCodeById={challengeCodeById}
              onChallengeCodeChange={handleChallengeCodeChange}
              challengeResultsById={challengeResultsById}
              onChallengeResultsChange={handleChallengeResultsChange}
              status={status}
              onRunTests={runTests}
              onStop={stopExecution}
            />
          </Suspense>
        ) : (
          <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden p-3 sm:p-4">
            {currentEntry ? (
              <LessonPanel
                moduleLabel={
                  currentEntry.module.label ?? `Módulo ${currentEntry.module.number}`
                }
                moduleTitle={currentEntry.module.title}
                moduleTheme={currentEntry.module.theme}
                lesson={currentEntry.lesson}
                onLoadCode={handleLoadCode}
                hasPrev={currentIndex > 0}
                hasNext={currentIndex < flatLessons.length - 1}
                onPrev={handlePrevLesson}
                onNext={handleNextLesson}
                onGoToPractice={
                  isLastLessonOfModule && currentEntry.module.practice
                    ? () => handleSelectPractice(currentEntry.module)
                    : undefined
                }
              />
            ) : (
              <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                Selecciona una lección en el panel izquierdo o abre el editor de Python desde la esquina superior derecha.
              </div>
            )}
          </main>
        )}
      </div>

      {editorOpen && !isPlayground && (
        <Suspense fallback={null}>
          <PythonModal
            open={editorOpen && !isPlayground}
            onClose={() => setEditorOpen(false)}
            code={popupCode}
            onCodeChange={setPopupCode}
            status={status}
            pythonVersion={pythonVersion}
            errorMessage={errorMessage}
            output={output}
            elapsedMs={elapsedMs}
            lastRunOk={lastRunOk}
            onRun={(code) => {
              lastOutputOriginRef.current = 'popup';
              runCode(code);
            }}
            onSubmitInput={submitInput}
            onStop={stopExecution}
            onClearOutput={clearOutput}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
