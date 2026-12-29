import type { WorkerFilePayload } from '../utils/workspaceFiles';
import type { TestCaseResult } from '../types/practice';

const MAX_TOTAL_BYTES = 100 * 1024 * 1024;
const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const WORKSPACE_DIR = '/workspace';

interface PyodideFS {
  mkdirTree: (path: string) => void;
  chdir: (path: string) => void;
  readdir: (path: string) => string[];
  stat: (path: string) => { mode: number };
  isFile: (mode: number) => boolean;
  isDir: (mode: number) => boolean;
  writeFile: (
    path: string,
    data: string | Uint8Array,
    opts?: { encoding?: string }
  ) => void;
  readFile: (path: string) => Uint8Array;
  unlink: (path: string) => void;
  rmdir: (path: string) => void;
}

interface PyodideInstance {
  version: string;
  FS: PyodideFS;
  globals: {
    set: (key: string, value: unknown) => void;
    delete: (key: string) => void;
  };
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackagesFromImports: (
    code: string,
    options?: {
      messageCallback?: (msg: string) => void;
      errorCallback?: (msg: string) => void;
    }
  ) => Promise<void>;
}

interface PyodideModule {
  loadPyodide: (config: { indexURL: string }) => Promise<PyodideInstance>;
}

interface RunTestCasePayload {
  argsJson: string;
  expectedJson: string;
  floatTolerance?: number;
}

type WorkerRequest =
  | { type: 'init' }
  | {
      type: 'run';
      id: number;
      code: string;
      fileName?: string;
      files?: WorkerFilePayload[];
      syncWorkspace?: boolean;
    }
  | {
      type: 'run_tests';
      id: number;
      code: string;
      functionName: string;
      tests: RunTestCasePayload[];
    }
  | { type: 'input_response'; id: number; value: string };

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

const post = (message: WorkerResponse) => {
  self.postMessage(message);
};

let pyodidePromise: Promise<PyodideInstance> | null = null;
let pendingInput: { runId: number; resolve: (value: string) => void } | null = null;

async function getPyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    post({ type: 'status', status: 'loading' });
    pyodidePromise = (async () => {
      const mod = (await import(
        /* @vite-ignore */ `${PYODIDE_INDEX_URL}pyodide.mjs`
      )) as PyodideModule;

      const pyodide = await mod.loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });

      const pyVersion = (await pyodide.runPythonAsync(
        "import sys; f'{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}'"
      )) as string;

      post({ type: 'status', status: 'ready', version: pyVersion });
      return pyodide;
    })().catch((err: unknown) => {
      pyodidePromise = null;
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo cargar Pyodide desde la CDN.';
      post({ type: 'status', status: 'error', message });
      throw err;
    });
  }

  return pyodidePromise;
}

function clearDirectory(pyodide: PyodideInstance, dirPath: string): void {
  const { FS } = pyodide;
  let entries: string[] = [];
  try {
    entries = FS.readdir(dirPath);
  } catch {
    return;
  }

  for (const entry of entries) {
    if (entry === '.' || entry === '..') continue;
    const fullPath = `${dirPath}/${entry}`;
    try {
      const stat = FS.stat(fullPath);
      if (FS.isDir(stat.mode)) {
        clearDirectory(pyodide, fullPath);
        FS.rmdir(fullPath);
      } else {
        FS.unlink(fullPath);
      }
    } catch {
      // Ignorar entradas inaccesibles
    }
  }
}

function writeWorkspaceFiles(
  pyodide: PyodideInstance,
  files: WorkerFilePayload[] | undefined
): void {
  const { FS } = pyodide;
  FS.mkdirTree(WORKSPACE_DIR);
  clearDirectory(pyodide, WORKSPACE_DIR);

  if (files) {
    for (const file of files) {
      const safeName = file.name.replace(/[\\/]+/g, '_');
      if (!safeName) continue;
      const targetPath = `${WORKSPACE_DIR}/${safeName}`;
      if (file.kind === 'text') {
        FS.writeFile(targetPath, file.content ?? '', { encoding: 'utf8' });
      } else {
        FS.writeFile(targetPath, file.bytes ?? new Uint8Array(0));
      }
    }
  }

  FS.chdir(WORKSPACE_DIR);
}

