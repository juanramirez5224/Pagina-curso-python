import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Clock, Terminal, Trash2 } from 'lucide-react';
import type { OutputEntry, PyodideStatus } from '../hooks/usePyodide';

interface InteractiveConsoleProps {
  status: PyodideStatus;
  output: OutputEntry[];
  elapsedMs: number | null;
  lastRunOk: boolean | null;
  onSubmitInput: (value: string) => void;
  onClearOutput: () => void;
  className?: string;
}

export function InteractiveConsole({
  status,
  output,
  elapsedMs,
  lastRunOk,
  onSubmitInput,
  onClearOutput,
  className = '',
}: InteractiveConsoleProps) {
  const [inputValue, setInputValue] = useState('');
  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isWaitingInput = status === 'waiting_input';
  const isLoadingPackages = status === 'loading_packages';
  const isRunning = status === 'running' || isWaitingInput || isLoadingPackages;

  useEffect(() => {
    if (isWaitingInput) {
      setInputValue('');
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isWaitingInput]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ block: 'end' });
  }, [output, isWaitingInput, isLoadingPackages]);

  const { historyEntries, inlinePrompt } = useMemo(() => {
    if (!isWaitingInput || output.length === 0) {
      return { historyEntries: output, inlinePrompt: '' };
    }

    const last = output[output.length - 1];
    if (last.kind !== 'stdout' || last.text.endsWith('\n')) {
      return { historyEntries: output, inlinePrompt: '' };
    }

    const lastNewline = last.text.lastIndexOf('\n');
    if (lastNewline === -1) {
      return {
        historyEntries: output.slice(0, -1),
        inlinePrompt: last.text,
      };
    }

    return {
      historyEntries: [
        ...output.slice(0, -1),
        { ...last, text: last.text.slice(0, lastNewline + 1) },
      ],
      inlinePrompt: last.text.slice(lastNewline + 1),
    };
  }, [output, isWaitingInput]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isWaitingInput) return;
    onSubmitInput(inputValue);
    setInputValue('');
  };

  return (
    <section
      className={[
        'flex flex-col overflow-hidden rounded-xl border bg-slate-950 shadow-sm transition-colors',
        isWaitingInput
          ? 'border-teal-500/60 ring-1 ring-teal-500/30'
          : 'border-slate-200 dark:border-slate-800',
        className,
      ].join(' ')}
    >
      {/* Console Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Terminal className="h-4 w-4 text-slate-400" />
          <span>Consola</span>
          {isLoadingPackages && (
            <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-medium text-sky-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
              Instalando librerías...
            </span>
          )}
          {isWaitingInput && (
            <span className="inline-flex items-center gap-1 rounded-md bg-teal-500/15 px-1.5 py-0.5 text-[11px] font-medium text-teal-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" />
              Esperando entrada
            </span>
          )}
          {elapsedMs !== null && !isRunning && (
            <span
              className={[
                'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium',
                lastRunOk === false
                  ? 'bg-red-500/15 text-red-300'
                  : 'bg-emerald-500/15 text-emerald-300',
              ].join(' ')}
            >
              <Clock className="h-3 w-3" />
              {elapsedMs} ms
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClearOutput}
          disabled={output.length === 0 && elapsedMs === null}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
          title="Limpiar salida de la consola"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Limpiar</span>
        </button>
      </div>

      {/* Console Body */}
      <div
        onClick={() => {
          if (isWaitingInput) {
            inputRef.current?.focus();
          }
        }}
        className={[
          'thin-scrollbar min-h-0 flex-1 overflow-auto p-3.5 font-mono text-[13px] leading-relaxed',
          isWaitingInput ? 'cursor-text' : '',
        ].join(' ')}
      >
        {output.length === 0 && !isWaitingInput ? (
          <p className="text-xs text-slate-500">
            {isLoadingPackages
              ? 'Descargando librerías necesarias desde CDN (solo la primera vez)...'
              : isRunning
                ? 'Ejecutando código...'
                : 'La salida de tu programa aparecerá aquí al presionar "Ejecutar".'}
          </p>
        ) : (
          <div className="whitespace-pre-wrap break-words font-mono text-[13px]">
            {historyEntries.map((entry) => {
              if (entry.kind === 'system') {
                return (
                  <div key={entry.id} className="mt-1 italic text-amber-300">
                    {entry.text}
                  </div>
                );
              }
              return (
                <span
                  key={entry.id}
                  className={
                    entry.kind === 'stderr'
                      ? 'text-red-400'
                      : entry.kind === 'stdin'
                        ? 'text-teal-300'
                        : 'text-slate-100'
                  }
                >
                  {entry.text}
                </span>
              );
            })}

            {isWaitingInput && (
              <form
                onSubmit={handleSubmit}
                className="inline-flex w-full items-baseline gap-0"
              >
                {inlinePrompt ? (
                  <span className="whitespace-pre-wrap text-slate-100">
                    {inlinePrompt}
                  </span>
                ) : (
                  <span
                    className="mr-1 select-none text-teal-400"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Entrada de consola para input()"
                  className="min-w-[8ch] flex-1 bg-transparent font-mono text-[13px] text-teal-300 caret-teal-400 outline-none"
                />
              </form>
            )}
          </div>
        )}
        <div ref={consoleEndRef} />
      </div>
    </section>
  );
}
