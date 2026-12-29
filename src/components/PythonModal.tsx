import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Terminal, X } from 'lucide-react';
import { PythonRunner } from './PythonRunner';
import type { OutputEntry, PyodideStatus } from '../hooks/usePyodide';

interface PythonModalProps {
  open: boolean;
  onClose: () => void;
  code: string;
  onCodeChange: (value: string) => void;
  status: PyodideStatus;
  pythonVersion: string | null;
  errorMessage: string | null;
  output: OutputEntry[];
  elapsedMs: number | null;
  lastRunOk: boolean | null;
  onRun: (code: string) => void;
  onSubmitInput: (value: string) => void;
  onStop: () => void;
  onClearOutput: () => void;
}

export function PythonModal({
  open,
  onClose,
  code,
  onCodeChange,
  status,
  pythonVersion,
  errorMessage,
  output,
  elapsedMs,
  lastRunOk,
  onRun,
  onSubmitInput,
  onStop,
  onClearOutput,
}: PythonModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const shortVersion = pythonVersion ? pythonVersion.split('.').slice(0, 2).join('.') : '3';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Editor y consola de Python"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-2 backdrop-blur-[2px] sm:p-4 dark:bg-black/70"
    >
      <div className="flex h-[90vh] max-h-[860px] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-teal-400 dark:bg-slate-950 dark:ring-1 dark:ring-slate-700">
              <Terminal className="h-4 w-4" />
            </div>
            <h2 className="truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
              Editor y Consola de Python
            </h2>
            <ModalStatusPill status={status} shortVersion={shortVersion} />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor y consola de Python"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Cerrar</span>
          </button>
        </div>

        {/* Modal Body: side-by-side script.py + Consola */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <PythonRunner
            layout="horizontal"
            code={code}
            onCodeChange={onCodeChange}
            status={status}
            errorMessage={errorMessage}
            output={output}
            elapsedMs={elapsedMs}
            lastRunOk={lastRunOk}
            onRun={onRun}
            onSubmitInput={onSubmitInput}
            onStop={onStop}
            onClearOutput={onClearOutput}
          />
        </div>
      </div>
    </div>
  );
}

function ModalStatusPill({
  status,
  shortVersion,
}: {
  status: PyodideStatus;
  shortVersion: string;
}) {
  if (status === 'loading') {
    return (
      <span className="hidden items-center gap-1.5 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-flex dark:bg-slate-800 dark:text-slate-300">
        <Loader2 className="h-3 w-3 animate-spin" />
        Cargando...
      </span>
    );
  }
  if (status === 'loading_packages') {
    return (
      <span className="hidden items-center gap-1.5 rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-800 ring-1 ring-inset ring-sky-600/20 sm:inline-flex dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-500/30">
        <Loader2 className="h-3 w-3 animate-spin" />
        Instalando librerías...
      </span>
    );
  }
  if (status === 'waiting_input') {
    return (
      <span className="hidden items-center gap-1.5 rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-800 ring-1 ring-inset ring-teal-600/20 sm:inline-flex dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-500/30">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-500" />
        Esperando entrada...
      </span>
    );
  }
  if (status === 'running') {
    return (
      <span className="hidden items-center gap-1.5 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20 sm:inline-flex dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30">
        <Loader2 className="h-3 w-3 animate-spin" />
        Ejecutando...
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span className="hidden items-center gap-1.5 rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700 ring-1 ring-inset ring-red-600/20 sm:inline-flex dark:bg-red-950/60 dark:text-red-300 dark:ring-red-500/30">
        <AlertCircle className="h-3 w-3" />
        Error
      </span>
    );
  }
  return (
    <span className="hidden items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800 ring-1 ring-inset ring-emerald-600/20 sm:inline-flex dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30">
      <CheckCircle2 className="h-3 w-3" />
      Python {shortVersion} listo
    </span>
  );
}
