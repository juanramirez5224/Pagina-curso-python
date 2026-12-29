import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fromWorkerPayloads,
  toWorkerPayloads,
  type WorkerFilePayload,
  type WorkspaceFile,
} from '../utils/workspaceFiles';
import type { TestCaseResult, TestRunSummary } from '../types/practice';

export type PyodideStatus =
  | 'loading'
  | 'loading_packages'
  | 'ready'
  | 'running'
  | 'waiting_input'
  | 'error';

export type OutputEntryKind = 'stdout' | 'stderr' | 'stdin' | 'system';

export interface OutputEntry {
  id: number;
  kind: OutputEntryKind;
  text: string;
}

export interface RunCodeOptions {
  fileName?: string;
  files?: WorkspaceFile[];
  syncWorkspace?: boolean;
  onFilesSynced?: (files: WorkspaceFile[]) => void;
}

export interface RunTestsParams {
  code: string;
  functionName: string;
  tests: {
    argsJson: string;
    expectedJson: string;
    floatTolerance?: number;
  }[];
  onResults: (summary: TestRunSummary) => void;
}

type WorkerResponse =
  | {
      type: 'status';
      status: 'loading' | 'loading_packages' | 'ready' | 'running' | 'error';
      version?: string;
      message?: string;
    }
  | { type: 'stdout'; id: number; text: string }
  | { type: 'stderr'; id: number; text: string }
  | { type: 'input_request'; id: number }
  | {
      type: 'done';
      id: number;
      elapsedMs: number;
      ok: boolean;
      files?: WorkerFilePayload[];
    }
  | {
      type: 'test_results';
      id: number;
      elapsedMs: number;
      compileError?: string;
      results: TestCaseResult[];
    };

export interface UsePyodideResult {
  status: PyodideStatus;
  pythonVersion: string | null;
  errorMessage: string | null;
  output: OutputEntry[];
  elapsedMs: number | null;
  lastRunOk: boolean | null;
  runCode: (code: string, options?: RunCodeOptions) => void;
  runTests: (params: RunTestsParams) => void;
  submitInput: (value: string) => void;
  stopExecution: () => void;
  clearOutput: () => void;
}