function readWorkspaceFiles(
  pyodide: PyodideInstance,
  runId: number
): WorkerFilePayload[] {
  const { FS } = pyodide;
  const collected: WorkerFilePayload[] = [];
  let entries: string[] = [];

  try {
    entries = FS.readdir(WORKSPACE_DIR);
  } catch {
    return collected;
  }

  let totalBytes = 0;
  let exceededLimit = false;

  for (const entry of entries) {
    if (entry === '.' || entry === '..' || entry === '__pycache__') continue;
    const fullPath = `${WORKSPACE_DIR}/${entry}`;
    try {
      const stat = FS.stat(fullPath);
      if (!FS.isFile(stat.mode)) continue;
      const bytes = FS.readFile(fullPath);
      if (totalBytes + bytes.byteLength > MAX_TOTAL_BYTES) {
        exceededLimit = true;
        continue;
      }
      totalBytes += bytes.byteLength;
      collected.push({
        name: entry,
        kind: 'binary',
        bytes: new Uint8Array(bytes),
      });
    } catch {
      // Ignorar archivos que no puedan leerse
    }
  }

  if (exceededLimit) {
    post({
      type: 'stderr',
      id: runId,
      text: '\nAviso: uno o más archivos generados superaron el límite de 100 MB del espacio de trabajo y no se agregaron al explorador.\n',
    });
  }

  return collected;
}

