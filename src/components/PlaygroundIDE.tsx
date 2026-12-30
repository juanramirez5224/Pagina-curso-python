import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  Check,
  Download,
  File as FileIcon,
  FileCode2,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Pencil,
  Play,
  Square,
  Terminal,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { InteractiveConsole } from './InteractiveConsole';
import {
  MAX_FILE_BYTES,
  MAX_TOTAL_BYTES,
  downloadSingleFile,
  downloadWorkspaceZip,
  formatBytes,
  getMimeType,
  getTextByteSize,
  getTotalWorkspaceSize,
  isImageFile,
  isTextFile,
  sanitizeFileName,
  type WorkspaceFile,
} from '../utils/workspaceFiles';
import type {
  OutputEntry,
  PyodideStatus,
  RunCodeOptions,
} from '../hooks/usePyodide';

interface PlaygroundIDEProps {
  files: WorkspaceFile[];
  onFilesChange: Dispatch<SetStateAction<WorkspaceFile[]>>;
  onBackToCourse: () => void;
  status: PyodideStatus;
  errorMessage: string | null;
  output: OutputEntry[];
  elapsedMs: number | null;
  lastRunOk: boolean | null;
  onRun: (code: string, options?: RunCodeOptions) => void;
  onSubmitInput: (value: string) => void;
  onStop: () => void;
  onClearOutput: () => void;
}

function getFileIcon(name: string, className = 'h-4 w-4 shrink-0') {
  const lower = name.toLowerCase();
  if (lower.endsWith('.py') || lower.endsWith('.pyi')) {
    return <FileCode2 className={`${className} text-teal-500`} />;
  }
  if (isImageFile(name)) {
    return <ImageIcon className={`${className} text-violet-500`} />;
  }
  if (lower.endsWith('.csv') || lower.endsWith('.tsv')) {
    return <FileSpreadsheet className={`${className} text-emerald-600`} />;
  }
  if (isTextFile(name)) {
    return <FileText className={`${className} text-slate-500`} />;
  }
  return <FileIcon className={`${className} text-amber-600`} />;
}

