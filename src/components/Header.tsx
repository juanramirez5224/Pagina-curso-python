import {
  AlertCircle,
  Code2,
  Loader2,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import type { PyodideStatus } from '../hooks/usePyodide';

interface HeaderProps {
  status: PyodideStatus;
  pythonVersion: string | null;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  editorOpen: boolean;
  onToggleEditor: () => void;
  disableEditorPopup?: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({
  status,
  pythonVersion,
  sidebarOpen,
  onToggleSidebar,
  editorOpen,
  onToggleEditor,
  disableEditorPopup = false,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-white/80 sm:px-4 dark:border-slate-800 dark:bg-slate-900/95 dark:supports-[backdrop-filter]:bg-slate-900/85">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Ocultar contenido del curso' : 'Mostrar contenido del curso'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {sidebarOpen ? <X className="h-4 w-4 lg:hidden" /> : <Menu className="h-4 w-4 lg:hidden" />}
          <Menu className="hidden h-4 w-4 lg:block" />
        </button>

        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm dark:bg-slate-800 dark:ring-1 dark:ring-slate-700">
            <Code2 className="h-4 w-4" />
          </div>
          <div className="flex min-w-0 items-baseline gap-2">
            <h1 className="truncate text-sm font-semibold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
              Python Básico
            </h1>
            <span className="shrink-0 rounded-md bg-teal-50 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-500/30">
              CUCEI
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-pressed={isDark}
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:h-9 sm:w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700 dark:hover:text-amber-200"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <PythonLauncherButton
          status={status}
          pythonVersion={pythonVersion}
          editorOpen={editorOpen}
          disableEditorPopup={disableEditorPopup}
          onClick={onToggleEditor}
        />
      </div>
    </header>
  );
}

function PythonLauncherButton({
  status,
  pythonVersion,
  editorOpen,
  disableEditorPopup,
  onClick,
}: {
  status: PyodideStatus;
  pythonVersion: string | null;
  editorOpen: boolean;
  disableEditorPopup: boolean;
  onClick: () => void;
}) {
  const shortVersion = pythonVersion ? pythonVersion.split('.').slice(0, 2).join('.') : '3';

  let label = `Python ${shortVersion} listo`;
  let dotClass = 'bg-emerald-500';
  let borderClass = editorOpen
    ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
    : 'border-slate-200 bg-white text-slate-800 shadow-sm hover:border-teal-500/60 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-500/60 dark:hover:bg-slate-700';
  let iconWrapClass = editorOpen
    ? 'bg-teal-700/80 text-white'
    : 'bg-slate-900 text-teal-400 dark:bg-slate-950';

  if (status === 'loading') {
    label = 'Cargando Python...';
    if (!editorOpen) {
      borderClass =
        'border-slate-200 bg-slate-50 text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700';
    }
  } else if (status === 'loading_packages') {
    label = 'Instalando librerías...';
    if (!editorOpen) {
      borderClass =
        'border-sky-300 bg-sky-50 text-sky-900 shadow-sm hover:border-sky-400 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:border-sky-600';
    }
  } else if (status === 'waiting_input') {
    label = 'Esperando entrada...';
    dotClass = 'bg-teal-500 animate-pulse';
    if (!editorOpen) {
      borderClass =
        'border-teal-300 bg-teal-50 text-teal-900 shadow-sm hover:border-teal-400 hover:bg-teal-100/70 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200 dark:hover:border-teal-600 dark:hover:bg-teal-950';
    }
  } else if (status === 'running') {
    label = 'Ejecutando...';
    if (!editorOpen) {
      borderClass =
        'border-amber-300 bg-amber-50 text-amber-900 shadow-sm hover:border-amber-400 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:border-amber-600';
    }
  } else if (status === 'error') {
    label = 'Error al cargar Python';
    if (!editorOpen) {
      borderClass =
        'border-red-300 bg-red-50 text-red-800 shadow-sm hover:border-red-400 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200 dark:hover:border-red-700';
      iconWrapClass = 'bg-red-600 text-white';
    }
  }

  const statusContent = (
    <>
      <span
        className={[
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors',
          iconWrapClass,
        ].join(' ')}
      >
        <Terminal className="h-3.5 w-3.5" />
      </span>

      <span className="hidden items-center gap-1.5 sm:inline-flex">
        {status === 'loading' ||
        status === 'loading_packages' ||
        status === 'running' ? (
          <Loader2
            className={[
              'h-3.5 w-3.5 animate-spin',
              editorOpen
                ? 'text-white'
                : status === 'running'
                  ? 'text-amber-600 dark:text-amber-400'
                  : status === 'loading_packages'
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-slate-500 dark:text-slate-400',
            ].join(' ')}
          />
        ) : status === 'error' ? (
          <AlertCircle
            className={['h-3.5 w-3.5', editorOpen ? 'text-white' : 'text-red-600 dark:text-red-400'].join(' ')}
          />
        ) : (
          <span
            className={[
              'h-2 w-2 rounded-full',
              editorOpen ? 'bg-white' : dotClass,
            ].join(' ')}
          />
        )}
        <span className="whitespace-nowrap">{label}</span>
      </span>

      <span className="inline-flex items-center sm:hidden">
        {status === 'loading' ||
        status === 'loading_packages' ||
        status === 'running' ? (
          <Loader2
            className={[
              'h-3.5 w-3.5 animate-spin',
              editorOpen
                ? 'text-white'
                : status === 'running'
                  ? 'text-amber-600 dark:text-amber-400'
                  : status === 'loading_packages'
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-slate-500 dark:text-slate-400',
            ].join(' ')}
          />
        ) : status === 'error' ? (
          <AlertCircle
            className={['h-3.5 w-3.5', editorOpen ? 'text-white' : 'text-red-600 dark:text-red-400'].join(' ')}
          />
        ) : (
          <span
            className={[
              'h-2 w-2 rounded-full',
              editorOpen ? 'bg-white' : dotClass,
            ].join(' ')}
          />
        )}
      </span>
    </>
  );

  if (disableEditorPopup) {
    return (
      <div
        className={[
          'inline-flex shrink-0 items-center gap-2 rounded-lg border px-2 py-1.5 text-xs font-semibold sm:px-2.5',
          borderClass.replace(/hover:[^\s]+/g, ''),
        ].join(' ')}
      >
        {statusContent}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={editorOpen}
      title={editorOpen ? 'Cerrar editor y consola de Python' : 'Abrir editor y consola de Python'}
      className={[
        'inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-xs font-semibold transition-all sm:px-2.5',
        borderClass,
      ].join(' ')}
    >
      {statusContent}
    </button>
  );
}
