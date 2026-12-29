import JSZip from 'jszip';

export const MAX_TOTAL_BYTES = 100 * 1024 * 1024; // 100 MB en total
export const MAX_FILE_BYTES = 50 * 1024 * 1024;   // 50 MB por archivo

export type WorkspaceFileKind = 'text' | 'binary';

export interface WorkspaceFile {
  name: string;
  kind: WorkspaceFileKind;
  content: string;
  bytes?: Uint8Array;
  mimeType: string;
  size: number;
  generated?: boolean;
}

export interface WorkerFilePayload {
  name: string;
  kind: WorkspaceFileKind;
  content?: string;
  bytes?: Uint8Array;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder('utf-8', { fatal: false });

const TEXT_EXTENSIONS = new Set([
  '.py',
  '.pyi',
  '.txt',
  '.csv',
  '.tsv',
  '.json',
  '.md',
  '.xml',
  '.yaml',
  '.yml',
  '.toml',
  '.ini',
  '.cfg',
  '.log',
  '.html',
  '.css',
  '.js',
  '.sql',
  '.dat',
  '.xyz',
]);

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.bmp',
  '.svg',
]);

const MIME_BY_EXTENSION: Record<string, string> = {
  '.py': 'text/x-python;charset=utf-8',
  '.pyi': 'text/x-python;charset=utf-8',
  '.txt': 'text/plain;charset=utf-8',
  '.csv': 'text/csv;charset=utf-8',
  '.tsv': 'text/tab-separated-values;charset=utf-8',
  '.json': 'application/json;charset=utf-8',
  '.md': 'text/markdown;charset=utf-8',
  '.xml': 'application/xml;charset=utf-8',
  '.html': 'text/html;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.js': 'text/javascript;charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

function getExtension(name: string): string {
  const idx = name.lastIndexOf('.');
  return idx >= 0 ? name.slice(idx).toLowerCase() : '';
}

export function getMimeType(name: string): string {
  return MIME_BY_EXTENSION[getExtension(name)] ?? 'application/octet-stream';
}

export function isImageFile(name: string, mimeType?: string): boolean {
  if (mimeType && mimeType.startsWith('image/')) return true;
  return IMAGE_EXTENSIONS.has(getExtension(name));
}

export function isTextFile(name: string, mimeType?: string): boolean {
  const ext = getExtension(name);
  if (ext === '.svg') return false; // Mostrar SVG como vista previa de imagen
  if (IMAGE_EXTENSIONS.has(ext)) return false;
  if (TEXT_EXTENSIONS.has(ext)) return true;
  if (mimeType) {
    if (
      mimeType.startsWith('text/') ||
      mimeType === 'application/json' ||
      mimeType === 'application/xml'
    ) {
      return true;
    }
  }
  return false;
}

export function getTextByteSize(text: string): number {
  return textEncoder.encode(text).byteLength;
}

export function getTotalWorkspaceSize(files: WorkspaceFile[]): number {
  return files.reduce((sum, file) => sum + file.size, 0);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(mb < 10 ? 2 : 1)} MB`;
}

export function sanitizeFileName(raw: string): string {
  return raw
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '_')
    .replace(/^\.+/, '');
}

export function createInitialWorkspaceFiles(): WorkspaceFile[] {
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

export function toWorkerPayloads(files: WorkspaceFile[]): WorkerFilePayload[] {
  return files.map((file) =>
    file.kind === 'text'
      ? {
          name: file.name,
          kind: 'text',
          content: file.content,
        }
      : {
          name: file.name,
          kind: 'binary',
          bytes: file.bytes ? new Uint8Array(file.bytes) : new Uint8Array(0),
        }
  );
}

export function fromWorkerPayloads(
  payloads: WorkerFilePayload[],
  previousNames: Set<string>
): WorkspaceFile[] {
  const result: WorkspaceFile[] = payloads.map((payload) => {
    const isNew = !previousNames.has(payload.name);
    const mimeType = getMimeType(payload.name);

    if (payload.kind === 'text' && typeof payload.content === 'string') {
      return {
        name: payload.name,
        kind: 'text',
        content: payload.content,
        mimeType,
        size: getTextByteSize(payload.content),
        generated: isNew,
      };
    }

    const rawBytes = payload.bytes ? new Uint8Array(payload.bytes) : new Uint8Array(0);
    if (isTextFile(payload.name, mimeType)) {
      const content = textDecoder.decode(rawBytes);
      return {
        name: payload.name,
        kind: 'text',
        content,
        mimeType,
        size: rawBytes.byteLength,
        generated: isNew,
      };
    }

    return {
      name: payload.name,
      kind: 'binary',
      content: '',
      bytes: rawBytes,
      mimeType,
      size: rawBytes.byteLength,
      generated: isNew,
    };
  });

  // Ordenar: primero main.py si existe, luego .py, luego el resto alfabéticamente
  result.sort((a, b) => {
    if (a.name === 'main.py') return -1;
    if (b.name === 'main.py') return 1;
    const aPy = a.name.toLowerCase().endsWith('.py');
    const bPy = b.name.toLowerCase().endsWith('.py');
    if (aPy && !bPy) return -1;
    if (!aPy && bPy) return 1;
    return a.name.localeCompare(b.name, 'es');
  });

  return result;
}

export function downloadSingleFile(file: WorkspaceFile): void {
  const blobPart: BlobPart =
    file.kind === 'text'
      ? file.content
      : file.bytes
        ? new Uint8Array(file.bytes)
        : new Uint8Array(0);
  const blob = new Blob([blobPart], { type: file.mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function downloadWorkspaceZip(
  files: WorkspaceFile[],
  zipName = 'proyecto-python.zip'
): Promise<void> {
  const zip = new JSZip();

  for (const file of files) {
    if (file.kind === 'text') {
      zip.file(file.name, file.content);
    } else if (file.bytes) {
      zip.file(file.name, file.bytes);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = zipName.toLowerCase().endsWith('.zip') ? zipName : `${zipName}.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