export function PlaygroundIDE({
  files,
  onFilesChange,
  onBackToCourse,
  status,
  errorMessage,
  output,
  elapsedMs,
  lastRunOk,
  onRun,
  onSubmitInput,
  onStop,
  onClearOutput,
}: PlaygroundIDEProps) {
  const [activeFileName, setActiveFileName] = useState<string>(
    files[0]?.name ?? 'main.py'
  );
  const [lastPythonFileName, setLastPythonFileName] = useState<string | null>(
    files.find((f) => f.name.toLowerCase().endsWith('.py'))?.name ?? null
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [renamingFile, setRenamingFile] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [isZipping, setIsZipping] = useState(false);
  const [mobileFilesOpen, setMobileFilesOpen] = useState(false);

  // Cerrar el popup de archivos en móvil al presionar Escape (si no se está creando/renombrando)
  useEffect(() => {
    if (!mobileFilesOpen || isCreating || renamingFile) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileFilesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileFilesOpen, isCreating, renamingFile]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeFile = useMemo(
    () => files.find((f) => f.name === activeFileName) ?? files[0] ?? null,
    [files, activeFileName]
  );

  // Asegurar que activeFileName y lastPythonFileName siempre apunten a archivos existentes
  useEffect(() => {
    if (files.length === 0) return;
    if (!files.some((f) => f.name === activeFileName)) {
      setActiveFileName(files[0].name);
    }
    if (
      !lastPythonFileName ||
      !files.some(
        (f) => f.name === lastPythonFileName && f.name.toLowerCase().endsWith('.py')
      )
    ) {
      const firstPy = files.find((f) => f.name.toLowerCase().endsWith('.py'));
      setLastPythonFileName(firstPy?.name ?? null);
    }
  }, [files, activeFileName, lastPythonFileName]);

  const targetPythonFile = useMemo(() => {
    if (activeFile && activeFile.name.toLowerCase().endsWith('.py')) {
      return activeFile;
    }
    if (lastPythonFileName) {
      const match = files.find((f) => f.name === lastPythonFileName);
      if (match) return match;
    }
    return files.find((f) => f.name.toLowerCase().endsWith('.py')) ?? null;
  }, [activeFile, files, lastPythonFileName]);

  const totalBytes = useMemo(() => getTotalWorkspaceSize(files), [files]);
  const usagePercent = Math.min(100, (totalBytes / MAX_TOTAL_BYTES) * 100);

  const canRun = status === 'ready' && targetPythonFile !== null;
  const isRunning =
    status === 'running' ||
    status === 'waiting_input' ||
    status === 'loading_packages';

  const handleRunActive = () => {
    if (!canRun || !targetPythonFile) return;
    setNotice(null);
    onRun(targetPythonFile.content, {
      fileName: targetPythonFile.name,
      files,
      syncWorkspace: true,
      onFilesSynced: (syncedFiles) => {
        onFilesChange(syncedFiles);
      },
    });
  };

  const latestRunRef = useRef({ handleRunActive, canRun });
  latestRunRef.current = { handleRunActive, canRun };

  const pythonExtensions = useMemo(() => {
    const runShortcut = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            if (latestRunRef.current.canRun) {
              latestRunRef.current.handleRunActive();
            }
            return true;
          },
        },
      ])
    );
    return [python(), runShortcut];
  }, []);

  const plainExtensions = useMemo(() => {
    const runShortcut = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            if (latestRunRef.current.canRun) {
              latestRunRef.current.handleRunActive();
            }
            return true;
          },
        },
      ])
    );
    return [runShortcut];
  }, []);

  const handleSelectFile = (name: string) => {
    setActiveFileName(name);
    if (name.toLowerCase().endsWith('.py')) {
      setLastPythonFileName(name);
    }
    onFilesChange((prev) =>
      prev.map((file) =>
        file.name === name && file.generated ? { ...file, generated: false } : file
      )
    );
    setMobileFilesOpen(false);
  };

  const handleCreateFile = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeFileName(newFileName);
    if (!cleaned) {
      setIsCreating(false);
      setNewFileName('');
      return;
    }

    const finalName = cleaned.includes('.') ? cleaned : `${cleaned}.py`;
    if (files.some((f) => f.name.toLowerCase() === finalName.toLowerCase())) {
      setNotice(`Ya existe un archivo llamado "${finalName}".`);
      return;
    }

    const newFile: WorkspaceFile = {
      name: finalName,
      kind: 'text',
      content: '',
      mimeType: getMimeType(finalName),
      size: 0,
    };

    onFilesChange((prev) => [...prev, newFile]);
    setActiveFileName(finalName);
    if (finalName.toLowerCase().endsWith('.py')) {
      setLastPythonFileName(finalName);
    }
    setIsCreating(false);
    setNewFileName('');
    setNotice(null);
    setMobileFilesOpen(false);
  };

  const handleStartRename = (name: string) => {
    setRenamingFile(name);
    setRenameValue(name);
    setNotice(null);
  };

  const handleConfirmRename = (e: FormEvent) => {
    e.preventDefault();
    if (!renamingFile) return;

    const cleaned = sanitizeFileName(renameValue);
    if (!cleaned || cleaned === renamingFile) {
      setRenamingFile(null);
      return;
    }

    if (
      files.some(
        (f) =>
          f.name !== renamingFile &&
          f.name.toLowerCase() === cleaned.toLowerCase()
      )
    ) {
      setNotice(`Ya existe un archivo llamado "${cleaned}".`);
      return;
    }

    const updatedMime = getMimeType(cleaned);
    onFilesChange((prev) =>
      prev.map((f) =>
        f.name === renamingFile ? { ...f, name: cleaned, mimeType: updatedMime } : f
      )
    );

    if (activeFileName === renamingFile) {
      setActiveFileName(cleaned);
    }
    if (lastPythonFileName === renamingFile) {
      setLastPythonFileName(cleaned.toLowerCase().endsWith('.py') ? cleaned : null);
    }
    setRenamingFile(null);
    setNotice(null);
  };

  const handleDeleteFile = (name: string) => {
    onFilesChange((prev) => {
      const remaining = prev.filter((f) => f.name !== name);
      if (remaining.length === 0) {
        return [
          {
            name: 'main.py',
            kind: 'text',
            content: '',
            mimeType: getMimeType('main.py'),
            size: 0,
          },
        ];
      }
      return remaining;
    });
    setNotice(null);
  };

  const handleUploadFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (selected.length === 0) return;

    const warnings: string[] = [];
    const additions: WorkspaceFile[] = [];
    let runningTotal = getTotalWorkspaceSize(files);

    for (const file of selected) {
      const safeName = sanitizeFileName(file.name) || 'archivo';

      if (file.size > MAX_FILE_BYTES) {
        warnings.push(
          `"${safeName}" supera el máximo de ${formatBytes(MAX_FILE_BYTES)} por archivo.`
        );
        continue;
      }

      const existing = files.find(
        (f) => f.name.toLowerCase() === safeName.toLowerCase()
      );
      const projectedTotal =
        runningTotal - (existing?.size ?? 0) + file.size;

      if (projectedTotal > MAX_TOTAL_BYTES) {
        warnings.push(
          `"${safeName}" excede el límite total de ${formatBytes(MAX_TOTAL_BYTES)}.`
        );
        continue;
      }

      const mimeType = file.type || getMimeType(safeName);
      if (isTextFile(safeName, mimeType)) {
        const content = await file.text();
        additions.push({
          name: safeName,
          kind: 'text',
          content,
          mimeType: getMimeType(safeName),
          size: getTextByteSize(content),
        });
      } else {
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        additions.push({
          name: safeName,
          kind: 'binary',
          content: '',
          bytes,
          mimeType,
          size: bytes.byteLength,
        });
      }

      runningTotal = projectedTotal;
    }

    if (additions.length > 0) {
      onFilesChange((prev) => {
        const map = new Map(prev.map((f) => [f.name.toLowerCase(), f]));
        for (const item of additions) {
          map.set(item.name.toLowerCase(), item);
        }
        return Array.from(map.values());
      });
      const lastAdded = additions[additions.length - 1];
      setActiveFileName(lastAdded.name);
      if (lastAdded.name.toLowerCase().endsWith('.py')) {
        setLastPythonFileName(lastAdded.name);
      }
    }

    setNotice(warnings.length > 0 ? warnings.join(' ') : null);
  };

  const handleEditorChange = (value: string) => {
    if (!activeFile || activeFile.kind !== 'text') return;
    const newSize = getTextByteSize(value);
    const otherBytes = totalBytes - activeFile.size;
    if (otherBytes + newSize > MAX_TOTAL_BYTES) {
      setNotice(
        `No puedes superar el límite total de ${formatBytes(MAX_TOTAL_BYTES)}.`
      );
      return;
    }
    onFilesChange((prev) =>
      prev.map((f) =>
        f.name === activeFile.name ? { ...f, content: value, size: newSize } : f
      )
    );
  };

  const handleDownloadZip = async () => {
    if (files.length === 0 || isZipping) return;
    setIsZipping(true);
    try {
      await downloadWorkspaceZip(files, 'proyecto-python.zip');
    } catch {
      setNotice('No se pudo generar el archivo .zip.');
    } finally {
      setIsZipping(false);
    }
  };

  const activeIsPy = Boolean(activeFile?.name.toLowerCase().endsWith('.py'));
  const activeIsImage = Boolean(
    activeFile &&
      activeFile.kind === 'binary' &&
      isImageFile(activeFile.name, activeFile.mimeType)
  );

  const fileExplorerActions = (
    <>
      <button
        type="button"
        onClick={() => {
          setIsCreating(true);
          setNewFileName('');
          setNotice(null);
        }}
        title="Crear nuevo archivo"
        aria-label="Crear nuevo archivo"
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
      >
        <FilePlus2 className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        title="Subir archivos o imágenes (.py, .csv, .txt, .png, .jpg...)"
        aria-label="Subir archivos"
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
      >
        <Upload className="h-4 w-4" />
      </button>
    </>
  );

  const fileExplorerContent = (
    <>
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-1.5">
        {isCreating && (
          <form onSubmit={handleCreateFile} className="mb-1.5 flex items-center gap-1 px-1">
            <input
              type="text"
              autoFocus
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setIsCreating(false);
                  setNewFileName('');
                }
              }}
              placeholder="modulo.py"
              className="min-w-0 flex-1 rounded-md border border-teal-500 bg-white px-2 py-1 font-mono text-xs text-slate-900 outline-none ring-1 ring-teal-500/30 dark:bg-slate-800 dark:text-slate-100"
            />
            <button
              type="submit"
              aria-label="Confirmar nuevo archivo"
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded bg-teal-600 text-white hover:bg-teal-500"
            >
              <Check className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        <ul className="space-y-0.5">
          {files.map((file) => {
            const isActive = activeFile?.name === file.name;
            const isRenaming = renamingFile === file.name;

            if (isRenaming) {
              return (
                <li key={file.name} className="px-1 py-0.5">
                  <form onSubmit={handleConfirmRename} className="flex items-center gap-1">
                    <input
                      type="text"
                      autoFocus
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setRenamingFile(null);
                      }}
                      onBlur={() => setRenamingFile(null)}
                      className="min-w-0 flex-1 rounded-md border border-teal-500 bg-white px-2 py-1 font-mono text-xs text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
                    />
                  </form>
                </li>
              );
            }

            return (
              <li
                key={file.name}
                className={[
                  'group flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 transition-colors',
                  isActive
                    ? 'bg-teal-50 text-teal-900 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-500/30'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => handleSelectFile(file.name)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
                >
                  {getFileIcon(file.name, 'h-3.5 w-3.5 shrink-0')}
                  <span className="truncate font-mono text-xs font-medium">
                    {file.name}
                  </span>
                  {file.generated && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                      title="Archivo generado por Python"
                    />
                  )}
                </button>

                <div className="flex shrink-0 items-center gap-0.5">
                  <span
                    className={[
                      'font-mono text-[10px] text-slate-400 dark:text-slate-500',
                      isActive ? 'hidden' : 'group-hover:hidden',
                    ].join(' ')}
                  >
                    {formatBytes(file.size)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStartRename(file.name)}
                    title="Renombrar archivo"
                    aria-label={`Renombrar ${file.name}`}
                    className={[
                      'h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white',
                      isActive ? 'flex' : 'hidden group-hover:flex',
                    ].join(' ')}
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFile(file.name)}
                    title="Eliminar archivo"
                    aria-label={`Eliminar ${file.name}`}
                    className={[
                      'h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-500 hover:bg-white hover:text-red-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-red-400',
                      isActive ? 'flex' : 'hidden group-hover:flex',
                    ].join(' ')}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="shrink-0 border-t border-slate-100 bg-slate-50/70 px-3 py-2 text-[10.5px] leading-snug text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
        Temporal: los archivos se borran al cerrar el navegador.
      </div>
    </>
  );

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleUploadFiles}
        className="hidden"
      />
      {/* Sub-header toolbar */}
      <div className="flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-1.5 sm:px-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToCourse}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver al curso</span>
          </button>

          <div className="hidden h-4 w-px bg-slate-200 sm:block dark:bg-slate-700" aria-hidden="true" />

          <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
            <span className="truncate">Práctica libre</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Storage meter */}
          <div
            className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 md:flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            title="Espacio temporal en la memoria del navegador (se borra al cerrar la pestaña)"
          >
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className={[
                  'h-full rounded-full transition-all',
                  usagePercent > 85
                    ? 'bg-red-500'
                    : usagePercent > 60
                      ? 'bg-amber-500'
                      : 'bg-teal-500',
                ].join(' ')}
                style={{ width: `${Math.max(usagePercent > 0 ? 4 : 0, usagePercent)}%` }}
              />
            </div>
            <span className="font-mono">
              {formatBytes(totalBytes)} / 100 MB
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileFilesOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={mobileFilesOpen}
            aria-label="Abrir archivos del proyecto"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/60 hover:bg-teal-50 hover:text-teal-800 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-500/60 dark:hover:bg-teal-950/60 dark:hover:text-teal-300"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>Archivos ({files.length})</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={files.length === 0 || isZipping}
            title="Descargar todos los archivos del proyecto en un .zip"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/60 hover:bg-teal-50 hover:text-teal-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-500/60 dark:hover:bg-teal-950/60 dark:hover:text-teal-300"
          >
            <Archive className="h-3.5 w-3.5" />
            <span>{isZipping ? 'Comprimiendo...' : 'Descargar .zip'}</span>
          </button>
        </div>
      </div>

      {/* Notices */}
      <div className="thin-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 sm:p-4 lg:overflow-hidden">
        {notice && (
          <div
            role="alert"
            className="flex items-start justify-between gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p className="leading-relaxed">{notice}</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Cerrar aviso"
              className="shrink-0 cursor-pointer rounded p-0.5 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/60"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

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

        {/* 3-pane IDE layout */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Desktop File Explorer (always visible on desktop, hidden on mobile) */}
          <aside className="hidden flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-3 lg:flex xl:col-span-2 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex shrink-0 items-center justify-between gap-1 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Archivos
              </h2>
              <div className="flex items-center gap-1">{fileExplorerActions}</div>
            </div>

            {fileExplorerContent}
          </aside>

          {/* Center Editor / Preview */}
          <section className="flex min-h-[300px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#282c34] shadow-sm lg:col-span-5 lg:min-h-0 xl:col-span-6 dark:border-slate-800">
            {/* Toolbar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 bg-slate-900 px-3 py-2">
              <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-200">
                {activeFile && getFileIcon(activeFile.name, 'h-4 w-4 shrink-0')}
                <span className="truncate font-mono">
                  {activeFile?.name ?? 'Sin archivo'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => activeFile && downloadSingleFile(activeFile)}
                  disabled={!activeFile}
                  title="Descargar archivo actual"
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
                    onClick={handleRunActive}
                    disabled={!canRun}
                    title={
                      targetPythonFile
                        ? `Ejecutar ${targetPythonFile.name} (Ctrl+Enter)`
                        : 'Crea un archivo .py para ejecutar'
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>
                      {activeIsPy || !targetPythonFile
                        ? 'Ejecutar'
                        : `Ejecutar ${targetPythonFile.name}`}
                    </span>
                    <kbd className="ml-0.5 hidden rounded bg-teal-700/80 px-1 py-0.5 text-[10px] font-medium text-teal-100 xl:inline">
                      Ctrl+Enter
                    </kbd>
                  </button>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="min-h-0 flex-1 overflow-hidden">
              {!activeFile ? (
                <div className="flex h-full items-center justify-center bg-slate-900 p-6 text-xs text-slate-400">
                  Selecciona o crea un archivo en el explorador.
                </div>
              ) : activeFile.kind === 'text' ? (
                <CodeMirror
                  key={activeFile.name}
                  value={activeFile.content}
                  height="100%"
                  theme={oneDark}
                  extensions={activeIsPy ? pythonExtensions : plainExtensions}
                  onChange={handleEditorChange}
                  basicSetup={{
                    lineNumbers: true,
                    highlightActiveLineGutter: true,
                    highlightActiveLine: true,
                    foldGutter: true,
                    autocompletion: activeIsPy,
                    bracketMatching: activeIsPy,
                    closeBrackets: activeIsPy,
                    indentOnInput: activeIsPy,
                    tabSize: 4,
                  }}
                  className="h-full"
                />
              ) : activeIsImage ? (
                <ImagePreview file={activeFile} />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-slate-900 p-6 text-center text-slate-300">
                  <FileIcon className="h-10 w-10 text-amber-400" />
                  <div>
                    <p className="font-mono text-sm font-semibold text-white">
                      {activeFile.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Archivo binario · {formatBytes(activeFile.size)}
                    </p>
                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
                      Puedes leerlo desde tu código Python usando{' '}
                      <code className="rounded bg-slate-800 px-1.5 py-0.5 text-teal-300">
                        open("{activeFile.name}", "rb")
                      </code>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadSingleFile(activeFile)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Descargar archivo</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Right Interactive Console */}
          <InteractiveConsole
            status={status}
            output={output}
            elapsedMs={elapsedMs}
            lastRunOk={lastRunOk}
            onSubmitInput={onSubmitInput}
            onClearOutput={onClearOutput}
            className="min-h-[220px] lg:col-span-4 lg:min-h-0"
          />
        </div>
      </div>

      {/* Mobile-only Files Modal Popup */}
      {mobileFilesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Archivos del proyecto"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setMobileFilesOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[2px] lg:hidden dark:bg-black/70"
        >
          <div className="flex max-h-[80dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-2">
                <FolderOpen className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Archivos ({files.length})
                </h2>
              </div>

              <div className="flex items-center gap-1">
                {fileExplorerActions}
                <div className="mx-1 h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setMobileFilesOpen(false)}
                  title="Cerrar archivos"
                  aria-label="Cerrar archivos"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Compact storage bar inside popup */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className={[
                    'h-full rounded-full transition-all',
                    usagePercent > 85
                      ? 'bg-red-500'
                      : usagePercent > 60
                        ? 'bg-amber-500'
                        : 'bg-teal-500',
                  ].join(' ')}
                  style={{ width: `${Math.max(usagePercent > 0 ? 4 : 0, usagePercent)}%` }}
                />
              </div>
              <span className="shrink-0 font-mono">
                {formatBytes(totalBytes)} / 100 MB
              </span>
            </div>

            {notice && (
              <div
                role="alert"
                className="mx-3 mt-2 flex items-start justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <p className="leading-relaxed">{notice}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label="Cerrar aviso"
                  className="shrink-0 cursor-pointer rounded p-0.5 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/60"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="flex min-h-0 flex-1 flex-col">
              {fileExplorerContent}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ImagePreview({ file }: { file: WorkspaceFile }) {
  const [url, setUrl] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(
    null
  );

  useEffect(() => {
    setDimensions(null);
    const blob = new Blob(
      [file.bytes ? new Uint8Array(file.bytes) : new Uint8Array(0)],
      { type: file.mimeType }
    );
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file.bytes, file.mimeType]);

  return (
    <div className="thin-scrollbar flex h-full flex-col items-center justify-center gap-3 overflow-auto bg-slate-900 p-4">
      {url && (
        <img
          src={url}
          alt={file.name}
          onLoad={(e) =>
            setDimensions({
              w: e.currentTarget.naturalWidth,
              h: e.currentTarget.naturalHeight,
            })
          }
          className="max-h-[75%] max-w-full rounded-lg border border-slate-700 bg-white/95 object-contain shadow-md"
        />
      )}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
        <span className="font-mono text-slate-200">{file.name}</span>
        <span>·</span>
        <span>{formatBytes(file.size)}</span>
        {dimensions && (
          <>
            <span>·</span>
            <span>
              {dimensions.w} × {dimensions.h} px
            </span>
          </>
        )}
      </div>
    </div>
  );
}