const PYTHON_RUNNER_SCRIPT = `
import ast
import importlib
import inspect
import os
import sys
import traceback

os.environ.setdefault("MPLBACKEND", "Agg")

_WORKSPACE_DIR = "/workspace"
if os.path.isdir(_WORKSPACE_DIR):
    os.chdir(_WORKSPACE_DIR)
    if _WORKSPACE_DIR not in sys.path:
        sys.path.insert(0, _WORKSPACE_DIR)
    elif sys.path[0] != _WORKSPACE_DIR:
        sys.path.remove(_WORKSPACE_DIR)
        sys.path.insert(0, _WORKSPACE_DIR)

# Limpiar módulos locales cacheados para que los cambios en archivos .py propios se reflejen siempre
for _mod_name, _mod in list(sys.modules.items()):
    _mod_file = getattr(_mod, "__file__", None)
    if isinstance(_mod_file, str) and _mod_file.startswith(_WORKSPACE_DIR):
        del sys.modules[_mod_name]
importlib.invalidate_caches()


class _StreamWriter:
    encoding = "utf-8"
    closed = False

    def __init__(self, emit_fn):
        self._emit = emit_fn
        self._buf = ""

    def writable(self):
        return True

    def isatty(self):
        return True

    def write(self, s):
        if not s:
            return 0
        text = str(s)
        self._buf += text
        nl = self._buf.rfind("\\n")
        if nl != -1:
            self._emit(self._buf[: nl + 1])
            self._buf = self._buf[nl + 1 :]
        return len(text)

    def writelines(self, lines):
        for line in lines:
            self.write(line)

    def flush(self):
        if self._buf:
            self._emit(self._buf)
            self._buf = ""


_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
sys.stdout = _StreamWriter(__js_emit_stdout__)
sys.stderr = _StreamWriter(__js_emit_stderr__)


async def __async_input__(prompt=""):
    if prompt != "":
        sys.stdout.write(str(prompt))
    sys.stdout.flush()
    return await __js_request_input__()


def _is_input_call(node):
    if not isinstance(node, ast.Call):
        return False
    func = node.func
    if isinstance(func, ast.Name) and func.id == "input":
        return True
    if (
        isinstance(func, ast.Attribute)
        and func.attr == "input"
        and isinstance(func.value, ast.Name)
        and func.value.id == "builtins"
    ):
        return True
    return False


def _is_dunder(name):
    return len(name) >= 4 and name.startswith("__") and name.endswith("__")


def _iter_scope_nodes(body):
    stack = list(body)
    while stack:
        node = stack.pop()
        yield node
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            continue
        stack.extend(ast.iter_child_nodes(node))


def _collect_async_targets(tree):
    all_defs = []

    def _visit(nodes, in_class):
        for node in nodes:
            if isinstance(node, ast.FunctionDef):
                all_defs.append((node, in_class))
                _visit(node.body, False)
            elif isinstance(node, ast.AsyncFunctionDef):
                _visit(node.body, False)
            elif isinstance(node, ast.ClassDef):
                _visit(node.body, True)
            else:
                for child in ast.iter_child_nodes(node):
                    if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                        _visit([child], in_class)
                    elif hasattr(child, "body") and isinstance(child.body, list):
                        _visit(child.body, in_class)
                    if hasattr(child, "orelse") and isinstance(child.orelse, list):
                        _visit(child.orelse, in_class)
                    if hasattr(child, "finalbody") and isinstance(child.finalbody, list):
                        _visit(child.finalbody, in_class)
                    if hasattr(child, "handlers") and isinstance(child.handlers, list):
                        for h in child.handlers:
                            _visit(h.body, in_class)

    _visit(tree.body, False)

    async_func_ids = set()
    async_func_names = set()
    async_method_names = set()

    def _needs_async(node):
        for sub in _iter_scope_nodes(node.body):
            if _is_input_call(sub):
                return True
            if isinstance(sub, ast.Call):
                if isinstance(sub.func, ast.Name) and sub.func.id in async_func_names:
                    return True
                if isinstance(sub.func, ast.Attribute) and sub.func.attr in async_method_names:
                    return True
        return False

    changed = True
    while changed:
        changed = False
        for func_node, in_class in all_defs:
            if id(func_node) in async_func_ids:
                continue
            if in_class and _is_dunder(func_node.name):
                continue
            if _needs_async(func_node):
                async_func_ids.add(id(func_node))
                if in_class:
                    async_method_names.add(func_node.name)
                else:
                    async_func_names.add(func_node.name)
                changed = True

    return async_func_ids, async_func_names, async_method_names


class _AsyncInputTransformer(ast.NodeTransformer):
    def __init__(self, async_func_ids, async_func_names, async_method_names):
        self.async_func_ids = async_func_ids
        self.async_func_names = async_func_names
        self.async_method_names = async_method_names

    def visit_FunctionDef(self, node):
        should_be_async = id(node) in self.async_func_ids
        self.generic_visit(node)
        if not should_be_async:
            return node
        kwargs = {
            "name": node.name,
            "args": node.args,
            "body": node.body,
            "decorator_list": node.decorator_list,
            "returns": node.returns,
            "type_comment": node.type_comment,
        }
        if hasattr(node, "type_params"):
            kwargs["type_params"] = node.type_params
        return ast.copy_location(ast.AsyncFunctionDef(**kwargs), node)

    def visit_Await(self, node):
        new_value = self.visit(node.value)
        if isinstance(new_value, ast.Await):
            return ast.copy_location(new_value, node)
        node.value = new_value
        return node

    def visit_Call(self, node):
        self.generic_visit(node)
        if _is_input_call(node):
            new_call = ast.copy_location(
                ast.Call(
                    func=ast.copy_location(
                        ast.Name(id="__async_input__", ctx=ast.Load()),
                        node.func,
                    ),
                    args=node.args,
                    keywords=node.keywords,
                ),
                node,
            )
            return ast.copy_location(ast.Await(value=new_call), node)

        is_async_fn = isinstance(node.func, ast.Name) and node.func.id in self.async_func_names
        is_async_method = (
            isinstance(node.func, ast.Attribute) and node.func.attr in self.async_method_names
        )
        if is_async_fn or is_async_method:
            return ast.copy_location(ast.Await(value=node), node)
        return node


async def _run_user_code():
    ok = True
    entry_name = __entry_filename__
    try:
        tree = ast.parse(__user_code__, filename=entry_name, mode="exec")
        async_func_ids, async_func_names, async_method_names = _collect_async_targets(tree)
        transformer = _AsyncInputTransformer(async_func_ids, async_func_names, async_method_names)
        tree = transformer.visit(tree)
        ast.fix_missing_locations(tree)

        compiled = compile(
            tree,
            entry_name,
            "exec",
            flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT,
        )
        namespace = {
            "__name__": "__main__",
            "__file__": os.path.join(_WORKSPACE_DIR, entry_name) if os.path.isdir(_WORKSPACE_DIR) else entry_name,
            "__async_input__": __async_input__,
        }
        result = eval(compiled, namespace)
        if inspect.iscoroutine(result):
            await result

        # Si el usuario generó gráficas con matplotlib y no las cerró, guardarlas automáticamente
        if __sync_workspace__ and "matplotlib.pyplot" in sys.modules:
            _plt = sys.modules["matplotlib.pyplot"]
            _figs = list(_plt.get_fignums())
            if _figs:
                for _idx, _num in enumerate(_figs, start=1):
                    _fname = f"grafica_{_idx}.png"
                    _fig = _plt.figure(_num)
                    _fig.savefig(os.path.join(_WORKSPACE_DIR, _fname), bbox_inches="tight", dpi=130)
                    sys.stdout.write(f"[Gráfica guardada como {_fname}]\\n")
                _plt.close("all")
    except SystemExit as exit_exc:
        if exit_exc.code not in (None, 0):
            ok = False
            sys.stderr.write(f"SystemExit: {exit_exc.code}\\n")
    except BaseException as exc:
        ok = False
        tb = exc.__traceback__
        while tb is not None and not (
            tb.tb_frame.f_code.co_filename == entry_name
            or tb.tb_frame.f_code.co_filename.startswith(_WORKSPACE_DIR)
        ):
            tb = tb.tb_next
        if tb is not None:
            formatted = traceback.format_exception(type(exc), exc, tb)
        else:
            formatted = traceback.format_exception_only(type(exc), exc)
        sys.stderr.write("".join(formatted))
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
        sys.stdout = _orig_stdout
        sys.stderr = _orig_stderr
        globals().pop("__user_code__", None)
        globals().pop("__entry_filename__", None)
        globals().pop("__sync_workspace__", None)
        globals().pop("__js_emit_stdout__", None)
        globals().pop("__js_emit_stderr__", None)
        globals().pop("__js_request_input__", None)
    return ok


await _run_user_code()
`;