export function usePyodide(): UsePyodideResult {
  const [status, setStatus] = useState<PyodideStatus>('loading');
  const [pythonVersion, setPythonVersion] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [output, setOutput] = useState<OutputEntry[]>([]);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [lastRunOk, setLastRunOk] = useState<boolean | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const activeRunIdRef = useRef<number>(0);
  const nextEntryIdRef = useRef<number>(1);
  const pendingSyncRef = useRef<{
    runId: number;
    previousNames: Set<string>;
    callback: (files: WorkspaceFile[]) => void;
  } | null>(null);
  const pendingTestsRef = useRef<{
    runId: number;
    callback: (summary: TestRunSummary) => void;
  } | null>(null);

  const appendEntry = useCallback((kind: OutputEntryKind, text: string) => {
    setOutput((prev) => {
      if (
        (kind === 'stdout' || kind === 'stderr') &&
        prev.length > 0 &&
        prev[prev.length - 1].kind === kind
      ) {
        const last = prev[prev.length - 1];
        return [...prev.slice(0, -1), { ...last, text: last.text + text }];
      }
      const id = nextEntryIdRef.current++;
      return [...prev, { id, kind, text }];
    });
  }, []);

  const spawnWorker = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }

    pendingSyncRef.current = null;
    pendingTestsRef.current = null;
    setStatus('loading');
    setErrorMessage(null);

    const worker = new Worker(
      new URL('../workers/pyodide.worker.ts', import.meta.url),
      { type: 'module' }
    );

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;

      if (msg.type === 'status') {
        if (msg.status === 'ready') {
          setStatus('ready');
          setPythonVersion(msg.version ?? null);
          setErrorMessage(null);
        } else if (msg.status === 'loading_packages') {
          setStatus('loading_packages');
        } else if (msg.status === 'running') {
          setStatus('running');
        } else if (msg.status === 'error') {
          setStatus('error');
          setErrorMessage(msg.message ?? 'Error al cargar el intérprete de Python.');
        } else {
          setStatus('loading');
        }
        return;
      }

      if (msg.id !== activeRunIdRef.current) {
        return;
      }

      if (msg.type === 'stdout') {
        appendEntry('stdout', msg.text);
        return;
      }

      if (msg.type === 'stderr') {
        appendEntry('stderr', msg.text);
        return;
      }

      if (msg.type === 'input_request') {
        setStatus('waiting_input');
        return;
      }

      if (msg.type === 'test_results') {
        setStatus('ready');
        if (pendingTestsRef.current && pendingTestsRef.current.runId === msg.id) {
          const { callback } = pendingTestsRef.current;
          pendingTestsRef.current = null;
          callback({
            elapsedMs: msg.elapsedMs,
            compileError: msg.compileError,
            results: msg.results,
          });
        }
        return;
      }

      if (msg.type === 'done') {
        setElapsedMs(msg.elapsedMs);
        setLastRunOk(msg.ok);
        setStatus('ready');

        if (
          msg.files &&
          pendingSyncRef.current &&
          pendingSyncRef.current.runId === msg.id
        ) {
          const { previousNames, callback } = pendingSyncRef.current;
          pendingSyncRef.current = null;
          callback(fromWorkerPayloads(msg.files, previousNames));
        } else {
          pendingSyncRef.current = null;
        }
      }
    };

    worker.onerror = (err) => {
      setStatus('error');
      setErrorMessage(err.message || 'Ocurrió un error en el worker de Python.');
    };

    workerRef.current = worker;
    worker.postMessage({ type: 'init' });
  }, [appendEntry]);

  useEffect(() => {
    spawnWorker();
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, [spawnWorker]);

  const runCode = useCallback(
    (code: string, options?: RunCodeOptions) => {
      const worker = workerRef.current;
      if (!worker || status !== 'ready') return;

      const runId = activeRunIdRef.current + 1;
      activeRunIdRef.current = runId;
      pendingTestsRef.current = null;

      if (options?.syncWorkspace && options.onFilesSynced) {
        pendingSyncRef.current = {
          runId,
          previousNames: new Set((options.files ?? []).map((f) => f.name)),
          callback: options.onFilesSynced,
        };
      } else {
        pendingSyncRef.current = null;
      }

      setOutput([]);
      setElapsedMs(null);
      setLastRunOk(null);
      setStatus('running');

      worker.postMessage({
        type: 'run',
        id: runId,
        code,
        fileName: options?.fileName,
        files: options?.files ? toWorkerPayloads(options.files) : undefined,
        syncWorkspace: options?.syncWorkspace ?? false,
      });
    },
    [status]
  );

  const runTests = useCallback(
    (params: RunTestsParams) => {
      const worker = workerRef.current;
      if (!worker || status !== 'ready') return;

      const runId = activeRunIdRef.current + 1;
      activeRunIdRef.current = runId;
      pendingSyncRef.current = null;
      pendingTestsRef.current = {
        runId,
        callback: params.onResults,
      };

      setStatus('running');

      worker.postMessage({
        type: 'run_tests',
        id: runId,
        code: params.code,
        functionName: params.functionName,
        tests: params.tests,
      });
    },
    [status]
  );

  const submitInput = useCallback(
    (value: string) => {
      const worker = workerRef.current;
      if (!worker || status !== 'waiting_input') return;

      appendEntry('stdin', `${value}\n`);
      setStatus('running');
      worker.postMessage({
        type: 'input_response',
        id: activeRunIdRef.current,
        value,
      });
    },
    [appendEntry, status]
  );

  const stopExecution = useCallback(() => {
    if (
      status !== 'running' &&
      status !== 'waiting_input' &&
      status !== 'loading_packages'
    ) {
      return;
    }
    const hadTests = pendingTestsRef.current !== null;
    const testCallback = pendingTestsRef.current?.callback;
    activeRunIdRef.current += 1;
    pendingSyncRef.current = null;
    pendingTestsRef.current = null;

    if (hadTests && testCallback) {
      testCallback({
        elapsedMs: 0,
        compileError: 'Ejecución detenida por el usuario (posible bucle infinito). Reiniciando el entorno de Python...',
        results: [],
      });
    } else {
      appendEntry(
        'system',
        'Ejecución detenida por el usuario. Reiniciando el entorno de Python...'
      );
    }

    setElapsedMs(null);
    setLastRunOk(false);
    spawnWorker();
  }, [appendEntry, spawnWorker, status]);

  const clearOutput = useCallback(() => {
    setOutput([]);
    setElapsedMs(null);
    setLastRunOk(null);
  }, []);

  return {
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
  };
}
