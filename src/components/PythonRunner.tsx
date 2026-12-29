import { useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { Play, Square, FileCode2, AlertTriangle, Download } from 'lucide-react';
import { InteractiveConsole } from './InteractiveConsole';
import type { OutputEntry, PyodideStatus } from '../hooks/usePyodide';

interface PythonRunnerProps {
  code: string;
  onCodeChange: (value: string) => void;
  status: PyodideStatus;
  errorMessage: string | null;
  output: OutputEntry[];
  elapsedMs: number | null;
  lastRunOk: boolean | null;
  onRun: (code: string) => void;
  onSubmitInput: (value: string) => void;
  onStop: () => void;
  onClearOutput: () => void;
  layout?: 'horizontal' | 'stacked';
  defaultFileName?: string;
}

export function PythonRunner({
  code,
  onCodeChange,
  status,
  errorMessage,
  output,
  elapsedMs,
  lastRunOk,
  onRun,
  onSubmitInput,
  onStop,
  onClearOutput,
  layout = 'horizontal',
  defaultFileName = 'script.py',
}: PythonRunnerProps) {
  const [fileName, setFileName] = useState(defaultFileName);

  const latestRef = useRef({ code, status, onRun });
  latestRef.current = { code, status, onRun };

  const extensions = useMemo(() => {
    const runShortcut = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            const {
              code: currentCode,
              status: currentStatus,
              onRun: handleRun,
            } = latestRef.current;
            if (currentStatus === 'ready') {
              handleRun(currentCode);
            }
            return true;
          },
        },
      ])
    );

    return [python(), runShortcut];
  }, []);

  const canRun = status === 'ready';
  const isRunning =
    status === 'running' ||
    status === 'waiting_input' ||
    status === 'loading_packages';

  const handleDownload = () => {
    const cleaned = fileName
      .trim()
      .replace(/[\\/:*?"<>|]+/g, '_')
      .replace(/^\.+/, '');
    const baseName = cleaned.length > 0 ? cleaned : 'script.py';
    const finalName = baseName.toLowerCase().endsWith('.py')
      ? baseName
      : `${baseName}.py`;

    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = finalName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const isStacked = layout === 'stacked';

  return (
    <div
      className={[
        'flex h-full min-h-0 flex-1 flex-col gap-3',
        isStacked ? '' : 'p-3 sm:p-4',
      ].join(' ')}
    >
      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <p className="font-medium">No se pudo iniciar Python en el navegador</p>
            <p className="mt-0.5 text-xs text-red-700 dark:text-red-300">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Workspace split: Editor + Console */}
      <div
        className={
          isStacked
            ? 'flex min-h-0 flex-1 flex-col gap-3'
            : 'grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12'
        }
      >
        {/* Editor Card */}
        <section
          className={[
            'flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#282c34] shadow-sm dark:border-slate-800',
            isStacked
              ? 'min-h-[240px] flex-[1.35]'
              : 'min-h-[320px] lg:col-span-7 lg:min-h-0',
          ].join(' ')}
        >
          {/* Editor Toolbar */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 bg-slate-900 px-3 py-2">
            <div className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-300">
              <FileCode2 className="h-4 w-4 shrink-0 text-teal-400" />
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                onBlur={() => {
                  const trimmed = fileName.trim();
                  if (!trimmed) {
                    setFileName('script.py');
                  } else if (!trimmed.toLowerCase().endsWith('.py')) {
                    setFileName(`${trimmed}.py`);
                  }
                }}
                aria-label="Nombre del archivo Python"
                title="Haz clic para cambiar el nombre del archivo"
                className="w-32 rounded bg-transparent px-1 py-0.5 font-mono text-xs text-slate-200 transition-colors hover:bg-slate-800 focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 sm:w-40"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleDownload}
                disabled={code.length === 0}
                title="Descargar código como archivo .py"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Descargar</span>
              </button>

              {isRunning ? (
                <button
                  type="button"
                  onClick={onStop}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-500"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>Detener</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onRun(code)}
                  disabled={!canRun}
                  title="Ejecutar código (Ctrl+Enter)"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Ejecutar</span>
                  <kbd className="ml-0.5 hidden rounded bg-teal-700/80 px-1 py-0.5 text-[10px] font-medium text-teal-100 sm:inline">
                    Ctrl+Enter
                  </kbd>
                </button>
              )}
            </div>
          </div>

          {/* CodeMirror Editor */}
          <div className="min-h-0 flex-1 overflow-hidden">
            <CodeMirror
              value={code}
              height="100%"
              theme={oneDark}
              extensions={extensions}
              onChange={onCodeChange}
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                highlightActiveLine: true,
                foldGutter: true,
                autocompletion: true,
                bracketMatching: true,
                closeBrackets: true,
                indentOnInput: true,
                tabSize: 4,
              }}
              className="h-full"
            />
          </div>
        </section>

        {/* Interactive Console Output Card */}
        <InteractiveConsole
          status={status}
          output={output}
          elapsedMs={elapsedMs}
          lastRunOk={lastRunOk}
          onSubmitInput={onSubmitInput}
          onClearOutput={onClearOutput}
          className={
            isStacked
              ? 'min-h-[190px] flex-1'
              : 'min-h-[220px] lg:col-span-5 lg:min-h-0'
          }
        />
      </div>
    </div>
  );
}