const PYTHON_TEST_RUNNER_SCRIPT = `
import copy
import io
import json
import math
import sys
import traceback


def _format_user_tb(exc, filename="<solucion.py>"):
    tb = exc.__traceback__
    while tb is not None and tb.tb_frame.f_code.co_filename != filename:
        tb = tb.tb_next
    if tb is not None:
        return "".join(traceback.format_exception(type(exc), exc, tb))
    return "".join(traceback.format_exception_only(type(exc), exc))


def _values_equal(actual, expected, tol=None):
    # En Python True == 1 y False == 0; distinguir bool explícitamente
    if isinstance(actual, bool) != isinstance(expected, bool):
        return False
    if isinstance(expected, (int, float)) and isinstance(actual, (int, float)):
        if isinstance(expected, bool):
            return actual is expected
        if tol is not None:
            return math.isclose(float(actual), float(expected), rel_tol=tol, abs_tol=tol)
        return actual == expected
    if isinstance(expected, list):
        if not isinstance(actual, (list, tuple)) or len(actual) != len(expected):
            return False
        return all(_values_equal(a, e, tol) for a, e in zip(actual, expected))
    if isinstance(expected, dict):
        if not isinstance(actual, dict) or set(actual.keys()) != set(expected.keys()):
            return False
        return all(_values_equal(actual[k], expected[k], tol) for k in expected)
    return actual == expected


def _run_all_tests():
    filename = "<solucion.py>"
    namespace = {"__name__": "__main__"}
    orig_stdout = sys.stdout
    load_buf = io.StringIO()
    try:
        compiled = compile(__test_code__, filename, "exec")
        sys.stdout = load_buf
        exec(compiled, namespace)
    except BaseException as exc:
        sys.stdout = orig_stdout
        return json.dumps({
            "compileError": _format_user_tb(exc, filename),
            "results": [],
        })
    finally:
        sys.stdout = orig_stdout

    fn = namespace.get(__test_fn_name__)
    if fn is None:
        return json.dumps({
            "compileError": f"No se encontró la función '{__test_fn_name__}'. Asegúrate de definir 'def {__test_fn_name__}(...):'.",
            "results": [],
        })
    if not callable(fn):
        return json.dumps({
            "compileError": f"'{__test_fn_name__}' existe, pero no es una función.",
            "results": [],
        })

    tests = json.loads(__tests_json__)
    results = []
    for case in tests:
        args = json.loads(case["argsJson"])
        expected = json.loads(case["expectedJson"])
        tol = case.get("floatTolerance")
        case_buf = io.StringIO()
        try:
            sys.stdout = case_buf
            actual = fn(*copy.deepcopy(args))
            sys.stdout = orig_stdout
            passed = _values_equal(actual, expected, tol)
            out_text = case_buf.getvalue()
            results.append({
                "passed": bool(passed),
                "actualRepr": repr(actual),
                "expectedRepr": repr(expected),
                "stdout": out_text if out_text else None,
            })
        except BaseException as exc:
            sys.stdout = orig_stdout
            out_text = case_buf.getvalue()
            results.append({
                "passed": False,
                "actualRepr": "",
                "expectedRepr": repr(expected),
                "error": _format_user_tb(exc, filename),
                "stdout": out_text if out_text else None,
            })
        finally:
            sys.stdout = orig_stdout

    globals().pop("__test_code__", None)
    globals().pop("__test_fn_name__", None)
    globals().pop("__tests_json__", None)
    return json.dumps({"results": results})


_run_all_tests()
`;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const data = event.data;

  if (data.type === 'init') {
    try {
      await getPyodide();
    } catch {
      // El estado de error ya fue reportado a la interfaz.
    }
    return;
  }

  if (data.type === 'input_response') {
    if (pendingInput && pendingInput.runId === data.id) {
      const { resolve } = pendingInput;
      pendingInput = null;
      resolve(data.value);
    }
    return;
  }

  if (data.type === 'run') {
    const {
      id,
      code,
      fileName = '<script.py>',
      files,
      syncWorkspace = false,
    } = data;

    let activeMs = 0;
    let segmentStart = performance.now();

    try {
      const pyodide = await getPyodide();

      // Sincronizar archivos del espacio de trabajo antes de ejecutar
      writeWorkspaceFiles(pyodide, files);

      // Cargar automáticamente paquetes científicos de Pyodide si el script los importa
      let loadedAnyPackage = false;
      try {
        await pyodide.loadPackagesFromImports(code, {
          messageCallback: (msg: string) => {
            if (msg.startsWith('Loading ')) {
              loadedAnyPackage = true;
              post({ type: 'status', status: 'loading_packages' });
            }
          },
        });
      } catch {
        // Si hay SyntaxError u otro fallo en detección de imports, lo reportará el runner de Python
      }

      if (loadedAnyPackage) {
        post({ type: 'status', status: 'running' });
      }

      // Iniciar conteo real de ejecución tras cargar Pyodide y paquetes
      segmentStart = performance.now();

      const emitStdout = (text: string) => {
        post({ type: 'stdout', id, text });
      };

      const emitStderr = (text: string) => {
        post({ type: 'stderr', id, text });
      };

      const requestInput = (): Promise<string> => {
        activeMs += performance.now() - segmentStart;
        return new Promise<string>((resolve) => {
          pendingInput = {
            runId: id,
            resolve: (value: string) => {
              segmentStart = performance.now();
              resolve(value);
            },
          };
          post({ type: 'input_request', id });
        });
      };

      pyodide.globals.set('__user_code__', code);
      pyodide.globals.set('__entry_filename__', fileName);
      pyodide.globals.set('__sync_workspace__', syncWorkspace);
      pyodide.globals.set('__js_emit_stdout__', emitStdout);
      pyodide.globals.set('__js_emit_stderr__', emitStderr);
      pyodide.globals.set('__js_request_input__', requestInput);

      const ok = Boolean(await pyodide.runPythonAsync(PYTHON_RUNNER_SCRIPT));
      activeMs += performance.now() - segmentStart;
      pendingInput = null;

      const updatedFiles = syncWorkspace
        ? readWorkspaceFiles(pyodide, id)
        : undefined;

      post({
        type: 'done',
        id,
        elapsedMs: Math.round(activeMs),
        ok,
        files: updatedFiles,
      });
    } catch (err: unknown) {
      activeMs += performance.now() - segmentStart;
      pendingInput = null;
      const message =
        err instanceof Error ? err.message : 'Error inesperado al ejecutar Python.';
      post({ type: 'stderr', id, text: message });
      post({ type: 'done', id, elapsedMs: Math.round(activeMs), ok: false });
    }
    return;
  }

  if (data.type === 'run_tests') {
    const { id, code, functionName, tests } = data;
    let startTime = performance.now();

    try {
      const pyodide = await getPyodide();

      let loadedAnyPackage = false;
      try {
        await pyodide.loadPackagesFromImports(code, {
          messageCallback: (msg: string) => {
            if (msg.startsWith('Loading ')) {
              loadedAnyPackage = true;
              post({ type: 'status', status: 'loading_packages' });
            }
          },
        });
      } catch {
        // Si hay SyntaxError, lo reportará el runner de pruebas
      }

      if (loadedAnyPackage) {
        post({ type: 'status', status: 'running' });
      }

      startTime = performance.now();

      pyodide.globals.set('__test_code__', code);
      pyodide.globals.set('__test_fn_name__', functionName);
      pyodide.globals.set('__tests_json__', JSON.stringify(tests));

      const rawJson = (await pyodide.runPythonAsync(
        PYTHON_TEST_RUNNER_SCRIPT
      )) as string;
      const elapsedMs = Math.round(performance.now() - startTime);
      const parsed = JSON.parse(rawJson) as {
        compileError?: string;
        results: TestCaseResult[];
      };

      post({
        type: 'test_results',
        id,
        elapsedMs,
        compileError: parsed.compileError,
        results: parsed.results,
      });
    } catch (err: unknown) {
      const elapsedMs = Math.round(performance.now() - startTime);
      const message =
        err instanceof Error ? err.message : 'Error inesperado al ejecutar las pruebas.';
      post({
        type: 'test_results',
        id,
        elapsedMs,
        compileError: message,
        results: [],
      });
    }
  }
};
