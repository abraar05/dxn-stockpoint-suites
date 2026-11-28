var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedAsync(name) {
  const fn = /* @__PURE__ */ notImplemented(name);
  fn.__promisify__ = () => /* @__PURE__ */ notImplemented(name + ".__promisify__");
  fn.native = fn;
  return fn;
}
__name(notImplementedAsync, "notImplementedAsync");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/promises.mjs
var access = /* @__PURE__ */ notImplemented("fs.access");
var copyFile = /* @__PURE__ */ notImplemented("fs.copyFile");
var cp = /* @__PURE__ */ notImplemented("fs.cp");
var open = /* @__PURE__ */ notImplemented("fs.open");
var opendir = /* @__PURE__ */ notImplemented("fs.opendir");
var rename = /* @__PURE__ */ notImplemented("fs.rename");
var truncate = /* @__PURE__ */ notImplemented("fs.truncate");
var rm = /* @__PURE__ */ notImplemented("fs.rm");
var rmdir = /* @__PURE__ */ notImplemented("fs.rmdir");
var mkdir = /* @__PURE__ */ notImplemented("fs.mkdir");
var readdir = /* @__PURE__ */ notImplemented("fs.readdir");
var readlink = /* @__PURE__ */ notImplemented("fs.readlink");
var symlink = /* @__PURE__ */ notImplemented("fs.symlink");
var lstat = /* @__PURE__ */ notImplemented("fs.lstat");
var stat = /* @__PURE__ */ notImplemented("fs.stat");
var link = /* @__PURE__ */ notImplemented("fs.link");
var unlink = /* @__PURE__ */ notImplemented("fs.unlink");
var chmod = /* @__PURE__ */ notImplemented("fs.chmod");
var lchmod = /* @__PURE__ */ notImplemented("fs.lchmod");
var lchown = /* @__PURE__ */ notImplemented("fs.lchown");
var chown = /* @__PURE__ */ notImplemented("fs.chown");
var utimes = /* @__PURE__ */ notImplemented("fs.utimes");
var lutimes = /* @__PURE__ */ notImplemented("fs.lutimes");
var realpath = /* @__PURE__ */ notImplemented("fs.realpath");
var mkdtemp = /* @__PURE__ */ notImplemented("fs.mkdtemp");
var writeFile = /* @__PURE__ */ notImplemented("fs.writeFile");
var appendFile = /* @__PURE__ */ notImplemented("fs.appendFile");
var readFile = /* @__PURE__ */ notImplemented("fs.readFile");
var watch = /* @__PURE__ */ notImplemented("fs.watch");
var statfs = /* @__PURE__ */ notImplemented("fs.statfs");
var glob = /* @__PURE__ */ notImplemented("fs.glob");

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/constants.mjs
var constants_exports = {};
__export(constants_exports, {
  COPYFILE_EXCL: () => COPYFILE_EXCL,
  COPYFILE_FICLONE: () => COPYFILE_FICLONE,
  COPYFILE_FICLONE_FORCE: () => COPYFILE_FICLONE_FORCE,
  EXTENSIONLESS_FORMAT_JAVASCRIPT: () => EXTENSIONLESS_FORMAT_JAVASCRIPT,
  EXTENSIONLESS_FORMAT_WASM: () => EXTENSIONLESS_FORMAT_WASM,
  F_OK: () => F_OK,
  O_APPEND: () => O_APPEND,
  O_CREAT: () => O_CREAT,
  O_DIRECT: () => O_DIRECT,
  O_DIRECTORY: () => O_DIRECTORY,
  O_DSYNC: () => O_DSYNC,
  O_EXCL: () => O_EXCL,
  O_NOATIME: () => O_NOATIME,
  O_NOCTTY: () => O_NOCTTY,
  O_NOFOLLOW: () => O_NOFOLLOW,
  O_NONBLOCK: () => O_NONBLOCK,
  O_RDONLY: () => O_RDONLY,
  O_RDWR: () => O_RDWR,
  O_SYNC: () => O_SYNC,
  O_TRUNC: () => O_TRUNC,
  O_WRONLY: () => O_WRONLY,
  R_OK: () => R_OK,
  S_IFBLK: () => S_IFBLK,
  S_IFCHR: () => S_IFCHR,
  S_IFDIR: () => S_IFDIR,
  S_IFIFO: () => S_IFIFO,
  S_IFLNK: () => S_IFLNK,
  S_IFMT: () => S_IFMT,
  S_IFREG: () => S_IFREG,
  S_IFSOCK: () => S_IFSOCK,
  S_IRGRP: () => S_IRGRP,
  S_IROTH: () => S_IROTH,
  S_IRUSR: () => S_IRUSR,
  S_IRWXG: () => S_IRWXG,
  S_IRWXO: () => S_IRWXO,
  S_IRWXU: () => S_IRWXU,
  S_IWGRP: () => S_IWGRP,
  S_IWOTH: () => S_IWOTH,
  S_IWUSR: () => S_IWUSR,
  S_IXGRP: () => S_IXGRP,
  S_IXOTH: () => S_IXOTH,
  S_IXUSR: () => S_IXUSR,
  UV_DIRENT_BLOCK: () => UV_DIRENT_BLOCK,
  UV_DIRENT_CHAR: () => UV_DIRENT_CHAR,
  UV_DIRENT_DIR: () => UV_DIRENT_DIR,
  UV_DIRENT_FIFO: () => UV_DIRENT_FIFO,
  UV_DIRENT_FILE: () => UV_DIRENT_FILE,
  UV_DIRENT_LINK: () => UV_DIRENT_LINK,
  UV_DIRENT_SOCKET: () => UV_DIRENT_SOCKET,
  UV_DIRENT_UNKNOWN: () => UV_DIRENT_UNKNOWN,
  UV_FS_COPYFILE_EXCL: () => UV_FS_COPYFILE_EXCL,
  UV_FS_COPYFILE_FICLONE: () => UV_FS_COPYFILE_FICLONE,
  UV_FS_COPYFILE_FICLONE_FORCE: () => UV_FS_COPYFILE_FICLONE_FORCE,
  UV_FS_O_FILEMAP: () => UV_FS_O_FILEMAP,
  UV_FS_SYMLINK_DIR: () => UV_FS_SYMLINK_DIR,
  UV_FS_SYMLINK_JUNCTION: () => UV_FS_SYMLINK_JUNCTION,
  W_OK: () => W_OK,
  X_OK: () => X_OK
});
var UV_FS_SYMLINK_DIR = 1;
var UV_FS_SYMLINK_JUNCTION = 2;
var O_RDONLY = 0;
var O_WRONLY = 1;
var O_RDWR = 2;
var UV_DIRENT_UNKNOWN = 0;
var UV_DIRENT_FILE = 1;
var UV_DIRENT_DIR = 2;
var UV_DIRENT_LINK = 3;
var UV_DIRENT_FIFO = 4;
var UV_DIRENT_SOCKET = 5;
var UV_DIRENT_CHAR = 6;
var UV_DIRENT_BLOCK = 7;
var EXTENSIONLESS_FORMAT_JAVASCRIPT = 0;
var EXTENSIONLESS_FORMAT_WASM = 1;
var S_IFMT = 61440;
var S_IFREG = 32768;
var S_IFDIR = 16384;
var S_IFCHR = 8192;
var S_IFBLK = 24576;
var S_IFIFO = 4096;
var S_IFLNK = 40960;
var S_IFSOCK = 49152;
var O_CREAT = 64;
var O_EXCL = 128;
var UV_FS_O_FILEMAP = 0;
var O_NOCTTY = 256;
var O_TRUNC = 512;
var O_APPEND = 1024;
var O_DIRECTORY = 65536;
var O_NOATIME = 262144;
var O_NOFOLLOW = 131072;
var O_SYNC = 1052672;
var O_DSYNC = 4096;
var O_DIRECT = 16384;
var O_NONBLOCK = 2048;
var S_IRWXU = 448;
var S_IRUSR = 256;
var S_IWUSR = 128;
var S_IXUSR = 64;
var S_IRWXG = 56;
var S_IRGRP = 32;
var S_IWGRP = 16;
var S_IXGRP = 8;
var S_IRWXO = 7;
var S_IROTH = 4;
var S_IWOTH = 2;
var S_IXOTH = 1;
var F_OK = 0;
var R_OK = 4;
var W_OK = 2;
var X_OK = 1;
var UV_FS_COPYFILE_EXCL = 1;
var COPYFILE_EXCL = 1;
var UV_FS_COPYFILE_FICLONE = 2;
var COPYFILE_FICLONE = 2;
var UV_FS_COPYFILE_FICLONE_FORCE = 4;
var COPYFILE_FICLONE_FORCE = 4;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs/promises.mjs
var promises_default = {
  constants: constants_exports,
  access,
  appendFile,
  chmod,
  chown,
  copyFile,
  cp,
  glob,
  lchmod,
  lchown,
  link,
  lstat,
  lutimes,
  mkdir,
  mkdtemp,
  open,
  opendir,
  readFile,
  readdir,
  readlink,
  realpath,
  rename,
  rm,
  rmdir,
  stat,
  statfs,
  symlink,
  truncate,
  unlink,
  utimes,
  watch,
  writeFile
};

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/classes.mjs
var Dir = /* @__PURE__ */ notImplementedClass("fs.Dir");
var Dirent = /* @__PURE__ */ notImplementedClass("fs.Dirent");
var Stats = /* @__PURE__ */ notImplementedClass("fs.Stats");
var ReadStream2 = /* @__PURE__ */ notImplementedClass("fs.ReadStream");
var WriteStream2 = /* @__PURE__ */ notImplementedClass("fs.WriteStream");
var FileReadStream = ReadStream2;
var FileWriteStream = WriteStream2;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/fs.mjs
function callbackify(fn) {
  const fnc = /* @__PURE__ */ __name(function(...args) {
    const cb = args.pop();
    fn().catch((error3) => cb(error3)).then((val) => cb(void 0, val));
  }, "fnc");
  fnc.__promisify__ = fn;
  fnc.native = fnc;
  return fnc;
}
__name(callbackify, "callbackify");
var access2 = callbackify(access);
var appendFile2 = callbackify(appendFile);
var chown2 = callbackify(chown);
var chmod2 = callbackify(chmod);
var copyFile2 = callbackify(copyFile);
var cp2 = callbackify(cp);
var lchown2 = callbackify(lchown);
var lchmod2 = callbackify(lchmod);
var link2 = callbackify(link);
var lstat2 = callbackify(lstat);
var lutimes2 = callbackify(lutimes);
var mkdir2 = callbackify(mkdir);
var mkdtemp2 = callbackify(mkdtemp);
var realpath2 = callbackify(realpath);
var open2 = callbackify(open);
var opendir2 = callbackify(opendir);
var readdir2 = callbackify(readdir);
var readFile2 = callbackify(readFile);
var readlink2 = callbackify(readlink);
var rename2 = callbackify(rename);
var rm2 = callbackify(rm);
var rmdir2 = callbackify(rmdir);
var stat2 = callbackify(stat);
var symlink2 = callbackify(symlink);
var truncate2 = callbackify(truncate);
var unlink2 = callbackify(unlink);
var utimes2 = callbackify(utimes);
var writeFile2 = callbackify(writeFile);
var statfs2 = callbackify(statfs);
var close = /* @__PURE__ */ notImplementedAsync("fs.close");
var createReadStream = /* @__PURE__ */ notImplementedAsync("fs.createReadStream");
var createWriteStream = /* @__PURE__ */ notImplementedAsync("fs.createWriteStream");
var exists = /* @__PURE__ */ notImplementedAsync("fs.exists");
var fchown = /* @__PURE__ */ notImplementedAsync("fs.fchown");
var fchmod = /* @__PURE__ */ notImplementedAsync("fs.fchmod");
var fdatasync = /* @__PURE__ */ notImplementedAsync("fs.fdatasync");
var fstat = /* @__PURE__ */ notImplementedAsync("fs.fstat");
var fsync = /* @__PURE__ */ notImplementedAsync("fs.fsync");
var ftruncate = /* @__PURE__ */ notImplementedAsync("fs.ftruncate");
var futimes = /* @__PURE__ */ notImplementedAsync("fs.futimes");
var lstatSync = /* @__PURE__ */ notImplementedAsync("fs.lstatSync");
var read = /* @__PURE__ */ notImplementedAsync("fs.read");
var readv = /* @__PURE__ */ notImplementedAsync("fs.readv");
var realpathSync = /* @__PURE__ */ notImplementedAsync("fs.realpathSync");
var statSync = /* @__PURE__ */ notImplementedAsync("fs.statSync");
var unwatchFile = /* @__PURE__ */ notImplementedAsync("fs.unwatchFile");
var watch2 = /* @__PURE__ */ notImplementedAsync("fs.watch");
var watchFile = /* @__PURE__ */ notImplementedAsync("fs.watchFile");
var write = /* @__PURE__ */ notImplementedAsync("fs.write");
var writev = /* @__PURE__ */ notImplementedAsync("fs.writev");
var _toUnixTimestamp = /* @__PURE__ */ notImplementedAsync("fs._toUnixTimestamp");
var openAsBlob = /* @__PURE__ */ notImplementedAsync("fs.openAsBlob");
var glob2 = /* @__PURE__ */ notImplementedAsync("fs.glob");
var appendFileSync = /* @__PURE__ */ notImplemented("fs.appendFileSync");
var accessSync = /* @__PURE__ */ notImplemented("fs.accessSync");
var chownSync = /* @__PURE__ */ notImplemented("fs.chownSync");
var chmodSync = /* @__PURE__ */ notImplemented("fs.chmodSync");
var closeSync = /* @__PURE__ */ notImplemented("fs.closeSync");
var copyFileSync = /* @__PURE__ */ notImplemented("fs.copyFileSync");
var cpSync = /* @__PURE__ */ notImplemented("fs.cpSync");
var existsSync = /* @__PURE__ */ __name(() => false, "existsSync");
var fchownSync = /* @__PURE__ */ notImplemented("fs.fchownSync");
var fchmodSync = /* @__PURE__ */ notImplemented("fs.fchmodSync");
var fdatasyncSync = /* @__PURE__ */ notImplemented("fs.fdatasyncSync");
var fstatSync = /* @__PURE__ */ notImplemented("fs.fstatSync");
var fsyncSync = /* @__PURE__ */ notImplemented("fs.fsyncSync");
var ftruncateSync = /* @__PURE__ */ notImplemented("fs.ftruncateSync");
var futimesSync = /* @__PURE__ */ notImplemented("fs.futimesSync");
var lchownSync = /* @__PURE__ */ notImplemented("fs.lchownSync");
var lchmodSync = /* @__PURE__ */ notImplemented("fs.lchmodSync");
var linkSync = /* @__PURE__ */ notImplemented("fs.linkSync");
var lutimesSync = /* @__PURE__ */ notImplemented("fs.lutimesSync");
var mkdirSync = /* @__PURE__ */ notImplemented("fs.mkdirSync");
var mkdtempSync = /* @__PURE__ */ notImplemented("fs.mkdtempSync");
var openSync = /* @__PURE__ */ notImplemented("fs.openSync");
var opendirSync = /* @__PURE__ */ notImplemented("fs.opendirSync");
var readdirSync = /* @__PURE__ */ notImplemented("fs.readdirSync");
var readSync = /* @__PURE__ */ notImplemented("fs.readSync");
var readvSync = /* @__PURE__ */ notImplemented("fs.readvSync");
var readFileSync = /* @__PURE__ */ notImplemented("fs.readFileSync");
var readlinkSync = /* @__PURE__ */ notImplemented("fs.readlinkSync");
var renameSync = /* @__PURE__ */ notImplemented("fs.renameSync");
var rmSync = /* @__PURE__ */ notImplemented("fs.rmSync");
var rmdirSync = /* @__PURE__ */ notImplemented("fs.rmdirSync");
var symlinkSync = /* @__PURE__ */ notImplemented("fs.symlinkSync");
var truncateSync = /* @__PURE__ */ notImplemented("fs.truncateSync");
var unlinkSync = /* @__PURE__ */ notImplemented("fs.unlinkSync");
var utimesSync = /* @__PURE__ */ notImplemented("fs.utimesSync");
var writeFileSync = /* @__PURE__ */ notImplemented("fs.writeFileSync");
var writeSync = /* @__PURE__ */ notImplemented("fs.writeSync");
var writevSync = /* @__PURE__ */ notImplemented("fs.writevSync");
var statfsSync = /* @__PURE__ */ notImplemented("fs.statfsSync");
var globSync = /* @__PURE__ */ notImplemented("fs.globSync");

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs.mjs
var fs_default = {
  F_OK,
  R_OK,
  W_OK,
  X_OK,
  constants: constants_exports,
  promises: promises_default,
  Dir,
  Dirent,
  FileReadStream,
  FileWriteStream,
  ReadStream: ReadStream2,
  Stats,
  WriteStream: WriteStream2,
  _toUnixTimestamp,
  access: access2,
  accessSync,
  appendFile: appendFile2,
  appendFileSync,
  chmod: chmod2,
  chmodSync,
  chown: chown2,
  chownSync,
  close,
  closeSync,
  copyFile: copyFile2,
  copyFileSync,
  cp: cp2,
  cpSync,
  createReadStream,
  createWriteStream,
  exists,
  existsSync,
  fchmod,
  fchmodSync,
  fchown,
  fchownSync,
  fdatasync,
  fdatasyncSync,
  fstat,
  fstatSync,
  fsync,
  fsyncSync,
  ftruncate,
  ftruncateSync,
  futimes,
  futimesSync,
  glob: glob2,
  lchmod: lchmod2,
  globSync,
  lchmodSync,
  lchown: lchown2,
  lchownSync,
  link: link2,
  linkSync,
  lstat: lstat2,
  lstatSync,
  lutimes: lutimes2,
  lutimesSync,
  mkdir: mkdir2,
  mkdirSync,
  mkdtemp: mkdtemp2,
  mkdtempSync,
  open: open2,
  openAsBlob,
  openSync,
  opendir: opendir2,
  opendirSync,
  read,
  readFile: readFile2,
  readFileSync,
  readSync,
  readdir: readdir2,
  readdirSync,
  readlink: readlink2,
  readlinkSync,
  readv,
  readvSync,
  realpath: realpath2,
  realpathSync,
  rename: rename2,
  renameSync,
  rm: rm2,
  rmSync,
  rmdir: rmdir2,
  rmdirSync,
  stat: stat2,
  statSync,
  statfs: statfs2,
  statfsSync,
  symlink: symlink2,
  symlinkSync,
  truncate: truncate2,
  truncateSync,
  unlink: unlink2,
  unlinkSync,
  unwatchFile,
  utimes: utimes2,
  utimesSync,
  watch: watch2,
  watchFile,
  write,
  writeFile: writeFile2,
  writeFileSync,
  writeSync,
  writev,
  writevSync
};

// ../server/lib/db.js
import path2 from "node:path";

// ../server/lib/util.js
import crypto from "node:crypto";
import path from "node:path";
var ApiError = class extends Error {
  static {
    __name(this, "ApiError");
  }
  constructor(message, status = 400, code = "bad_request", details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
};
var nowIso = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString(), "nowIso");
function dateKey(value = /* @__PURE__ */ new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
__name(dateKey, "dateKey");
function clean(value, max = 160) {
  if (value === null || value === void 0) return "";
  const text = String(value).replace(/\s+/g, " ").trim();
  return text.slice(0, max);
}
__name(clean, "clean");
function multiline(value, max = 600) {
  if (value === null || value === void 0) return "";
  return String(value).replace(/\r\n/g, "\n").trim().slice(0, max);
}
__name(multiline, "multiline");
function int(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.trunc(number) : fallback;
}
__name(int, "int");
function money(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(number * 100) / 100 : fallback;
}
__name(money, "money");
function bool(value) {
  return value === true || value === 1 || value === "1" || value === "true" || value === "yes" ? 1 : 0;
}
__name(bool, "bool");
function uuid() {
  return crypto.randomUUID();
}
__name(uuid, "uuid");
function randomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString("hex");
}
__name(randomToken, "randomToken");
function orderNumber(sequence, date = /* @__PURE__ */ new Date()) {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `MSP-${yy}${mm}${dd}-${String(sequence).padStart(4, "0")}`;
}
__name(orderNumber, "orderNumber");
function hashPin(pin, salt) {
  return crypto.scryptSync(String(pin), salt, 64).toString("hex");
}
__name(hashPin, "hashPin");
function verifyPin(pin, salt, expected) {
  try {
    const actual = Buffer.from(hashPin(pin, salt), "hex");
    const target = Buffer.from(String(expected), "hex");
    return actual.length === target.length && crypto.timingSafeEqual(actual, target);
  } catch {
    return false;
  }
}
__name(verifyPin, "verifyPin");
function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ""));
  const right = Buffer.from(String(b ?? ""));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}
__name(safeEqual, "safeEqual");
function round(value, places = 2) {
  const factor = 10 ** places;
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}
__name(round, "round");

// ../server/lib/db.js
var VERSION = 4;
var APP_VERSION = "3.4.0";
var DEFAULT_SETTINGS = {
  branch_name: "Mohammadpur Stock Point",
  whatsapp_number: "8801939994578",
  currency: "BDT",
  low_stock_threshold: 6,
  receipt_footer: "Thank you for choosing Mohammadpur Stock Point. Wealth through health.",
  business_address: "H # 1, R # 11, B # A, Chandrima Model Town, Dhaka-1207",
  business_phone: "01939994578",
  allow_public_orders: "1",
  steadfast_base_url: "https://portal.packzy.com/api/v1",
  steadfast_api_key: "",
  steadfast_secret_key: "",
  steadfast_webhook_token: ""
};
var PUBLIC_SETTING_KEYS = [
  "branch_name",
  "whatsapp_number",
  "currency",
  "low_stock_threshold",
  "receipt_footer",
  "business_address",
  "business_phone",
  "allow_public_orders"
];
var PRODUCT_FIELDS = [
  "sku",
  "name",
  "category",
  "description",
  "retail_price",
  "member_price",
  "pv_points",
  "stock_qty",
  "low_stock_at",
  "image_url",
  "is_active"
];
var FALLBACK_PRODUCTS = [
  ["DXN-LZC-3IN1-20", "Lingzhi Coffee 3-in-1", "Coffee & Tea", 2460, 2050, 475],
  ["DXN-WHITE-COFFEE-20", "White Coffee Zhino", "Coffee & Tea", 2550, 2125, 290],
  ["DXN-ZHI-MOCHA-20", "Zhi Mocha Coffee", "Coffee & Tea", 1510, 1260, 290],
  ["DXN-RG-POWDER-50", "RG Powder 50g", "Supplements", 4145, 3455, 1070],
  ["DXN-GL-POWDER-80", "GL Powder 80g", "Supplements", 3060, 2550, 770],
  ["DXN-SOAP-GANO", "Ganozhi Soap 75g", "Personal Care", 470, 390, 65],
  ["DXN-SHAMPOO-GANO", "Ganozhi Shampoo 200ml", "Personal Care", 440, 365, 65],
  ["DXN-TOOTHPASTE-120", "Ganozhi Toothpaste 150g", "Personal Care", 1e3, 835, 110],
  ["DXN-COCOZHI-500", "Cocozhi 500g", "Food & Drink", 2695, 2245, 525],
  ["DXN-LEMONZHI-500", "Lemonzhi 500g", "Food & Drink", 895, 745, 175]
];
var Database = class {
  static {
    __name(this, "Database");
  }
  constructor({ dataDir, catalogPath, pin = "2468", adminKey = "", d1 = null, deferLoad = false } = {}) {
    this.dataDir = dataDir;
    this.dbPath = dataDir ? path2.join(dataDir, "db.json") : null;
    this.catalogPath = catalogPath;
    this.initialPin = pin;
    this.adminKey = adminKey;
    this.d1 = d1;
    this.data = null;
    this._persistPromise = null;
    this.auditContextProvider = null;
    this.auditFallback = { actor: "system", role: "SYSTEM" };
    this.startedAt = Date.now();
    this.lastSaveAt = 0;
    this.lastSaveError = "";
    if (!deferLoad && !d1) this.load();
  }
  /** Lets the HTTP layer attach the current caller to every audit row it writes. */
  setAuditContextProvider(provider) {
    this.auditContextProvider = typeof provider === "function" ? provider : null;
  }
  /** Used inside database methods that create a new identity (e.g. sign-in). */
  setAuditContext(context2) {
    this.auditFallback = { actor: "system", role: "SYSTEM", ...context2 || {} };
    const store = this.auditContextProvider?.();
    if (store) Object.assign(store, this.auditFallback);
  }
  // ── Persistence ───────────────────────────────────────────────────────────
  load() {
    fs_default.mkdirSync(this.dataDir, { recursive: true });
    if (fs_default.existsSync(this.dbPath)) {
      try {
        this.data = JSON.parse(fs_default.readFileSync(this.dbPath, "utf8"));
      } catch (error3) {
        throw new Error(`Could not read ${this.dbPath}: ${error3.message}`);
      }
      const fromVersion = int(this.data.meta?.version, 1);
      if (fromVersion < VERSION) {
        const snapshot = path2.join(this.dataDir, `db.v${fromVersion}.snapshot.json`);
        if (!fs_default.existsSync(snapshot)) fs_default.copyFileSync(this.dbPath, snapshot);
      }
      this.migrate();
      if (fromVersion < VERSION) this.save();
      return;
    }
    this.data = this.seed();
    this.save();
  }
  migrate() {
    const data = this.data;
    data.meta ||= {};
    data.meta.version ||= VERSION;
    data.meta.createdAt ||= nowIso();
    data.meta.rev = int(data.meta.rev, 0);
    data.meta.counters ||= { product: 0, order: 0, customer: 0, movement: 0 };
    data.meta.counters.expense ||= 0;
    data.meta.counters.staff ||= 0;
    data.meta.counters.payment ||= 0;
    data.meta.orderDay ||= "";
    data.meta.orderSeq = int(data.meta.orderSeq, 0);
    data.settings ||= {};
    data.products ||= [];
    data.orders ||= [];
    data.customers ||= [];
    data.movements ||= [];
    data.sessions ||= [];
    data.audit ||= [];
    data.customerAccounts ||= [];
    data.expenses ||= [];
    data.staff ||= [];
    for (const order of data.orders) this.normalizeOrderPayments(order);
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      if (!data.settings[key]) {
        data.settings[key] = { value: String(value), rev: 0, updated_at: nowIso() };
      }
    }
    if (!data.meta.pinSalt || !data.meta.pinHash) {
      this.setPinInternal(this.initialPin);
    }
    data.meta.version = VERSION;
  }
  seed() {
    const now = nowIso();
    const salt = randomToken(16);
    const data = {
      meta: {
        version: VERSION,
        createdAt: now,
        updatedAt: now,
        rev: 1,
        pinSalt: salt,
        pinHash: hashPin(this.initialPin, salt),
        counters: { product: 0, order: 0, customer: 0, movement: 0, expense: 0, staff: 0, payment: 0 },
        orderDay: "",
        orderSeq: 0
      },
      settings: {},
      products: [],
      orders: [],
      customers: [],
      movements: [],
      sessions: [],
      audit: [],
      customerAccounts: [],
      expenses: [],
      staff: []
    };
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      data.settings[key] = { value: String(value), rev: 0, updated_at: now };
    }
    const catalog = this.readCatalog();
    catalog.forEach((item, index) => {
      data.meta.counters.product += 1;
      const low = index % 11 === 4;
      data.products.push({
        id: data.meta.counters.product,
        sku: clean(item.sku, 64),
        name: clean(item.name, 160),
        category: clean(item.category || "General", 64),
        description: item.description ? multiline(item.description, 800) : null,
        retail_price: money(item.retail_price),
        member_price: money(item.member_price),
        pv_points: money(item.pv_points),
        stock_qty: low ? 3 : 42 + index * 17 % 76,
        low_stock_at: 6,
        image_url: item.image || item.image_url || null,
        is_active: 1,
        created_at: now,
        updated_at: now,
        rev: 1
      });
    });
    data.audit.push({
      id: 1,
      action: "installed",
      entity: "shop",
      entity_id: null,
      detail: `Seeded ${data.products.length} products`,
      created_at: now
    });
    return data;
  }
  readCatalog() {
    try {
      if (this.catalogPath && fs_default.existsSync(this.catalogPath)) {
        const raw = JSON.parse(fs_default.readFileSync(this.catalogPath, "utf8"));
        if (Array.isArray(raw.products) && raw.products.length) {
          return raw.products.map((product) => ({
            ...product,
            image: product.image || product.image_url || null
          }));
        }
      }
    } catch {
    }
    return FALLBACK_PRODUCTS.map(([sku, name, category, retail, member, pv]) => ({
      sku,
      name,
      category,
      retail_price: retail,
      member_price: member,
      pv_points: pv,
      image: null
    }));
  }
  save() {
    this.data.meta.updatedAt = nowIso();
    if (this.d1) {
      this._persistPromise = this._persistToD1().catch((error3) => {
        this.lastSaveError = error3?.message || String(error3);
        throw error3;
      });
      this.lastSaveAt = Date.now();
      return;
    }
    const temp = `${this.dbPath}.tmp`;
    try {
      fs_default.writeFileSync(temp, JSON.stringify(this.data, null, 2), "utf8");
      fs_default.renameSync(temp, this.dbPath);
      this.lastSaveAt = Date.now();
      this.lastSaveError = "";
    } catch (error3) {
      try {
        fs_default.rmSync(temp, { force: true });
      } catch {
      }
      this.lastSaveError = error3?.message || String(error3);
      throw error3;
    }
  }
  async _persistToD1() {
    const payload = JSON.stringify(this.data);
    await this.d1.prepare(
      "INSERT INTO dxn_store (id, data) VALUES (?1, ?2) ON CONFLICT(id) DO UPDATE SET data = excluded.data"
    ).bind("main", payload).run();
    this.lastSaveAt = Date.now();
    this.lastSaveError = "";
  }
  async flushPersist() {
    if (this._persistPromise) {
      try {
        await this._persistPromise;
      } finally {
        this._persistPromise = null;
      }
    }
  }
  async initD1() {
    await this.d1.prepare(
      "CREATE TABLE IF NOT EXISTS dxn_store (id TEXT PRIMARY KEY, data TEXT NOT NULL)"
    ).run();
    const row = await this.d1.prepare("SELECT data FROM dxn_store WHERE id = ?1").bind("main").first();
    if (row && row.data) {
      this.data = JSON.parse(row.data);
      this.migrate();
    } else {
      this.data = this.seed();
      await this._persistToD1();
    }
  }
  reset() {
    fs_default.rmSync(this.dbPath, { force: true });
    this.data = this.seed();
    this.save();
  }
  /** Read-only list of the version snapshots kept beside the live database. */
  snapshots() {
    if (!fs_default.existsSync(this.dataDir)) return [];
    return fs_default.readdirSync(this.dataDir).filter((name) => /^db\.v\d+\.snapshot\.json$/.test(name)).sort().map((name) => {
      const stat3 = fs_default.statSync(path2.join(this.dataDir, name));
      let version2 = 0;
      let orders = 0;
      try {
        const parsed = JSON.parse(fs_default.readFileSync(path2.join(this.dataDir, name), "utf8"));
        version2 = int(parsed?.meta?.version, 0);
        orders = Array.isArray(parsed?.orders) ? parsed.orders.length : 0;
      } catch {
      }
      return { name, version: version2, orders, size: stat3.size, created_at: stat3.mtime.toISOString() };
    });
  }
  /**
   * Restores a pre-migration snapshot atomically, then replays the additive
   * migration and bumps the revision so offline clients refetch. The live file
   * is replaced after the copy succeeds; the snapshot itself is left in place.
   */
  rollback(fileName) {
    const name = String(fileName || "");
    if (!/^db\.v\d+\.snapshot\.json$/.test(name)) {
      throw new ApiError("Choose a valid database snapshot", 422, "invalid_snapshot");
    }
    const source = path2.join(this.dataDir, name);
    if (!fs_default.existsSync(source)) throw new ApiError("Snapshot not found", 404, "not_found");
    const temp = `${this.dbPath}.rollback.tmp`;
    fs_default.copyFileSync(source, temp);
    fs_default.renameSync(temp, this.dbPath);
    this.load();
    this.nextRev();
    this.audit("database_rollback", "settings", null, `restored ${name}`);
    this.save();
    return { snapshot: name, version: this.data.meta.version, server_rev: this.currentRev() };
  }
  // ── Revisions & audit ─────────────────────────────────────────────────────
  nextRev() {
    this.data.meta.rev = int(this.data.meta.rev, 0) + 1;
    return this.data.meta.rev;
  }
  currentRev() {
    return int(this.data.meta.rev, 0);
  }
  audit(action, entity, entityId = null, detail = "") {
    const id = (this.data.audit.at(-1)?.id || 0) + 1;
    const context2 = this.auditContextProvider?.() || this.auditFallback || {};
    this.data.audit.push({
      id,
      action: clean(action, 64),
      entity: clean(entity, 32),
      entity_id: entityId === null ? null : String(entityId),
      detail: clean(detail, 300),
      actor: clean(context2.actor || "system", 80) || "system",
      role: clean(context2.role || "SYSTEM", 24) || "SYSTEM",
      created_at: nowIso()
    });
    if (this.data.audit.length > 2e3) this.data.audit.splice(0, this.data.audit.length - 2e3);
  }
  // ── Settings ──────────────────────────────────────────────────────────────
  settings() {
    const out = {};
    for (const [key, entry] of Object.entries(this.data.settings)) {
      out[key] = String(entry?.value ?? "");
    }
    return out;
  }
  publicSettings() {
    const all = this.settings();
    const out = {};
    for (const key of PUBLIC_SETTING_KEYS) out[key] = all[key] ?? DEFAULT_SETTINGS[key] ?? "";
    out.low_stock_threshold = int(out.low_stock_threshold, 6);
    out.allow_public_orders = int(out.allow_public_orders, 1);
    return out;
  }
  setting(key, fallback = null) {
    const entry = this.data.settings[key];
    return entry === void 0 ? fallback : String(entry.value ?? "");
  }
  putSetting(key, value, bump = true) {
    const rev = bump ? this.nextRev() : 0;
    const now = nowIso();
    this.data.settings[key] = {
      value: String(value ?? ""),
      rev,
      updated_at: now
    };
    return rev;
  }
  settingsRev() {
    const revs = Object.values(this.data.settings || {}).map((entry) => int(entry?.rev, 0));
    if (!revs.length) return 0;
    return Math.max(1, ...revs);
  }
  setPinInternal(pin) {
    const salt = randomToken(16);
    this.data.meta.pinSalt = salt;
    this.data.meta.pinHash = hashPin(pin, salt);
  }
  changePin(pin) {
    if (String(pin).length < 4) {
      throw new ApiError("The new PIN must be at least 4 characters", 422, "validation_error");
    }
    this.setPinInternal(String(pin));
    this.nextRev();
    this.audit("pin_changed", "settings");
    this.save();
  }
  // ── Auth ──────────────────────────────────────────────────────────────────
  login(pin) {
    if (!pin) throw new ApiError("PIN is required", 422, "validation_error");
    let role = null;
    let staff = null;
    if (verifyPin(String(pin), this.data.meta.pinSalt, this.data.meta.pinHash)) {
      role = "ADMIN";
    } else {
      for (const row of this.data.staff || []) {
        if (int(row.active, 1) !== 1) continue;
        if (verifyPin(String(pin), row.salt, row.pin_hash)) {
          role = String(row.role || "CASHIER").toUpperCase();
          staff = row;
          break;
        }
      }
    }
    if (!role) throw new ApiError("Incorrect PIN", 401, "invalid_credentials");
    const token = randomToken(32);
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString();
    this.data.sessions = this.data.sessions.filter((session) => new Date(session.expires_at).getTime() > Date.now()).slice(-40);
    this.data.sessions.push({
      token,
      created_at: nowIso(),
      expires_at: expires,
      role,
      staff_id: staff ? int(staff.id) : 0
    });
    this.setAuditContext({ actor: staff ? clean(staff.name, 80) || String(staff.id) : "Shop owner", role });
    this.audit("signed_in", "auth", staff ? staff.id : null, role);
    this.save();
    return {
      token,
      expires_at: expires,
      role,
      staff: staff ? this.mapStaff(staff) : { id: 0, name: "Shop owner", role: "ADMIN", active: 1 }
    };
  }
  verifyToken(token) {
    if (!token) return null;
    const session = this.data.sessions.find((item) => safeEqual(item.token, token));
    if (!session) return null;
    if (new Date(session.expires_at).getTime() <= Date.now()) return null;
    return session;
  }
  logout(token) {
    if (!token) return;
    this.data.sessions = this.data.sessions.filter((item) => !safeEqual(item.token, token));
    this.save();
  }
  // ── Staff & roles ─────────────────────────────────────────────────────────
  mapStaff(row) {
    if (!row) return null;
    return {
      id: int(row.id),
      name: String(row.name ?? "Staff"),
      role: String(row.role ?? "CASHIER").toUpperCase(),
      active: int(row.active, 1),
      created_at: row.created_at ?? null,
      updated_at: row.updated_at ?? null,
      rev: int(row.rev, 0)
    };
  }
  listStaff() {
    return (this.data.staff || []).map((row) => this.mapStaff(row));
  }
  createStaff({ name, role, pin }) {
    const cleanName = clean(name, 80);
    const cleanRole = clean(role || "CASHIER", 16).toUpperCase();
    if (!cleanName) throw new ApiError("Staff name is required", 422, "validation_error");
    if (!["ADMIN", "MANAGER", "CASHIER", "VIEWER"].includes(cleanRole)) {
      throw new ApiError("role must be ADMIN, MANAGER, CASHIER or VIEWER", 422, "validation_error");
    }
    if (!/^\d{4,8}$/.test(String(pin || ""))) {
      throw new ApiError("The PIN must be 4 to 8 digits", 422, "validation_error");
    }
    if (cleanRole === "ADMIN" && this.listStaff().filter((s) => s.role === "ADMIN" && s.active).length >= 3) {
      throw new ApiError("Too many administrator accounts", 422, "too_many_admins");
    }
    const salt = randomToken(16);
    this.data.meta.counters.staff += 1;
    const now = nowIso();
    const row = {
      id: this.data.meta.counters.staff,
      name: cleanName,
      role: cleanRole,
      active: 1,
      salt,
      pin_hash: hashPin(String(pin), salt),
      created_at: now,
      updated_at: now,
      rev: this.nextRev()
    };
    this.data.staff.push(row);
    this.audit("staff_created", "staff", row.id, `${cleanName} \xB7 ${cleanRole}`);
    this.save();
    return this.mapStaff(row);
  }
  updateStaff(id, patch = {}) {
    const row = (this.data.staff || []).find((item) => int(item.id) === int(id));
    if (!row) throw new ApiError("Staff member not found", 404, "not_found");
    if (patch.name !== void 0) {
      const nextName = clean(patch.name, 80);
      if (!nextName) throw new ApiError("Staff name cannot be empty", 422, "validation_error");
      row.name = nextName;
    }
    if (patch.role !== void 0) {
      const nextRole = clean(patch.role, 16).toUpperCase();
      if (!["ADMIN", "MANAGER", "CASHIER", "VIEWER"].includes(nextRole)) {
        throw new ApiError("role must be ADMIN, MANAGER, CASHIER or VIEWER", 422, "validation_error");
      }
      if (row.role === "ADMIN" && nextRole !== "ADMIN" && this.listStaff().filter((s) => s.role === "ADMIN" && s.active && s.id !== int(row.id)).length === 0) {
        throw new ApiError("The shop must keep at least one administrator", 422, "last_admin");
      }
      row.role = nextRole;
    }
    if (patch.active !== void 0) {
      const nextActive = bool(patch.active) ? 1 : 0;
      if (row.role === "ADMIN" && !nextActive && this.listStaff().filter((s) => s.role === "ADMIN" && s.active && s.id !== int(row.id)).length === 0) {
        throw new ApiError("The shop must keep at least one active administrator", 422, "last_admin");
      }
      row.active = nextActive;
    }
    if (patch.pin !== void 0) {
      if (!/^\d{4,8}$/.test(String(patch.pin || ""))) {
        throw new ApiError("The PIN must be 4 to 8 digits", 422, "validation_error");
      }
      row.salt = randomToken(16);
      row.pin_hash = hashPin(String(patch.pin), row.salt);
    }
    row.updated_at = nowIso();
    row.rev = this.nextRev();
    this.audit("staff_updated", "staff", row.id, row.name);
    this.save();
    return this.mapStaff(row);
  }
  deleteStaff(id) {
    const row = (this.data.staff || []).find((item) => int(item.id) === int(id));
    if (!row) throw new ApiError("Staff member not found", 404, "not_found");
    if (row.role === "ADMIN" && this.listStaff().filter((s) => s.role === "ADMIN" && s.active && s.id !== int(row.id)).length === 0) {
      throw new ApiError("The shop must keep at least one administrator", 422, "last_admin");
    }
    this.data.staff = this.data.staff.filter((item) => int(item.id) !== int(row.id));
    this.audit("staff_deleted", "staff", row.id, row.name);
    this.save();
    return { deleted: true };
  }
  auditLog(limit = 200) {
    const size = Math.max(1, Math.min(1e3, int(limit, 200)));
    return this.data.audit.slice(-size).reverse();
  }
  // ── Expenses ──────────────────────────────────────────────────────────────
  mapExpense(row) {
    return {
      id: int(row.id),
      client_uuid: row.client_uuid ?? null,
      category: String(row.category ?? "Other"),
      amount: money(row.amount),
      note: row.note ?? null,
      spent_at: row.spent_at ?? row.created_at ?? null,
      created_at: row.created_at ?? null,
      rev: int(row.rev, 0)
    };
  }
  listExpenses(limit = 300) {
    const size = Math.max(1, Math.min(1e3, int(limit, 300)));
    return this.data.expenses.slice().sort((a, b) => String(b.spent_at || b.created_at).localeCompare(String(a.spent_at || a.created_at))).slice(0, size).map((row) => this.mapExpense(row));
  }
  createExpense(payload = {}) {
    const clientUuid = clean(payload.client_uuid, 64);
    if (clientUuid) {
      const existing = this.data.expenses.find((row2) => row2.client_uuid === clientUuid);
      if (existing) return { expense: this.mapExpense(existing), duplicate: true };
    }
    const amount = money(payload.amount);
    if (amount <= 0) throw new ApiError("Expense amount must be greater than zero", 422, "validation_error");
    const category = clean(payload.category || "Other", 60) || "Other";
    const now = nowIso();
    this.data.meta.counters.expense += 1;
    const row = {
      id: this.data.meta.counters.expense,
      client_uuid: clientUuid || null,
      category,
      amount,
      note: multiline(payload.note, 300) || null,
      spent_at: clean(payload.spent_at, 40) || now,
      created_at: now,
      rev: this.nextRev()
    };
    this.data.expenses.push(row);
    this.audit("expense_created", "expense", row.id, `${category} \xB7 ${amount}`);
    this.save();
    return { expense: this.mapExpense(row), duplicate: false };
  }
  // ── Customer accounts (ecommerce) ────────────────────────────────────────
  registerCustomerAccount({ phone, password, name, email }) {
    const cleanPhone = clean(phone, 40);
    if (!cleanPhone) throw new ApiError("Phone is required", 422, "validation_error");
    if (String(password || "").length < 6) throw new ApiError("Password must be at least 6 characters", 422, "validation_error");
    const existing = this.data.customerAccounts.find((a) => String(a.phone) === cleanPhone);
    if (existing) throw new ApiError("An account with this phone already exists", 409, "duplicate_account");
    let customer = this.data.customers.find((c) => String(c.phone || "") === cleanPhone);
    const now = nowIso();
    if (!customer) {
      this.data.meta.counters.customer += 1;
      customer = {
        id: this.data.meta.counters.customer,
        name: clean(name, 160) || "Customer",
        phone: cleanPhone,
        dxn_member_id: null,
        is_member: 0,
        total_orders: 0,
        total_spent: 0,
        total_pv: 0,
        last_order_at: null,
        created_at: now,
        updated_at: now,
        rev: this.nextRev()
      };
      this.data.customers.push(customer);
    } else {
      if (clean(name, 160)) customer.name = clean(name, 160);
      customer.updated_at = now;
      customer.rev = this.nextRev();
    }
    const salt = randomToken(16);
    const account = {
      id: this.data.customerAccounts.length + 1,
      customer_id: customer.id,
      phone: cleanPhone,
      email: clean(email, 120) || null,
      name: clean(name, 160) || customer.name,
      salt,
      password_hash: hashPin(String(password), salt),
      created_at: now,
      updated_at: now
    };
    this.data.customerAccounts.push(account);
    const token = randomToken(32);
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString();
    this.data.sessions = this.data.sessions.filter((s) => new Date(s.expires_at).getTime() > Date.now()).slice(-40);
    this.data.sessions.push({ token, created_at: nowIso(), expires_at: expires, role: "customer", customer_id: customer.id, account_id: account.id });
    this.save();
    return {
      token,
      expires_at: expires,
      role: "customer",
      customer: this.mapCustomer(customer)
    };
  }
  loginCustomer(phone, password) {
    const cleanPhone = clean(phone, 40);
    if (!cleanPhone) throw new ApiError("Phone is required", 422, "validation_error");
    const account = this.data.customerAccounts.find((a) => String(a.phone) === cleanPhone);
    if (!account) throw new ApiError("No account found with this phone", 401, "invalid_credentials");
    if (!verifyPin(String(password), account.salt, account.password_hash)) {
      throw new ApiError("Incorrect password", 401, "invalid_credentials");
    }
    const customer = this.data.customers.find((c) => int(c.id) === int(account.customer_id));
    const token = randomToken(32);
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString();
    this.data.sessions = this.data.sessions.filter((s) => new Date(s.expires_at).getTime() > Date.now()).slice(-40);
    this.data.sessions.push({ token, created_at: nowIso(), expires_at: expires, role: "customer", customer_id: account.customer_id, account_id: account.id });
    this.save();
    return {
      token,
      expires_at: expires,
      role: "customer",
      customer: customer ? this.mapCustomer(customer) : null
    };
  }
  customerAccountByToken(token) {
    const session = this.verifyToken(token);
    if (!session || session.role !== "customer") return null;
    const account = this.data.customerAccounts.find((a) => int(a.id) === int(session.account_id));
    const customer = this.data.customers.find((c) => int(c.id) === int(session.customer_id));
    return { session, account, customer: customer ? this.mapCustomer(customer) : null };
  }
  myProfile(token) {
    const info3 = this.customerAccountByToken(token);
    if (!info3) throw new ApiError("Sign in to view your profile", 401, "unauthorized");
    return info3.customer;
  }
  myOrders(token) {
    const info3 = this.customerAccountByToken(token);
    if (!info3) throw new ApiError("Sign in to view your orders", 401, "unauthorized");
    const customerId = int(info3.session.customer_id);
    return this.data.orders.filter((order) => int(order.customer_id) === customerId).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).map((order) => this.mapOrder(order));
  }
  updateMyProfile(token, patch) {
    const info3 = this.customerAccountByToken(token);
    if (!info3) throw new ApiError("Sign in to update your profile", 401, "unauthorized");
    const customer = this.data.customers.find((c) => int(c.id) === int(info3.session.customer_id));
    if (!customer) throw new ApiError("Customer record not found", 404, "not_found");
    if (patch.name !== void 0) customer.name = clean(patch.name, 160) || customer.name;
    if (patch.email !== void 0) {
      const acct = this.data.customerAccounts.find((a) => int(a.id) === int(info3.session.account_id));
      if (acct) acct.email = clean(patch.email, 120) || null;
    }
    if (patch.dxn_member_id !== void 0) customer.dxn_member_id = clean(patch.dxn_member_id, 40).toUpperCase() || customer.dxn_member_id;
    customer.updated_at = nowIso();
    customer.rev = this.nextRev();
    this.save();
    return this.mapCustomer(customer);
  }
  trackOrder(orderNumber2, phone) {
    const cleanNumber = clean(orderNumber2, 40);
    const cleanPhone = clean(phone, 40);
    const order = this.data.orders.find(
      (o) => String(o.order_number) === cleanNumber && String(o.customer_phone || "") === cleanPhone
    );
    if (!order) throw new ApiError("Order not found", 404, "not_found");
    return this.mapOrder(order);
  }
  isAdminKey(key) {
    return Boolean(this.adminKey) && safeEqual(key, this.adminKey);
  }
  // ── Products ──────────────────────────────────────────────────────────────
  mapProduct(row) {
    if (!row) return null;
    return {
      id: int(row.id),
      sku: String(row.sku ?? ""),
      name: String(row.name ?? ""),
      category: String(row.category ?? "General"),
      description: row.description ?? null,
      retail_price: money(row.retail_price),
      member_price: money(row.member_price),
      pv_points: money(row.pv_points),
      stock_qty: int(row.stock_qty),
      low_stock_at: int(row.low_stock_at, 5),
      image_url: row.image_url ?? null,
      is_active: int(row.is_active ?? 1),
      created_at: row.created_at ?? null,
      updated_at: row.updated_at ?? null,
      rev: int(row.rev, 0)
    };
  }
  products(includeInactive = false) {
    return this.data.products.filter((product) => includeInactive || int(product.is_active ?? 1) === 1).map((product) => this.mapProduct(product)).sort((a, b) => a.name.localeCompare(b.name));
  }
  product(id) {
    return this.mapProduct(this.data.products.find((product) => int(product.id) === int(id)));
  }
  productRow(id) {
    return this.data.products.find((product) => int(product.id) === int(id)) || null;
  }
  createProduct(input) {
    const sku = clean(input.sku, 64).toUpperCase();
    const name = clean(input.name, 160);
    if (!sku || !name) throw new ApiError("SKU and name are required", 422, "validation_error");
    if (this.data.products.some((product2) => String(product2.sku).toUpperCase() === sku)) {
      throw new ApiError(`SKU ${sku} already exists`, 409, "duplicate_sku");
    }
    const rev = this.nextRev();
    const now = nowIso();
    this.data.meta.counters.product += 1;
    const product = {
      id: this.data.meta.counters.product,
      sku,
      name,
      category: clean(input.category || "General", 64) || "General",
      description: input.description ? multiline(input.description, 800) : null,
      retail_price: money(input.retail_price),
      member_price: money(input.member_price),
      pv_points: money(input.pv_points),
      stock_qty: Math.max(0, int(input.stock_qty)),
      low_stock_at: Math.max(0, int(input.low_stock_at, 5)),
      image_url: clean(input.image_url, 255) || null,
      is_active: input.is_active === void 0 ? 1 : bool(input.is_active),
      created_at: now,
      updated_at: now,
      rev
    };
    this.data.products.push(product);
    if (product.stock_qty !== 0) {
      this.recordMovement(product.id, product.stock_qty, "opening_stock", null, rev);
    }
    this.audit("created", "product", product.id, sku);
    this.save();
    return this.mapProduct(product);
  }
  updateProduct(id, input) {
    const product = this.productRow(id);
    if (!product) throw new ApiError("Product not found", 404, "not_found");
    const rev = this.nextRev();
    const now = nowIso();
    for (const field of PRODUCT_FIELDS) {
      if (!(field in input)) continue;
      if (field === "stock_qty") continue;
      if (["retail_price", "member_price", "pv_points"].includes(field)) {
        product[field] = money(input[field]);
      } else if (field === "low_stock_at") {
        product[field] = Math.max(0, int(input[field], 5));
      } else if (field === "is_active") {
        product[field] = bool(input[field]);
      } else if (field === "description") {
        product[field] = input[field] ? multiline(input[field], 800) : null;
      } else if (field === "image_url") {
        product[field] = clean(input[field], 255) || null;
      } else if (field === "sku") {
        const sku = clean(input[field], 64).toUpperCase();
        if (!sku) throw new ApiError("SKU cannot be empty", 422, "validation_error");
        if (this.data.products.some((other) => int(other.id) !== int(id) && String(other.sku).toUpperCase() === sku)) {
          throw new ApiError(`SKU ${sku} already exists`, 409, "duplicate_sku");
        }
        product[field] = sku;
      } else if (field === "name") {
        const name = clean(input[field], 160);
        if (!name) throw new ApiError("Name cannot be empty", 422, "validation_error");
        product[field] = name;
      } else {
        product[field] = clean(input[field], 160);
      }
    }
    product.updated_at = now;
    product.rev = rev;
    this.audit("updated", "product", product.id);
    this.save();
    return this.mapProduct(product);
  }
  archiveProduct(id) {
    return this.updateProduct(id, { is_active: 0 });
  }
  restoreProduct(id) {
    return this.updateProduct(id, { is_active: 1 });
  }
  applyStockDelta(productId, delta, reason = "adjustment", orderId = null, bumpRev = true, oversell = false) {
    const product = this.productRow(productId);
    if (!product) throw new ApiError("Product not found", 404, "not_found");
    const change = int(delta);
    const next = int(product.stock_qty) + change;
    if (next < 0 && !oversell) {
      throw new ApiError(
        `Insufficient stock for "${product.name}" (available: ${product.stock_qty})`,
        409,
        "insufficient_stock"
      );
    }
    const rev = bumpRev ? this.nextRev() : int(product.rev, 0);
    product.stock_qty = next;
    product.updated_at = nowIso();
    product.rev = rev;
    this.recordMovement(product.id, change, reason, orderId, rev);
    return next;
  }
  recordMovement(productId, delta, reason, orderId = null, rev = 0) {
    const product = this.productRow(productId);
    this.data.meta.counters.movement += 1;
    this.data.movements.push({
      id: this.data.meta.counters.movement,
      product_id: int(productId),
      delta: int(delta),
      quantity_after: int(product?.stock_qty),
      reason: clean(reason, 64) || "adjustment",
      order_id: orderId === null ? null : int(orderId),
      created_at: nowIso(),
      rev: int(rev)
    });
    if (this.data.movements.length > 5e3) {
      this.data.movements.splice(0, this.data.movements.length - 5e3);
    }
  }
  movements(limit = 100) {
    const safeLimit = Math.max(1, Math.min(500, int(limit, 100)));
    return this.data.movements.slice().sort((a, b) => int(b.id) - int(a.id)).slice(0, safeLimit).map((row) => {
      const product = this.productRow(row.product_id);
      return {
        id: int(row.id),
        product_id: int(row.product_id),
        product_name: product?.name || "Deleted product",
        product_sku: product?.sku || "",
        delta: int(row.delta),
        quantity_after: int(row.quantity_after),
        reason: String(row.reason),
        order_id: row.order_id === null ? null : int(row.order_id),
        created_at: row.created_at
      };
    });
  }
  // ── Customers ─────────────────────────────────────────────────────────────
  mapCustomer(row) {
    if (!row) return null;
    return {
      id: int(row.id),
      name: String(row.name ?? ""),
      phone: row.phone ?? null,
      dxn_member_id: row.dxn_member_id ?? null,
      is_member: int(row.is_member ?? 0),
      total_orders: int(row.total_orders),
      total_spent: money(row.total_spent),
      total_pv: money(row.total_pv),
      last_order_at: row.last_order_at ?? null,
      created_at: row.created_at ?? null,
      updated_at: row.updated_at ?? null,
      rev: int(row.rev, 0)
    };
  }
  customers(query = "") {
    const q = clean(query, 120).toLowerCase();
    return this.data.customers.filter((customer) => {
      if (!q) return true;
      return `${customer.name} ${customer.phone || ""} ${customer.dxn_member_id || ""}`.toLowerCase().includes(q);
    }).map((customer) => this.mapCustomer(customer)).sort((a, b) => b.total_spent - a.total_spent || a.name.localeCompare(b.name));
  }
  customer(id) {
    return this.mapCustomer(this.data.customers.find((customer) => int(customer.id) === int(id)));
  }
  findCustomerRow({ phone, memberId, name }) {
    const cleanPhone = clean(phone, 40) || null;
    const cleanMember = clean(memberId, 40).toUpperCase() || null;
    let customer = null;
    if (cleanMember) {
      customer = this.data.customers.find((item) => String(item.dxn_member_id || "").toUpperCase() === cleanMember);
    }
    if (!customer && cleanPhone) {
      customer = this.data.customers.find((item) => String(item.phone || "") === cleanPhone);
    }
    if (!customer && clean(name, 160)) {
      customer = this.data.customers.find(
        (item) => String(item.name).toLowerCase() === clean(name, 160).toLowerCase() && !item.phone && !item.dxn_member_id
      );
    }
    return customer;
  }
  touchCustomer({ name, phone, memberId, isMember, total, pv, orderAt }) {
    const cleanPhone = clean(phone, 40) || null;
    const cleanMember = clean(memberId, 40).toUpperCase() || null;
    let customer = this.findCustomerRow({ name, phone, memberId });
    const now = nowIso();
    if (!customer) {
      this.data.meta.counters.customer += 1;
      customer = {
        id: this.data.meta.counters.customer,
        name: clean(name, 160) || "Walk-in customer",
        phone: cleanPhone,
        dxn_member_id: cleanMember,
        is_member: isMember ? 1 : 0,
        total_orders: 0,
        total_spent: 0,
        total_pv: 0,
        last_order_at: null,
        created_at: now,
        updated_at: now,
        rev: this.nextRev()
      };
      this.data.customers.push(customer);
    }
    customer.name = clean(name, 160) || customer.name;
    if (cleanPhone) customer.phone = cleanPhone;
    if (cleanMember) customer.dxn_member_id = cleanMember;
    customer.is_member = isMember || customer.is_member ? 1 : 0;
    customer.total_orders = int(customer.total_orders) + 1;
    customer.total_spent = round(money(customer.total_spent) + money(total));
    customer.total_pv = round(money(customer.total_pv) + money(pv));
    customer.last_order_at = orderAt || now;
    customer.updated_at = now;
    customer.rev = this.nextRev();
    return customer.id;
  }
  adjustCustomerTotals(customerId, { orders = 0, spent = 0, pv = 0 }) {
    const customer = this.data.customers.find((item) => int(item.id) === int(customerId));
    if (!customer) return;
    customer.total_orders = Math.max(0, int(customer.total_orders) + orders);
    customer.total_spent = Math.max(0, round(money(customer.total_spent) + spent));
    customer.total_pv = Math.max(0, round(money(customer.total_pv) + pv));
    customer.updated_at = nowIso();
    customer.rev = this.nextRev();
  }
  // ── Orders ────────────────────────────────────────────────────────────────
  /**
   * Backfills payment fields on rows written before split payments existed.
   * A legacy row whose status is PAID (or whose method is a cash rail) is
   * treated as settled; a credit/unknown row starts unpaid. This is additive:
   * no amount, status or line item is ever changed.
   */
  normalizeOrderPayments(order) {
    if (!order || typeof order !== "object") return order;
    if (!Array.isArray(order.payments)) order.payments = [];
    if (!Array.isArray(order.refunds)) order.refunds = [];
    if (!order.type) order.type = "SALE";
    if (order.original_order_id === void 0) order.original_order_id = null;
    if (order.refunded_amount === void 0) order.refunded_amount = 0;
    if (order.type === "RETURN") {
      order.amount_paid = money(order.amount_paid);
      order.due_amount = 0;
      order.change_amount = 0;
      order.payment_status = "REFUNDED";
      return order;
    }
    const total = money(order.total_amount);
    if (order.amount_paid === void 0) {
      const method = String(order.payment_method || "CASH").toUpperCase();
      const settled = order.status === "PAID" || ["CASH", "CARD", "BKASH", "NAGAD", "WALLET", "BANK TRANSFER"].includes(method);
      order.amount_paid = settled ? total : 0;
    }
    order.amount_paid = money(order.amount_paid);
    order.due_amount = money(Math.max(0, total - order.amount_paid));
    order.change_amount = money(Math.max(0, order.amount_paid - total));
    if (!order.payment_status) {
      order.payment_status = order.due_amount > 0 ? order.amount_paid > 0 ? "PARTIALLY_PAID" : "UNPAID" : "PAID";
    }
    return order;
  }
  mapOrder(row) {
    if (!row) return null;
    return {
      id: int(row.id),
      client_uuid: row.client_uuid ?? null,
      order_number: String(row.order_number ?? ""),
      type: String(row.type ?? "SALE"),
      original_order_id: row.original_order_id === null || row.original_order_id === void 0 ? null : int(row.original_order_id),
      customer_id: row.customer_id === null || row.customer_id === void 0 ? null : int(row.customer_id),
      customer_name: String(row.customer_name ?? ""),
      customer_phone: row.customer_phone ?? null,
      dxn_member_id: row.dxn_member_id ?? null,
      is_member: int(row.is_member ?? 0),
      subtotal: money(row.subtotal),
      discount: money(row.discount),
      total_amount: money(row.total_amount),
      total_pv: money(row.total_pv),
      status: String(row.status ?? "CONFIRMED"),
      payment_method: String(row.payment_method ?? "CASH"),
      payment_status: String(row.payment_status ?? "PAID"),
      amount_paid: money(row.amount_paid),
      due_amount: money(row.due_amount),
      change_amount: money(row.change_amount),
      refunded_amount: money(row.refunded_amount),
      note: row.note ?? null,
      source: String(row.source ?? "web"),
      courier_provider: row.courier_provider ?? null,
      courier_consignment_id: row.courier_consignment_id ?? null,
      courier_tracking_code: row.courier_tracking_code ?? null,
      courier_status: row.courier_status ?? null,
      courier_cod_amount: row.courier_cod_amount === null || row.courier_cod_amount === void 0 ? null : money(row.courier_cod_amount),
      courier_created_at: row.courier_created_at ?? null,
      created_at: row.created_at ?? null,
      updated_at: row.updated_at ?? null,
      rev: int(row.rev, 0),
      payments: Array.isArray(row.payments) ? row.payments.map((payment) => ({
        id: int(payment.id),
        client_uuid: payment.client_uuid ?? null,
        amount: money(payment.amount),
        method: String(payment.method ?? "CASH"),
        reference: payment.reference ?? null,
        note: payment.note ?? null,
        paid_at: payment.paid_at ?? null
      })) : [],
      refunds: Array.isArray(row.refunds) ? row.refunds.map((refund) => ({
        id: int(refund.id),
        client_uuid: refund.client_uuid ?? null,
        amount: money(refund.amount),
        method: String(refund.method ?? "CASH"),
        reason: refund.reason ?? null,
        return_order_id: refund.return_order_id === void 0 ? null : int(refund.return_order_id),
        refunded_at: refund.refunded_at ?? null
      })) : [],
      items: Array.isArray(row.items) ? row.items.map((item) => ({
        product_id: int(item.product_id),
        sku: String(item.sku ?? ""),
        name: String(item.name ?? ""),
        quantity: int(item.quantity),
        unit_price: money(item.unit_price),
        unit_pv: money(item.unit_pv),
        line_total: round(money(item.unit_price) * int(item.quantity)),
        line_pv: round(money(item.unit_pv) * int(item.quantity))
      })) : []
    };
  }
  orders(filters = {}) {
    let rows = this.data.orders.slice();
    if (filters.type) rows = rows.filter((order) => String(order.type || "SALE") === filters.type);
    if (filters.status) rows = rows.filter((order) => order.status === filters.status);
    if (filters.from) rows = rows.filter((order) => dateKey(order.created_at) >= filters.from);
    if (filters.to) rows = rows.filter((order) => dateKey(order.created_at) <= filters.to);
    if (filters.q) {
      const q = String(filters.q).toLowerCase();
      rows = rows.filter((order) => String(order.order_number).toLowerCase().includes(q) || String(order.customer_name).toLowerCase().includes(q) || String(order.customer_phone || "").toLowerCase().includes(q) || String(order.dxn_member_id || "").toLowerCase().includes(q));
    }
    rows.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)) || int(b.id) - int(a.id));
    const limit = Math.max(1, Math.min(500, int(filters.limit, 100)));
    return rows.slice(0, limit).map((order) => this.mapOrder(order));
  }
  order(id) {
    return this.mapOrder(this.data.orders.find((order) => int(order.id) === int(id)));
  }
  orderRow(id) {
    return this.data.orders.find((order) => int(order.id) === int(id)) || null;
  }
  orderByUuid(clientUuid) {
    if (!clientUuid) return null;
    return this.mapOrder(this.data.orders.find((order) => order.client_uuid === clientUuid));
  }
  nextOrderNumber() {
    const today = dateKey(/* @__PURE__ */ new Date());
    if (this.data.meta.orderDay !== today) {
      this.data.meta.orderDay = today;
      this.data.meta.orderSeq = 0;
    }
    this.data.meta.orderSeq += 1;
    return orderNumber(this.data.meta.orderSeq, /* @__PURE__ */ new Date());
  }
  /**
   * Turns the many shapes a client can send into one canonical payment set.
   * Older clients send only payment_method; the Android app sends amount_paid;
   * the POS sends a split list. Change is only carved out of cash rails.
   */
  normalizePayments(payload, total) {
    const methods = ["CASH", "CARD", "BKASH", "NAGAD", "BANK TRANSFER", "WALLET", "CREDIT"];
    const raw = Array.isArray(payload?.payments) ? payload.payments : [];
    let payments = [];
    for (const entry of raw) {
      if (!entry || typeof entry !== "object") continue;
      const amount = money(entry.amount);
      const method = clean(entry.method || "CASH", 24).toUpperCase();
      if (amount <= 0 || !methods.includes(method) || method === "CREDIT") continue;
      payments.push({
        method,
        amount,
        reference: clean(entry.reference, 120) || null,
        note: clean(entry.note, 200) || null,
        client_uuid: clean(entry.client_uuid, 64) || null
      });
    }
    let paid;
    if (payments.length) {
      paid = round(payments.reduce((sum, entry) => sum + entry.amount, 0));
    } else if (payload?.amount_paid !== void 0) {
      paid = money(payload.amount_paid);
    } else {
      const method = clean(payload?.payment_method || "CASH", 24).toUpperCase();
      paid = method === "CREDIT" ? 0 : money(total);
    }
    paid = Math.max(0, money(paid));
    let change = 0;
    if (paid > total) {
      change = money(paid - total);
      let excess = change;
      for (let i = payments.length - 1; i >= 0 && excess > 0; i -= 1) {
        const cut = Math.min(payments[i].amount, excess);
        payments[i].amount = money(payments[i].amount - cut);
        excess = money(excess - cut);
      }
      payments = payments.filter((entry) => entry.amount > 0);
      paid = money(total);
    }
    const due = money(Math.max(0, money(total) - paid));
    return {
      payments,
      paid: money(paid),
      due,
      change,
      status: due > 0 ? paid > 0 ? "PARTIALLY_PAID" : "UNPAID" : "PAID"
    };
  }
  createOrder(payload, { isAdmin = false, isStaff = false, customerId = null, canOversell = false } = {}) {
    if (!isAdmin && !isStaff && this.setting("allow_public_orders", "1") !== "1") {
      throw new ApiError("Ordering is currently disabled for this stockpoint", 403, "ordering_disabled");
    }
    const linkedCustomerId = customerId ? int(customerId) : null;
    const linkedCustomer = linkedCustomerId ? this.data.customers.find((c) => int(c.id) === linkedCustomerId) : null;
    const customerName = clean(payload.customer_name, 160) || (linkedCustomer ? clean(linkedCustomer.name, 160) : "");
    if (!customerName) throw new ApiError("customer_name is required", 422, "validation_error");
    const clientUuid = clean(payload.client_uuid, 64) || uuid();
    const existing = this.orderByUuid(clientUuid);
    if (existing) return { order: existing, duplicate: true };
    const items = Array.isArray(payload.items) ? payload.items : [];
    if (!items.length) throw new ApiError("At least one item is required", 422, "validation_error");
    const isMember = bool(payload.is_member) === 1;
    const allowOversell = Boolean(canOversell) && bool(payload.allow_oversell) === 1;
    const discount = Math.max(0, money(payload.discount));
    const aggregated = /* @__PURE__ */ new Map();
    for (const item of items) {
      if (!item || typeof item !== "object") continue;
      const productId = int(item.product_id ?? item.productId);
      const sku = clean(item.product_sku ?? item.sku, 80).toUpperCase();
      const quantity = int(item.quantity);
      if (quantity <= 0) continue;
      let product = sku ? this.productRowBySku(sku) : null;
      if (!product && productId > 0) product = this.productRow(productId);
      if (!product) {
        throw new ApiError(`Product ${sku || productId} not found`, 404, "product_missing");
      }
      if (int(product.is_active ?? 1) !== 1) {
        throw new ApiError(`"${product.name}" is no longer sold`, 409, "product_inactive");
      }
      const key = int(product.id);
      const current = aggregated.get(key);
      if (current) current.quantity += quantity;
      else aggregated.set(key, { product, quantity });
    }
    if (!aggregated.size) throw new ApiError("No valid order items were supplied", 422, "validation_error");
    const lines = [...aggregated.values()];
    for (const line of lines) {
      if (!allowOversell && int(line.product.stock_qty) < line.quantity) {
        throw new ApiError(
          `Insufficient stock for "${line.product.name}" (available: ${line.product.stock_qty})`,
          409,
          "insufficient_stock"
        );
      }
    }
    let subtotal = 0;
    let totalPv = 0;
    for (const line of lines) {
      const unitPrice = isMember ? money(line.product.member_price) : money(line.product.retail_price);
      const unitPv = money(line.product.pv_points);
      line.unitPrice = unitPrice;
      line.unitPv = unitPv;
      subtotal += unitPrice * line.quantity;
      totalPv += unitPv * line.quantity;
    }
    subtotal = money(subtotal);
    totalPv = money(totalPv);
    if (discount > subtotal) {
      throw new ApiError("Discount cannot exceed the subtotal", 422, "validation_error");
    }
    const total = money(Math.max(0, subtotal - discount));
    const payment = this.normalizePayments(payload, total);
    if (payment.due > 0 && !linkedCustomerId && !clean(payload.customer_phone, 40) && !clean(payload.dxn_member_id, 40)) {
      throw new ApiError(
        "A credit sale needs a customer phone number or a DXN member ID",
        422,
        "customer_required"
      );
    }
    const customerProbe = linkedCustomerId ? null : this.findCustomerRow({
      name: customerName,
      phone: payload.customer_phone || (linkedCustomer ? linkedCustomer.phone : null),
      memberId: payload.dxn_member_id || (linkedCustomer ? linkedCustomer.dxn_member_id : null)
    });
    const customerBefore = customerProbe ? JSON.parse(JSON.stringify(customerProbe)) : null;
    const customerIndex = customerProbe ? this.data.customers.indexOf(customerProbe) : -1;
    const now = nowIso();
    const productSnapshots = lines.map((line) => ({
      row: line.product,
      stock_qty: int(line.product.stock_qty),
      updated_at: line.product.updated_at,
      rev: int(line.product.rev, 0)
    }));
    const before = {
      rev: this.data.meta.rev,
      orderSeq: this.data.meta.orderSeq,
      orderDay: this.data.meta.orderDay,
      counters: { ...this.data.meta.counters },
      ordersLen: this.data.orders.length,
      customersLen: this.data.customers.length,
      movementsLen: this.data.movements.length,
      auditLen: this.data.audit.length,
      productSnapshots,
      customerBefore,
      customerIndex
    };
    try {
      const rev = this.nextRev();
      const orderNumberValue = this.nextOrderNumber();
      const resolvedCustomerId = linkedCustomerId || this.touchCustomer({
        name: customerName,
        phone: payload.customer_phone || (linkedCustomer ? linkedCustomer.phone : null),
        memberId: payload.dxn_member_id || (linkedCustomer ? linkedCustomer.dxn_member_id : null),
        isMember,
        total,
        pv: totalPv,
        orderAt: now
      });
      this.data.meta.counters.order += 1;
      const order = {
        id: this.data.meta.counters.order,
        client_uuid: clientUuid,
        order_number: orderNumberValue,
        type: "SALE",
        original_order_id: null,
        customer_id: resolvedCustomerId,
        customer_name: customerName,
        customer_phone: clean(payload.customer_phone || (linkedCustomer ? linkedCustomer.phone : ""), 40) || null,
        dxn_member_id: clean(payload.dxn_member_id, 40).toUpperCase() || null,
        is_member: isMember ? 1 : 0,
        subtotal,
        discount,
        total_amount: total,
        total_pv: totalPv,
        status: payment.due > 0 ? "CONFIRMED" : "PAID",
        payment_method: payment.payments[0]?.method || clean(payload.payment_method || "CASH", 24).toUpperCase() || "CASH",
        payment_status: payment.status,
        amount_paid: payment.paid,
        due_amount: payment.due,
        change_amount: payment.change,
        refunded_amount: 0,
        payments: payment.payments.map((entry) => {
          this.data.meta.counters.payment += 1;
          return { id: this.data.meta.counters.payment, ...entry, paid_at: now };
        }),
        refunds: [],
        note: payload.note ? multiline(payload.note, 500) : null,
        source: clean(payload.source || "web", 24) || "web",
        courier_provider: null,
        courier_consignment_id: null,
        courier_tracking_code: null,
        courier_status: null,
        courier_cod_amount: null,
        courier_created_at: null,
        created_at: now,
        updated_at: now,
        rev,
        items: lines.map(({ product, quantity, unitPrice, unitPv }) => ({
          product_id: int(product.id),
          sku: String(product.sku),
          name: String(product.name),
          quantity,
          unit_price: unitPrice,
          unit_pv: unitPv,
          line_total: round(unitPrice * quantity),
          line_pv: round(unitPv * quantity)
        }))
      };
      this.data.orders.push(order);
      for (const line of lines) {
        this.applyStockDelta(line.product.id, -line.quantity, "sale", order.id, true, allowOversell);
      }
      this.audit("created", "order", order.id, `${orderNumberValue} \xB7 ${total} \xB7 ${payment.status}`);
      this.save();
      return { order: this.mapOrder(order), duplicate: false };
    } catch (error3) {
      this.data.meta.rev = before.rev;
      this.data.meta.orderSeq = before.orderSeq;
      this.data.meta.orderDay = before.orderDay;
      this.data.meta.counters = before.counters;
      this.data.orders.length = before.ordersLen;
      this.data.movements.length = before.movementsLen;
      this.data.audit.length = before.auditLen;
      for (const snap of before.productSnapshots) {
        snap.row.stock_qty = snap.stock_qty;
        snap.row.updated_at = snap.updated_at;
        snap.row.rev = snap.rev;
      }
      if (before.customerIndex >= 0 && before.customerBefore) {
        this.data.customers[before.customerIndex] = before.customerBefore;
      } else {
        this.data.customers.length = before.customersLen;
      }
      throw error3;
    }
  }
  orderBalance(orderOrId) {
    const order = typeof orderOrId === "object" ? orderOrId : this.orderRow(orderOrId);
    if (!order) return { total: 0, paid: 0, due: 0, refunded: 0, refundable: 0 };
    this.normalizeOrderPayments(order);
    const total = money(order.total_amount);
    const paid = money(order.amount_paid);
    const refunded = money(order.refunded_amount);
    return {
      total,
      paid,
      due: money(Math.max(0, total - paid)),
      refunded,
      refundable: money(Math.max(0, paid - refunded))
    };
  }
  /** A human-readable, append-only history for one order. */
  orderTimeline(id) {
    const order = this.orderRow(id);
    if (!order) throw new ApiError("Order not found", 404, "not_found");
    this.normalizeOrderPayments(order);
    const events = [{
      at: order.created_at,
      kind: "created",
      label: `${order.order_number} created`,
      amount: money(order.total_amount)
    }];
    for (const payment of order.payments || []) {
      events.push({
        at: payment.paid_at,
        kind: "payment",
        label: `${payment.method} payment${payment.reference ? ` \xB7 ${payment.reference}` : ""}`,
        amount: money(payment.amount)
      });
    }
    for (const refund of order.refunds || []) {
      events.push({
        at: refund.refunded_at,
        kind: "refund",
        label: `Refund via ${refund.method}${refund.reason ? ` \xB7 ${refund.reason}` : ""}`,
        amount: -money(refund.amount)
      });
    }
    for (const row of this.data.orders) {
      if (int(row.original_order_id) !== int(order.id) || row.type !== "RETURN") continue;
      events.push({
        at: row.created_at,
        kind: "return",
        label: `Return ${row.order_number} restored stock`,
        amount: money(row.total_amount)
      });
    }
    for (const entry of this.data.audit) {
      if (entry.entity !== "order" || String(entry.entity_id) !== String(order.id)) continue;
      if (["created", "payment_recorded", "return_created"].includes(entry.action)) continue;
      events.push({
        at: entry.created_at,
        kind: "audit",
        label: entry.detail ? `${entry.action} \xB7 ${entry.detail}` : entry.action,
        amount: null
      });
    }
    return events.sort((a, b) => String(a.at || "").localeCompare(String(b.at || "")));
  }
  /** Flattened payment ledger used by cash reconciliation and PDF exports. */
  paymentLedger(from = "", to = "") {
    const rows = [];
    for (const order of this.data.orders) {
      this.normalizeOrderPayments(order);
      if (from && dateKey(order.created_at) < from) continue;
      if (to && dateKey(order.created_at) > to) continue;
      for (const payment of order.payments || []) {
        rows.push({
          id: int(payment.id),
          order_id: int(order.id),
          order_number: order.order_number,
          amount: money(payment.amount),
          method: String(payment.method || "CASH"),
          reference: payment.reference ?? null,
          customer_name: order.customer_name,
          paid_at: payment.paid_at || order.created_at
        });
      }
      for (const refund of order.refunds || []) {
        rows.push({
          id: int(refund.id),
          order_id: int(order.id),
          order_number: order.order_number,
          amount: -money(refund.amount),
          method: `REFUND \xB7 ${refund.method}`,
          reference: refund.reason ?? null,
          customer_name: order.customer_name,
          paid_at: refund.refunded_at || order.created_at
        });
      }
    }
    rows.sort((a, b) => String(b.paid_at).localeCompare(String(a.paid_at)));
    const byMethod = {};
    for (const row of rows) {
      byMethod[row.method] = round(money(byMethod[row.method] || 0) + money(row.amount));
    }
    return {
      payments: rows,
      count: rows.length,
      collected: round(rows.reduce((sum, row) => sum + Math.max(0, money(row.amount)), 0)),
      refunded: round(rows.reduce((sum, row) => sum + Math.max(0, -money(row.amount)), 0)),
      by_method: byMethod
    };
  }
  /**
   * Records money against an existing sale. Idempotent by client_uuid so the
   * outbox can retry after a dropped response without double-counting.
   */
  recordPayment(orderId, payload = {}) {
    const order = this.orderRow(orderId);
    if (!order) throw new ApiError("Order not found", 404, "not_found");
    if (order.type === "RETURN") throw new ApiError("Cannot record a payment against a return", 422, "invalid_order");
    if (order.status === "CANCELLED") throw new ApiError("This order was cancelled", 422, "order_cancelled");
    const clientUuid = clean(payload.client_uuid, 64);
    if (clientUuid) {
      for (const row of this.data.orders) {
        const found = (row.payments || []).find((entry) => entry.client_uuid === clientUuid);
        if (found) return { order: this.mapOrder(row), payment: found, duplicate: true };
      }
    }
    this.normalizeOrderPayments(order);
    const amount = money(payload.amount);
    if (amount <= 0) throw new ApiError("Payment amount must be greater than zero", 422, "validation_error");
    const method = clean(payload.method || "CASH", 24).toUpperCase() || "CASH";
    const methods = ["CASH", "CARD", "BKASH", "NAGAD", "BANK TRANSFER", "WALLET"];
    if (!methods.includes(method)) {
      throw new ApiError(`method must be one of: ${methods.join(", ")}`, 422, "validation_error");
    }
    const balance = this.orderBalance(order);
    if (amount > balance.due + 9e-3) {
      throw new ApiError(`Payment exceeds the ${balance.due.toFixed(2)} still due`, 422, "overpayment");
    }
    this.data.meta.counters.payment += 1;
    const payment = {
      id: this.data.meta.counters.payment,
      client_uuid: clientUuid || null,
      amount,
      method,
      reference: clean(payload.reference, 120) || null,
      note: clean(payload.note, 200) || null,
      paid_at: nowIso()
    };
    order.payments.push(payment);
    order.amount_paid = money(order.amount_paid + amount);
    order.due_amount = money(Math.max(0, money(order.total_amount) - order.amount_paid));
    order.change_amount = money(Math.max(0, order.amount_paid - money(order.total_amount)));
    order.payment_status = order.due_amount <= 0 ? "PAID" : "PARTIALLY_PAID";
    if (order.due_amount <= 0) order.status = "PAID";
    else if (order.status === "PAID") order.status = "CONFIRMED";
    order.updated_at = nowIso();
    order.rev = this.nextRev();
    this.audit("payment_recorded", "order", order.id, `${amount} via ${method}; ${order.due_amount} due`);
    this.save();
    return { order: this.mapOrder(order), payment, duplicate: false };
  }
  /**
   * A return is a new linked order with negative quantities, never an edit of
   * the original. That keeps the audit trail and every report honest.
   */
  createReturn(orderId, payload = {}) {
    const original = this.orderRow(orderId);
    if (!original) throw new ApiError("Order not found", 404, "not_found");
    if (original.type === "RETURN") throw new ApiError("A return cannot be returned again", 422, "invalid_order");
    if (original.status === "CANCELLED") throw new ApiError("This order was cancelled", 422, "order_cancelled");
    const clientUuid = clean(payload.client_uuid, 64);
    if (clientUuid) {
      const existing = this.data.orders.find((row) => row.type === "RETURN" && row.client_uuid === clientUuid);
      if (existing) {
        return { order: this.mapOrder(existing), original: this.mapOrder(original), duplicate: true };
      }
    }
    const requested = Array.isArray(payload.items) ? payload.items : [];
    if (!requested.length) throw new ApiError("Choose at least one item to return", 422, "validation_error");
    const alreadyReturned = /* @__PURE__ */ new Map();
    for (const row of this.data.orders) {
      if (row.type !== "RETURN" || int(row.original_order_id) !== int(original.id)) continue;
      for (const item of row.items || []) {
        const key = int(item.product_id);
        alreadyReturned.set(key, (alreadyReturned.get(key) || 0) + Math.abs(int(item.quantity)));
      }
    }
    const aggregated = /* @__PURE__ */ new Map();
    for (const item of requested) {
      const productId = int(item?.product_id);
      const quantity = Math.max(0, int(item?.quantity));
      if (!productId || quantity <= 0) continue;
      const sold = (original.items || []).find((line) => int(line.product_id) === productId);
      if (!sold) throw new ApiError(`Product ${productId} is not on this order`, 422, "invalid_item");
      const current = aggregated.get(productId);
      if (current) current.quantity += quantity;
      else aggregated.set(productId, { sold, quantity });
    }
    if (!aggregated.size) throw new ApiError("No valid return items were supplied", 422, "validation_error");
    const resolved = [];
    for (const [productId, entry] of aggregated) {
      const remaining = int(entry.sold.quantity) - (alreadyReturned.get(productId) || 0);
      if (entry.quantity > remaining) {
        throw new ApiError(`Cannot return ${entry.quantity} of "${entry.sold.name}" \u2014 only ${remaining} remain returnable`, 422, "invalid_quantity");
      }
      resolved.push(entry);
    }
    const balance = this.orderBalance(original);
    const goodsValue = money(resolved.reduce((sum, line) => sum + money(line.sold.unit_price) * line.quantity, 0));
    const refundAmount = money(Math.min(goodsValue, balance.refundable));
    const returnPv = money(resolved.reduce((sum, line) => sum + money(line.sold.unit_pv) * line.quantity, 0));
    const now = nowIso();
    const rev = this.nextRev();
    const orderNumberValue = this.nextOrderNumber();
    const refundMethod = clean(payload.refund_method || "CASH", 24).toUpperCase() || "CASH";
    const reason = multiline(payload.reason, 300) || null;
    this.data.meta.counters.order += 1;
    const returnOrder = {
      id: this.data.meta.counters.order,
      client_uuid: clientUuid || null,
      order_number: orderNumberValue,
      type: "RETURN",
      original_order_id: int(original.id),
      customer_id: original.customer_id ?? null,
      customer_name: original.customer_name,
      customer_phone: original.customer_phone ?? null,
      dxn_member_id: original.dxn_member_id ?? null,
      is_member: int(original.is_member),
      subtotal: money(-goodsValue),
      discount: 0,
      total_amount: money(-refundAmount),
      total_pv: money(-returnPv),
      status: "REFUNDED",
      payment_method: refundMethod,
      payment_status: "REFUNDED",
      amount_paid: 0,
      due_amount: 0,
      change_amount: 0,
      refunded_amount: 0,
      payments: [],
      refunds: [],
      note: reason,
      source: clean(payload.source || "web", 24) || "web",
      courier_provider: null,
      courier_consignment_id: null,
      courier_tracking_code: null,
      courier_status: null,
      courier_cod_amount: null,
      courier_created_at: null,
      created_at: now,
      updated_at: now,
      rev,
      items: resolved.map(({ sold, quantity }) => ({
        product_id: int(sold.product_id),
        sku: String(sold.sku ?? ""),
        name: String(sold.name ?? ""),
        quantity: -quantity,
        unit_price: money(sold.unit_price),
        unit_pv: money(sold.unit_pv),
        line_total: money(-money(sold.unit_price) * quantity),
        line_pv: money(-money(sold.unit_pv) * quantity)
      }))
    };
    this.data.orders.push(returnOrder);
    for (const line of resolved) {
      this.applyStockDelta(line.sold.product_id, line.quantity, "return", returnOrder.id);
    }
    if (refundAmount > 0) {
      original.refunds ||= [];
      original.refunds.push({
        id: original.refunds.length + 1,
        client_uuid: clientUuid || null,
        amount: refundAmount,
        method: refundMethod,
        reason,
        return_order_id: returnOrder.id,
        refunded_at: now
      });
      original.refunded_amount = money(money(original.refunded_amount) + refundAmount);
    }
    original.updated_at = now;
    original.rev = this.nextRev();
    this.adjustCustomerTotals(original.customer_id, {
      orders: 0,
      spent: -refundAmount,
      pv: -returnPv
    });
    this.audit("return_created", "order", original.id, `${orderNumberValue} \xB7 ${refundAmount} refunded \xB7 ${reason || "no reason"}`);
    this.save();
    return { order: this.mapOrder(returnOrder), original: this.mapOrder(original), duplicate: false };
  }
  markPaid(orderId) {
    const order = this.orderRow(orderId);
    if (!order) throw new ApiError("Order not found", 404, "not_found");
    this.normalizeOrderPayments(order);
    const balance = this.orderBalance(order);
    if (balance.due > 0) {
      this.data.meta.counters.payment += 1;
      order.payments.push({
        id: this.data.meta.counters.payment,
        client_uuid: null,
        amount: balance.due,
        method: "CASH",
        reference: "Marked paid by staff",
        note: null,
        paid_at: nowIso()
      });
      order.amount_paid = money(order.amount_paid + balance.due);
    }
    order.due_amount = 0;
    order.change_amount = money(Math.max(0, money(order.amount_paid) - money(order.total_amount)));
    order.payment_status = "PAID";
    if (String(order.status) !== "CANCELLED") order.status = "PAID";
    order.updated_at = nowIso();
    order.rev = this.nextRev();
    this.audit("status_changed", "order", order.id, "payment confirmed");
    this.save();
    return this.mapOrder(order);
  }
  productRowBySku(sku) {
    const target = String(sku).toUpperCase();
    return this.data.products.find((product) => String(product.sku).toUpperCase() === target) || null;
  }
  updateOrderStatus(id, status) {
    const order = this.orderRow(id);
    if (!order) throw new ApiError("Order not found", 404, "not_found");
    if (order.type === "RETURN") throw new ApiError("A return is already final", 422, "invalid_order");
    const allowed = ["PENDING", "CONFIRMED", "PACKED", "DISPATCHED", "OUT_FOR_DELIVERY", "DELIVERED", "PAID", "CANCELLED"];
    const next = String(status || "").toUpperCase();
    if (!allowed.includes(next)) {
      throw new ApiError(`status must be one of: ${allowed.join(", ")}`, 422, "validation_error");
    }
    if (next === "PAID") return this.markPaid(id);
    if (order.status === next) return this.mapOrder(order);
    const previousStatus = order.status;
    const wasCancelled = order.status === "CANCELLED";
    const willCancel = next === "CANCELLED";
    const rev = this.nextRev();
    if (!wasCancelled && willCancel) {
      for (const item of order.items || []) {
        const product = this.productRow(item.product_id);
        if (product) {
          product.stock_qty = int(product.stock_qty) + int(item.quantity);
          product.updated_at = nowIso();
          product.rev = rev;
          this.recordMovement(product.id, int(item.quantity), "order_cancelled", order.id, rev);
        }
      }
      this.adjustCustomerTotals(order.customer_id, {
        orders: -1,
        spent: -money(order.total_amount),
        pv: -money(order.total_pv)
      });
    }
    if (wasCancelled && !willCancel) {
      for (const item of order.items || []) {
        const product = this.productRow(item.product_id);
        if (!product || int(product.stock_qty) < int(item.quantity)) {
          throw new ApiError(
            `Cannot reopen order: "${item.name}" has only ${product?.stock_qty ?? 0} in stock`,
            409,
            "insufficient_stock"
          );
        }
      }
      for (const item of order.items || []) {
        this.applyStockDelta(item.product_id, -int(item.quantity), "order_reopened", order.id);
      }
      this.adjustCustomerTotals(order.customer_id, {
        orders: 1,
        spent: money(order.total_amount),
        pv: money(order.total_pv)
      });
    }
    order.status = next;
    order.updated_at = nowIso();
    order.rev = rev;
    this.audit("status_changed", "order", order.id, `${previousStatus} -> ${next}`);
    this.save();
    return this.mapOrder(order);
  }
  // ── Analytics ─────────────────────────────────────────────────────────────
  dashboard() {
    const live = this.data.orders.filter((order) => order.status !== "CANCELLED");
    const today = dateKey(/* @__PURE__ */ new Date());
    const todayOrders = live.filter((order) => dateKey(order.created_at) === today);
    const activeProducts = this.data.products.filter((product) => int(product.is_active ?? 1) === 1);
    const threshold = int(this.setting("low_stock_threshold", "6"), 6);
    const lowStock = activeProducts.filter((product) => int(product.stock_qty) <= Math.max(int(product.low_stock_at, 5), threshold)).map((product) => this.mapProduct(product)).sort((a, b) => a.stock_qty - b.stock_qty);
    const productMap = new Map(this.data.products.map((product) => [int(product.id), product]));
    const totals = /* @__PURE__ */ new Map();
    for (const order of live) {
      for (const item of order.items || []) {
        const key = int(item.product_id) || item.name;
        const entry = totals.get(key) || {
          product_id: int(item.product_id),
          name: item.name,
          category: productMap.get(int(item.product_id))?.category || "Other",
          quantity: 0,
          revenue: 0
        };
        entry.quantity += int(item.quantity);
        entry.revenue += money(item.line_total);
        totals.set(key, entry);
      }
    }
    const topProducts = [...totals.values()].sort((a, b) => b.quantity - a.quantity).slice(0, 6).map((entry) => ({ ...entry, revenue: money(entry.revenue) }));
    const series = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = /* @__PURE__ */ new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() - i);
      const key = dateKey(date);
      const dayOrders = live.filter((order) => dateKey(order.created_at) === key);
      series.push({
        day: key,
        orders: dayOrders.length,
        revenue: money(dayOrders.reduce((sum, order) => sum + money(order.total_amount), 0)),
        pv: money(dayOrders.reduce((sum, order) => sum + money(order.total_pv), 0))
      });
    }
    const revenue = money(live.reduce((sum, order) => sum + money(order.total_amount), 0));
    const totalPv = money(live.reduce((sum, order) => sum + money(order.total_pv), 0));
    return {
      total_orders: live.length,
      total_revenue: revenue,
      total_pv: totalPv,
      average_order: live.length ? money(revenue / live.length) : 0,
      today_orders: todayOrders.length,
      today_revenue: money(todayOrders.reduce((sum, order) => sum + money(order.total_amount), 0)),
      today_pv: money(todayOrders.reduce((sum, order) => sum + money(order.total_pv), 0)),
      total_products: activeProducts.length,
      stock_units: activeProducts.reduce((sum, product) => sum + int(product.stock_qty), 0),
      stock_value: money(activeProducts.reduce((sum, product) => sum + int(product.stock_qty) * money(product.member_price), 0)),
      low_stock_count: lowStock.length,
      low_stock_products: lowStock.slice(0, 10),
      top_products: topProducts,
      recent_orders: this.orders({ limit: 6 }),
      sales_by_day: series,
      currency: this.setting("currency", "BDT")
    };
  }
  salesReport(from, to) {
    const start = from || dateKey(new Date(Date.now() - 29 * 864e5));
    const end = to || dateKey(/* @__PURE__ */ new Date());
    const rows = this.data.orders.filter((order) => {
      const key = dateKey(order.created_at);
      return order.status !== "CANCELLED" && key >= start && key <= end;
    });
    const productMap = new Map(this.data.products.map((product) => [int(product.id), product]));
    const byPayment = /* @__PURE__ */ new Map();
    const byCategory = /* @__PURE__ */ new Map();
    const byProduct = /* @__PURE__ */ new Map();
    const byCustomer = /* @__PURE__ */ new Map();
    for (const order of rows) {
      const payment = order.payment_method || "CASH";
      const paymentEntry = byPayment.get(payment) || { payment_method: payment, orders: 0, revenue: 0 };
      paymentEntry.orders += 1;
      paymentEntry.revenue += money(order.total_amount);
      byPayment.set(payment, paymentEntry);
      const customerKey = order.customer_id || order.customer_name;
      const customerEntry = byCustomer.get(customerKey) || {
        customer_id: order.customer_id,
        name: order.customer_name,
        phone: order.customer_phone,
        orders: 0,
        revenue: 0
      };
      customerEntry.orders += 1;
      customerEntry.revenue += money(order.total_amount);
      byCustomer.set(customerKey, customerEntry);
      for (const item of order.items || []) {
        const category = productMap.get(int(item.product_id))?.category || "Other";
        const categoryEntry = byCategory.get(category) || { category, quantity: 0, revenue: 0 };
        categoryEntry.quantity += int(item.quantity);
        categoryEntry.revenue += money(item.line_total);
        byCategory.set(category, categoryEntry);
        const productEntry = byProduct.get(item.product_id || item.name) || {
          product_id: item.product_id,
          name: item.name,
          quantity: 0,
          revenue: 0
        };
        productEntry.quantity += int(item.quantity);
        productEntry.revenue += money(item.line_total);
        byProduct.set(item.product_id || item.name, productEntry);
      }
    }
    const days = [];
    const cursor = /* @__PURE__ */ new Date(`${start}T12:00:00`);
    const last = /* @__PURE__ */ new Date(`${end}T12:00:00`);
    let guard = 0;
    while (cursor <= last && guard < 400) {
      const key = dateKey(cursor);
      const dayOrders = rows.filter((order) => dateKey(order.created_at) === key);
      days.push({
        day: key,
        orders: dayOrders.length,
        revenue: money(dayOrders.reduce((sum, order) => sum + money(order.total_amount), 0)),
        pv: money(dayOrders.reduce((sum, order) => sum + money(order.total_pv), 0))
      });
      cursor.setDate(cursor.getDate() + 1);
      guard += 1;
    }
    const revenue = money(rows.reduce((sum, order) => sum + money(order.total_amount), 0));
    const totalPv = money(rows.reduce((sum, order) => sum + money(order.total_pv), 0));
    return {
      from: start,
      to: end,
      totals: {
        orders: rows.length,
        revenue,
        pv: totalPv,
        average_order: rows.length ? money(revenue / rows.length) : 0,
        units: [...byProduct.values()].reduce((sum, entry) => sum + entry.quantity, 0)
      },
      days,
      by_payment: [...byPayment.values()].sort((a, b) => b.revenue - a.revenue).map((entry) => ({ ...entry, revenue: money(entry.revenue) })),
      by_category: [...byCategory.values()].sort((a, b) => b.revenue - a.revenue).map((entry) => ({ ...entry, revenue: money(entry.revenue) })),
      top_products: [...byProduct.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 10).map((entry) => ({ ...entry, revenue: money(entry.revenue) })),
      top_customers: [...byCustomer.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 10).map((entry) => ({ ...entry, revenue: money(entry.revenue) })),
      currency: this.setting("currency", "BDT")
    };
  }
  // ── Sync & service ────────────────────────────────────────────────────────
  sync(since, options = {}) {
    const opts = typeof options === "boolean" ? { isAdmin: options } : options || {};
    const isAdmin = Boolean(opts.isAdmin);
    const isStaff = isAdmin || Boolean(opts.isStaff);
    const serverRev = this.currentRev();
    const products = this.data.products.filter((product) => int(product.rev, 0) > since).map((product) => this.mapProduct(product));
    let orders = [];
    let customers = [];
    let expenses = [];
    let staff = [];
    let audit = [];
    let settings = null;
    let truncated = false;
    if (isStaff) {
      const changedOrders = this.data.orders.filter((order) => int(order.rev, 0) > since).sort((a, b) => int(a.rev) - int(b.rev));
      truncated = changedOrders.length > 500;
      orders = changedOrders.slice(0, 500).map((order) => this.mapOrder(order));
      customers = this.data.customers.filter((customer) => int(customer.rev, 0) > since).map((customer) => this.mapCustomer(customer));
      expenses = this.data.expenses.filter((row) => int(row.rev, 0) > since).map((row) => this.mapExpense(row));
      if (this.settingsRev() > since) {
        settings = isAdmin ? { ...this.settings(), ...this.publicSettings() } : this.publicSettings();
      }
    }
    if (isAdmin) {
      staff = this.data.staff.filter((row) => int(row.rev, 0) > since).map((row) => this.mapStaff(row));
      audit = this.data.audit.slice(-300);
    }
    return {
      server_rev: serverRev,
      since,
      scope: isAdmin ? "admin" : isStaff ? "staff" : "public",
      products,
      orders,
      customers,
      expenses,
      staff,
      audit,
      settings,
      truncated,
      next_since: truncated ? int(orders.at(-1)?.rev, since) : serverRev,
      server_time: nowIso()
    };
  }
  health() {
    let writable = true;
    if (!this.d1 && this.dataDir) {
      try {
        fs_default.accessSync(this.dataDir, fs_default.constants.W_OK);
      } catch {
        writable = false;
      }
    }
    const dbOk = writable && !this.lastSaveError;
    return {
      status: dbOk ? "ok" : "degraded",
      version: APP_VERSION,
      driver: "json",
      installed: true,
      server_time: nowIso(),
      started_at: new Date(this.startedAt).toISOString(),
      uptime_seconds: Math.round(process.uptime()),
      node: process.version,
      database: {
        ok: dbOk,
        error: this.lastSaveError || (writable ? null : "data directory is not writable"),
        last_save_at: this.lastSaveAt ? new Date(this.lastSaveAt).toISOString() : null,
        writable,
        counts: {
          products: this.data.products.length,
          orders: this.data.orders.length,
          customers: this.data.customers.length,
          expenses: this.data.expenses.length,
          staff: this.data.staff.length,
          payments: this.data.orders.reduce((sum, order) => sum + (order.payments?.length || 0), 0)
        }
      },
      server_rev: this.currentRev()
    };
  }
  config() {
    return {
      branch: this.publicSettings(),
      version: APP_VERSION,
      features: {
        public_orders: this.setting("allow_public_orders", "1") === "1",
        sync: true,
        receipts: true,
        courier: Boolean(this.setting("steadfast_api_key", ""))
      },
      server_time: nowIso(),
      server_rev: this.currentRev()
    };
  }
  courierSettings() {
    return {
      base_url: this.setting("steadfast_base_url", DEFAULT_SETTINGS.steadfast_base_url),
      api_key: this.setting("steadfast_api_key", ""),
      secret_key: this.setting("steadfast_secret_key", ""),
      webhook_token: this.setting("steadfast_webhook_token", ""),
      configured: Boolean(this.setting("steadfast_api_key", ""))
    };
  }
  saveCourierSettings(input) {
    const mapping = {
      base_url: "steadfast_base_url",
      api_key: "steadfast_api_key",
      secret_key: "steadfast_secret_key",
      webhook_token: "steadfast_webhook_token"
    };
    for (const [field, key] of Object.entries(mapping)) {
      if (input[field] !== void 0) this.putSetting(key, clean(input[field], 255));
    }
    this.audit("settings_updated", "courier");
    this.save();
    return this.courierSettings();
  }
  saveSettings(input) {
    const writable = [
      "branch_name",
      "whatsapp_number",
      "currency",
      "low_stock_threshold",
      "receipt_footer",
      "business_address",
      "business_phone",
      "allow_public_orders",
      "steadfast_base_url",
      "steadfast_api_key",
      "steadfast_secret_key",
      "steadfast_webhook_token"
    ];
    let changed = 0;
    for (const key of writable) {
      if (!(key in input)) continue;
      let value = input[key];
      if (typeof value === "boolean") value = value ? "1" : "0";
      this.putSetting(key, clean(value, 600));
      changed += 1;
    }
    if (!changed) throw new ApiError("No writable settings were supplied", 422, "validation_error");
    this.audit("settings_updated", "settings", null, "shop profile");
    this.save();
    return { settings: { ...this.settings(), ...this.publicSettings() }, public: this.publicSettings() };
  }
  seedDemoOrders() {
    const products = this.data.products.filter((product) => int(product.is_active) === 1);
    if (!products.length) return { created: 0 };
    const names = [
      ["Rafiqul Islam", "01711223344", "DXN-10021", 1],
      ["Nusrat Jahan", "01822334455", "", 0],
      ["Shahin Alam", "01933445566", "DXN-10442", 1],
      ["Marium Akter", "01644556677", "", 0],
      ["Abdul Karim", "01555667788", "DXN-10781", 1],
      ["Farhana Yesmin", "01766778899", "", 0]
    ];
    let created = 0;
    for (let day = 13; day >= 0; day -= 1) {
      const count3 = 1 + day * 7 % 3;
      for (let index = 0; index < count3; index += 1) {
        const [name, phone, member, isMember] = names[(day + index) % names.length];
        const picks = [
          products[(day * 3 + index) % products.length],
          products[(day * 5 + index + 2) % products.length]
        ];
        const items = picks.map((product, itemIndex) => ({
          product_id: product.id,
          product_sku: product.sku,
          quantity: 1 + (day + index + itemIndex) % 3
        }));
        const createdAt = /* @__PURE__ */ new Date();
        createdAt.setDate(createdAt.getDate() - day);
        createdAt.setHours(10 + index * 2, 15 + day * 5 % 40, 0, 0);
        const order = this.createOrder({
          client_uuid: `demo-${day}-${index}-${uuid().slice(0, 8)}`,
          customer_name: name,
          customer_phone: phone,
          dxn_member_id: member,
          is_member: isMember,
          payment_method: ["CASH", "BKASH", "CASH", "NAGAD"][(day + index) % 4],
          discount: index === 0 && day % 4 === 0 ? 50 : 0,
          note: "",
          source: "demo",
          allow_oversell: 1,
          items
        }, { isAdmin: true, canOversell: true });
        const row = this.orderRow(order.order.id);
        if (row) {
          row.created_at = createdAt.toISOString();
          row.updated_at = row.created_at;
        }
        created += 1;
      }
    }
    for (const product of this.data.products) {
      product.stock_qty = Math.max(product.stock_qty, 18 + product.id % 40);
    }
    this.save();
    return { created };
  }
};

// ../server/lib/api.js
import { AsyncLocalStorage } from "node:async_hooks";

// ../server/lib/courier.js
var DEFAULT_BASE = "https://portal.packzy.com/api/v1";
var REQUEST_TIMEOUT_MS = 2e4;
function createCourier(db2) {
  const apiKey = /* @__PURE__ */ __name(() => String(db2.setting("steadfast_api_key", "") || ""), "apiKey");
  const secretKey = /* @__PURE__ */ __name(() => String(db2.setting("steadfast_secret_key", "") || ""), "secretKey");
  const baseUrl = /* @__PURE__ */ __name(() => String(db2.setting("steadfast_base_url", DEFAULT_BASE) || DEFAULT_BASE).replace(/\/+$/, ""), "baseUrl");
  const webhookToken = /* @__PURE__ */ __name(() => String(db2.setting("steadfast_webhook_token", "") || "") || apiKey(), "webhookToken");
  function configured() {
    return apiKey() !== "" && secretKey() !== "";
  }
  __name(configured, "configured");
  async function request(method, path3, payload = null) {
    if (!configured()) {
      throw new ApiError("SteadFast is not configured. Add API credentials in Settings.", 422, "courier_not_configured");
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let response;
    try {
      response = await fetch(`${baseUrl()}${path3}`, {
        method,
        headers: {
          "Api-Key": apiKey(),
          "Secret-Key": secretKey(),
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: payload === null ? void 0 : JSON.stringify(payload),
        signal: controller.signal
      });
    } catch (error3) {
      if (error3?.name === "AbortError") {
        throw new ApiError("SteadFast took too long to answer", 504, "courier_timeout");
      }
      throw new ApiError("Could not reach SteadFast", 502, "courier_error");
    } finally {
      clearTimeout(timer);
    }
    const text = await response.text();
    let body = null;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = { raw: text.slice(0, 500) };
    }
    if (!response.ok) {
      const detail = body?.message || body?.error || `HTTP ${response.status}`;
      throw new ApiError(`SteadFast: ${clean(detail, 240)}`, 502, "courier_error");
    }
    return body ?? {};
  }
  __name(request, "request");
  return {
    settings() {
      const secret = secretKey();
      return {
        base_url: baseUrl(),
        api_key: apiKey(),
        secret_key: secret ? `\u2022\u2022\u2022\u2022${secret.slice(-4)}` : "",
        webhook_token: webhookToken(),
        configured: configured()
      };
    },
    saveSettings(payload) {
      const fields = {
        base_url: "steadfast_base_url",
        api_key: "steadfast_api_key",
        secret_key: "steadfast_secret_key",
        webhook_token: "steadfast_webhook_token"
      };
      const updated = [];
      for (const [input, setting] of Object.entries(fields)) {
        if (!(input in payload)) continue;
        const value = clean(payload[input], 500);
        if (value === "") continue;
        if (input === "secret_key" && value.startsWith("\u2022\u2022\u2022\u2022")) continue;
        db2.putSetting(setting, value);
        updated.push(input);
      }
      if (updated.length === 0) {
        throw new ApiError("No settings were supplied", 422, "validation_error");
      }
      db2.audit("courier_settings_updated", "settings", null, updated.join(","));
      db2.save();
      return updated;
    },
    balance: /* @__PURE__ */ __name(() => request("GET", "/get_balance"), "balance"),
    createOrder: /* @__PURE__ */ __name((payload) => request("POST", "/create_order", payload), "createOrder"),
    statusByCid: /* @__PURE__ */ __name((id) => request("GET", `/status_by_cid/${encodeURIComponent(id)}`), "statusByCid"),
    createReturn: /* @__PURE__ */ __name((payload) => request("POST", "/create_return_request", payload), "createReturn"),
    returns: /* @__PURE__ */ __name(() => request("GET", "/get_return_requests"), "returns"),
    webhookToken,
    /** Map a SteadFast status string onto a Stockpoint order status. */
    mapOrderStatus(status) {
      const value = String(status || "").toLowerCase().trim();
      if (["delivered", "delivered_approval_pending", "partial_delivered", "partial_delivered_approval_pending"].includes(value)) {
        return "DELIVERED";
      }
      if (["cancelled", "cancelled_approval_pending"].includes(value)) return "CANCELLED";
      return null;
    }
  };
}
__name(createCourier, "createCourier");

// ../server/lib/security.js
import crypto2 from "node:crypto";
function clientIp(req, trustProxy = false) {
  if (trustProxy) {
    const forwarded = req.headers["x-forwarded-for"];
    if (forwarded) {
      const first = String(forwarded).split(",")[0].trim();
      if (first) return first.slice(0, 64);
    }
  }
  return String(req.socket?.remoteAddress || "unknown").slice(0, 64);
}
__name(clientIp, "clientIp");
function requestId(req) {
  const supplied = String(req.headers["x-request-id"] || "");
  if (/^[A-Za-z0-9._-]{8,64}$/.test(supplied)) return supplied;
  return crypto2.randomUUID();
}
__name(requestId, "requestId");
var RateLimiter = class {
  static {
    __name(this, "RateLimiter");
  }
  constructor({ limit, windowMs, maxKeys = 2e4 }) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.maxKeys = maxKeys;
    this.hits = /* @__PURE__ */ new Map();
  }
  consume(key) {
    const now = Date.now();
    if (this.hits.size > this.maxKeys) this.prune(now);
    let entry = this.hits.get(key);
    if (!entry || now - entry.firstAt >= this.windowMs) {
      entry = { count: 0, firstAt: now };
      this.hits.set(key, entry);
    }
    entry.count += 1;
    if (entry.count <= this.limit) return { ok: true, remaining: this.limit - entry.count };
    return {
      ok: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((this.windowMs - (now - entry.firstAt)) / 1e3))
    };
  }
  prune(now = Date.now()) {
    for (const [key, entry] of this.hits) {
      if (now - entry.firstAt >= this.windowMs) this.hits.delete(key);
    }
  }
};
function originHost(origin) {
  try {
    return new URL(origin).host;
  } catch {
    return "";
  }
}
__name(originHost, "originHost");
function matches(origin, pattern) {
  if (pattern === "*") return true;
  if (pattern === origin) return true;
  if (pattern.includes("*")) {
    const [scheme, host] = pattern.split("://");
    const target = originHost(origin);
    if (!target || !host) return false;
    const prefix = `${scheme}://`;
    if (!origin.startsWith(prefix)) return false;
    const suffix = host.replace(/^\*\./, "");
    return target === suffix || target.endsWith(`.${suffix}`);
  }
  return false;
}
__name(matches, "matches");
function corsHeaders(req, allowedOrigins = []) {
  const origin = req.headers.origin;
  if (!origin) return {};
  const sameOrigin = originHost(origin) && originHost(origin) === String(req.headers.host || "");
  if (!sameOrigin && !allowedOrigins.some((pattern) => matches(origin, pattern))) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Api-Key, X-Request-Id",
    "Access-Control-Expose-Headers": "X-Request-Id, Retry-After",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}
__name(corsHeaders, "corsHeaders");
function securityHeaders(req) {
  const https = req.socket?.encrypted === true || String(req.headers["x-forwarded-proto"] || "").toLowerCase() === "https";
  const headers = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'"
  };
  if (https) headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  return headers;
}
__name(securityHeaders, "securityHeaders");

// ../server/lib/api.js
var MAX_BODY = 2 * 1024 * 1024;
var ROLE_RANK = { VIEWER: 1, CASHIER: 2, MANAGER: 3, ADMIN: 4 };
var ROLE_LABELS = {
  1: "viewers",
  2: "cashiers",
  3: "managers",
  4: "administrators"
};
function send2(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  });
  res.end(body);
}
__name(send2, "send");
function ok(res, payload = {}, status = 200) {
  send2(res, status, { success: true, ...payload });
}
__name(ok, "ok");
function fail(res, error3) {
  const status = error3 instanceof ApiError ? error3.status : 500;
  const code = error3 instanceof ApiError ? error3.code : "server_error";
  const message = error3 instanceof ApiError ? error3.message : "The shop server hit an unexpected error.";
  if (!(error3 instanceof ApiError)) console.error(error3);
  send2(res, status, {
    success: false,
    message,
    error: { code, message, details: error3?.details ?? null }
  });
}
__name(fail, "fail");
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let settled = false;
    const chunks = [];
    const finish = /* @__PURE__ */ __name((fn, value) => {
      if (settled) return;
      settled = true;
      fn(value);
    }, "finish");
    req.on("data", (chunk) => {
      if (settled) return;
      size += chunk.length;
      if (size > MAX_BODY) {
        chunks.length = 0;
        finish(reject, new ApiError("Request body is too large", 413, "payload_too_large"));
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (settled) return;
      if (!chunks.length) {
        finish(resolve, {});
        return;
      }
      try {
        finish(resolve, JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        finish(reject, new ApiError("Request body must be valid JSON", 400, "invalid_json"));
      }
    });
    req.on("error", (error3) => finish(reject, error3));
  });
}
__name(readBody, "readBody");
function bearer(req) {
  const header = String(req.headers.authorization || "");
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}
__name(bearer, "bearer");
function requestAuth(req, url, db2) {
  const token = bearer(req) || clean(req.headers["x-api-key"], 200);
  if (!token) {
    return { isAdmin: false, isStaff: false, isCustomer: false, role: "", rank: 0, customerId: null, token: "" };
  }
  if (db2.isAdminKey(token)) {
    return {
      isAdmin: true,
      isStaff: true,
      isCustomer: false,
      role: "ADMIN",
      rank: 4,
      customerId: null,
      token,
      viaKey: true
    };
  }
  const session = db2.verifyToken(token);
  if (!session) {
    return { isAdmin: false, isStaff: false, isCustomer: false, role: "", rank: 0, token, viaKey: false };
  }
  if (String(session.role).toLowerCase() === "customer") {
    return {
      isAdmin: false,
      isStaff: false,
      isCustomer: true,
      role: "CUSTOMER",
      rank: 0,
      customerId: int(session.customer_id),
      token,
      viaKey: false
    };
  }
  const role = String(session.role || "CASHIER").toUpperCase();
  const rank = ROLE_RANK[role] || 0;
  return {
    isAdmin: rank >= 4,
    isStaff: rank >= 1,
    isCustomer: false,
    role,
    rank,
    staffId: int(session.staff_id),
    customerId: null,
    token,
    viaKey: false
  };
}
__name(requestAuth, "requestAuth");
function requireRank(auth, minimum, action = "do that") {
  const rank = Math.max(int(auth?.rank, 0), auth?.isAdmin ? 4 : 0);
  if (!rank) throw new ApiError("Sign in with your shop PIN or staff PIN to do that", 401, "unauthorized");
  if (rank < minimum) {
    throw new ApiError(
      `Your role cannot ${action}. Ask the owner for ${ROLE_LABELS[minimum] || "a higher role"} access.`,
      403,
      "forbidden"
    );
  }
}
__name(requireRank, "requireRank");
function requireAdmin(auth) {
  requireRank(auth, 4, "change shop security settings");
}
__name(requireAdmin, "requireAdmin");
function auditActor(auth, db2) {
  if (auth.viaKey) return { actor: "api-key", role: "ADMIN" };
  if (auth.staffId) {
    const staff = db2.listStaff().find((row) => int(row.id) === int(auth.staffId));
    if (staff) return { actor: staff.name, role: staff.role };
  }
  if (auth.isCustomer) return { actor: `customer:${auth.customerId}`, role: "CUSTOMER" };
  if (auth.role) return { actor: auth.role, role: auth.role };
  return { actor: "system", role: "SYSTEM" };
}
__name(auditActor, "auditActor");
function receiptText(db2, order) {
  const settings = db2.publicSettings();
  const currency = settings.currency || "BDT";
  const sep = "-".repeat(32);
  const lines = [];
  lines.push(String(settings.branch_name || "Mohammadpur Stock Point").toUpperCase());
  if (settings.business_address) lines.push(String(settings.business_address));
  if (settings.business_phone) lines.push(`Tel: ${settings.business_phone}`);
  lines.push(sep);
  lines.push(`Order   : ${order.order_number}`);
  lines.push(`Date    : ${order.created_at}`);
  lines.push(`Customer: ${order.customer_name}`);
  if (order.dxn_member_id) lines.push(`Member  : ${order.dxn_member_id}`);
  lines.push(`Payment : ${order.payment_method}`);
  lines.push(sep);
  for (const item of order.items || []) {
    lines.push(`${String(item.name).slice(0, 22).padEnd(22)} x${item.quantity}`);
    lines.push(`  @ ${Number(item.unit_price).toFixed(2)} = ${Number(item.line_total).toFixed(2)}`);
  }
  lines.push(sep);
  if (money(order.discount) > 0) {
    lines.push(`Subtotal: ${Number(order.subtotal).toFixed(2)}`);
    lines.push(`Discount: -${Number(order.discount).toFixed(2)}`);
  }
  lines.push(`TOTAL   : ${Number(order.total_amount).toFixed(2)} ${currency}`);
  lines.push(`PV      : ${Number(order.total_pv).toFixed(2)}`);
  lines.push(sep);
  if (settings.receipt_footer) lines.push(String(settings.receipt_footer));
  return lines.join("\n");
}
__name(receiptText, "receiptText");
function createApi({ db: db2, options = {} }) {
  const allowedOrigins = options.allowedOrigins || [];
  const limiter = options.rateLimiter || null;
  const trustProxy = options.trustProxy === true;
  const courier = createCourier(db2);
  const auditStore = new AsyncLocalStorage();
  db2.setAuditContextProvider(() => auditStore.getStore() || null);
  const loginAttempts = /* @__PURE__ */ new Map();
  const LOGIN_LIMIT = 10;
  const LOGIN_WINDOW_MS = 15 * 60 * 1e3;
  function loginRate(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) {
      loginAttempts.set(ip, { count: 0, firstAt: now });
      return { ok: true };
    }
    if (entry.count >= LOGIN_LIMIT) {
      const retryAfter = Math.max(1, Math.ceil((LOGIN_WINDOW_MS - (now - entry.firstAt)) / 1e3));
      return { ok: false, retryAfter };
    }
    return { ok: true };
  }
  __name(loginRate, "loginRate");
  return /* @__PURE__ */ __name(async function handleApi2(req, res, url) {
    res.setHeader("X-Request-Id", requestId(req));
    const cors = corsHeaders(req, allowedOrigins);
    for (const [name, value] of Object.entries(cors)) res.setHeader(name, value);
    for (const [name, value] of Object.entries(securityHeaders(req))) res.setHeader(name, value);
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    const path3 = url.pathname.replace(/\/+$/, "") || "/api/v1";
    return auditStore.run({ actor: "system", role: "SYSTEM" }, async () => {
      try {
        const origin = req.headers.origin;
        if (origin && !cors["Access-Control-Allow-Origin"] && req.method !== "GET" && req.method !== "HEAD") {
          throw new ApiError("This origin is not allowed to call the shop API", 403, "origin_not_allowed");
        }
        const ip = clientIp(req, trustProxy);
        if (limiter && path3 !== "/api/v1/courier/webhook") {
          const rate = limiter.consume(ip);
          if (!rate.ok) {
            res.setHeader("Retry-After", String(rate.retryAfter));
            throw new ApiError(
              `Too many requests. Try again in ${rate.retryAfter} seconds.`,
              429,
              "rate_limited"
            );
          }
        }
        const auth = requestAuth(req, url, db2);
        db2.setAuditContext(auditActor(auth, db2));
        const body = ["POST", "PUT", "PATCH"].includes(req.method) ? await readBody(req) : {};
        if (req.method === "GET" && path3 === "/api/v1/health") {
          ok(res, db2.health());
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/config") {
          ok(res, db2.config());
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1") {
          ok(res, {
            name: "Mohammadpur Stock Point API",
            version: "3.4.0",
            endpoints: [
              "/health",
              "/config",
              "/products",
              "/orders",
              "/payments",
              "/returns",
              "/expenses",
              "/staff",
              "/audit",
              "/sync",
              "/dashboard",
              "/reports/sales"
            ]
          });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/auth/login") {
          const rate = loginRate(ip);
          if (!rate.ok) {
            res.setHeader("Retry-After", String(rate.retryAfter));
            throw new ApiError(`Too many login attempts. Try again in ${rate.retryAfter} seconds.`, 429, "rate_limited");
          }
          const pin = clean(body.pin, 32);
          try {
            const result = db2.login(pin);
            loginAttempts.delete(ip);
            ok(res, result);
          } catch (error3) {
            const entry = loginAttempts.get(ip);
            if (entry) entry.count += 1;
            throw error3;
          }
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/auth/me") {
          if (auth.isCustomer) {
            const info3 = db2.customerAccountByToken(auth.token);
            ok(res, { role: "customer", scope: "customer", customer: info3 ? info3.customer : null });
            return;
          }
          requireRank(auth, 1, "view shop data");
          ok(res, {
            role: auth.role,
            scope: auth.rank >= 4 ? "admin" : auth.isStaff ? "staff" : "public",
            staff_id: auth.staffId || 0
          });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/auth/pin") {
          requireAdmin(auth);
          db2.changePin(clean(body.new_pin, 32));
          ok(res, { message: "PIN updated. Existing sessions stay valid until they expire." });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/auth/logout") {
          db2.logout(auth.token);
          ok(res, { message: "Signed out" });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/auth/register") {
          const result = db2.registerCustomerAccount({
            phone: body.phone,
            password: body.password,
            name: body.name,
            email: body.email
          });
          ok(res, result, 201);
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/auth/customer/login") {
          const result = db2.loginCustomer(body.phone, body.password);
          ok(res, result);
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/my/profile") {
          if (!auth.isCustomer) throw new ApiError("Sign in with a customer account", 401, "unauthorized");
          ok(res, { profile: db2.myProfile(auth.token) });
          return;
        }
        if ((req.method === "PUT" || req.method === "PATCH") && path3 === "/api/v1/my/profile") {
          if (!auth.isCustomer) throw new ApiError("Sign in with a customer account", 401, "unauthorized");
          const profile3 = db2.updateMyProfile(auth.token, body);
          ok(res, { profile: profile3 });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/my/orders") {
          if (!auth.isCustomer) throw new ApiError("Sign in with a customer account", 401, "unauthorized");
          ok(res, { orders: db2.myOrders(auth.token) });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/my/track") {
          const orderNumber2 = clean(url.searchParams.get("order_number"), 40);
          const phone = clean(url.searchParams.get("phone"), 40);
          if (!orderNumber2 || !phone) throw new ApiError("order_number and phone are required", 422, "validation_error");
          const order = db2.trackOrder(orderNumber2, phone);
          ok(res, { order });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/products") {
          const includeInactive = url.searchParams.get("include_inactive") === "1" && auth.isStaff;
          const products = db2.products(includeInactive);
          ok(res, {
            products,
            categories: [...new Set(products.map((product) => product.category))],
            count: products.length
          });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/products") {
          requireRank(auth, 3, "add products");
          const product = db2.createProduct(body);
          ok(res, { message: "Product created", product }, 201);
          return;
        }
        const productMatch = path3.match(/^\/api\/v1\/products\/(\d+)$/);
        if (productMatch) {
          const id = int(productMatch[1]);
          if (req.method === "GET") {
            const product = db2.product(id);
            if (!product) throw new ApiError("Product not found", 404, "not_found");
            ok(res, { product });
            return;
          }
          requireRank(auth, 3, "edit products");
          if (req.method === "PUT" || req.method === "PATCH") {
            const product = db2.updateProduct(id, body);
            ok(res, { message: "Product updated", product });
            return;
          }
          if (req.method === "DELETE") {
            db2.archiveProduct(id);
            ok(res, { message: "Product archived" });
            return;
          }
        }
        const restoreMatch = path3.match(/^\/api\/v1\/products\/(\d+)\/restore$/);
        if (restoreMatch && req.method === "POST") {
          requireRank(auth, 3, "restore products");
          const product = db2.restoreProduct(int(restoreMatch[1]));
          ok(res, { message: "Product restored", product });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/stock/update") {
          requireRank(auth, 3, "set stock levels");
          const productId = int(body.productId ?? body.product_id);
          const newQuantity = int(body.newQuantity ?? body.new_quantity, -1);
          if (productId <= 0 || newQuantity < 0) {
            throw new ApiError("productId and a non-negative newQuantity are required", 422, "validation_error");
          }
          const product = db2.product(productId);
          if (!product) throw new ApiError("Product not found", 404, "not_found");
          const delta = newQuantity - product.stock_qty;
          const after = db2.applyStockDelta(productId, delta, clean(body.reason || "stock_take", 64));
          db2.audit("stock_set", "product", productId, `${product.stock_qty} -> ${newQuantity}`);
          db2.save();
          ok(res, { message: "Stock updated", product: db2.product(productId), stock_qty: after });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/stock/adjust") {
          requireRank(auth, 3, "adjust stock");
          const productId = int(body.productId ?? body.product_id);
          const delta = int(body.delta ?? body.change);
          if (productId <= 0 || delta === 0) {
            throw new ApiError("productId and a non-zero delta are required", 422, "validation_error");
          }
          const after = db2.applyStockDelta(productId, delta, clean(body.reason || "adjustment", 64));
          db2.audit("stock_adjust", "product", productId, String(delta));
          db2.save();
          ok(res, { message: "Stock adjusted", product: db2.product(productId), stock_qty: after });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/stock/movements") {
          requireRank(auth, 1, "view stock movements");
          ok(res, { movements: db2.movements(url.searchParams.get("limit") || 100) });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/orders") {
          requireRank(auth, 1, "view orders");
          const orders = db2.orders({
            limit: url.searchParams.get("limit") || 100,
            status: clean(url.searchParams.get("status"), 24),
            type: clean(url.searchParams.get("type"), 16).toUpperCase(),
            q: clean(url.searchParams.get("q"), 120),
            from: clean(url.searchParams.get("from"), 12),
            to: clean(url.searchParams.get("to"), 12)
          });
          ok(res, { orders, count: orders.length });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/orders") {
          const privileged = auth.rank >= 3;
          const canOversell = privileged;
          const payload = { ...body, allow_oversell: privileged && bool(body.allow_oversell) === 1 };
          const result = db2.createOrder(payload, {
            isAdmin: auth.rank >= 4,
            isStaff: auth.rank >= 1,
            customerId: auth.customerId,
            canOversell
          });
          ok(res, { order: result.order, duplicate: result.duplicate }, result.duplicate ? 200 : 201);
          return;
        }
        const orderMatch = path3.match(/^\/api\/v1\/orders\/(\d+)$/);
        if (orderMatch && req.method === "GET") {
          requireRank(auth, 1, "view orders");
          const order = db2.order(int(orderMatch[1]));
          if (!order) throw new ApiError("Order not found", 404, "not_found");
          ok(res, { order });
          return;
        }
        const statusMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/status$/);
        if (statusMatch && req.method === "POST") {
          requireRank(auth, 2, "change order status");
          const order = db2.updateOrderStatus(int(statusMatch[1]), body.status);
          ok(res, { message: "Order status updated", order });
          return;
        }
        const markPaidMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/mark-paid$/);
        if (markPaidMatch && req.method === "POST") {
          requireRank(auth, 2, "confirm payments");
          const order = db2.markPaid(int(markPaidMatch[1]));
          ok(res, { message: "Payment confirmed", order });
          return;
        }
        const paymentMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/payments$/);
        if (paymentMatch && req.method === "POST") {
          requireRank(auth, 2, "record payments");
          const result = db2.recordPayment(int(paymentMatch[1]), body);
          ok(res, { ...result, message: result.duplicate ? "Payment already recorded" : "Payment recorded" });
          return;
        }
        const returnMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/returns$/);
        if (returnMatch && req.method === "POST") {
          requireRank(auth, 2, "process returns");
          const result = db2.createReturn(int(returnMatch[1]), body);
          ok(res, { ...result, message: result.duplicate ? "Return already recorded" : "Return recorded" });
          return;
        }
        const timelineMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/timeline$/);
        if (timelineMatch && req.method === "GET") {
          requireRank(auth, 1, "view order history");
          ok(res, { timeline: db2.orderTimeline(int(timelineMatch[1])) });
          return;
        }
        const receiptMatch = path3.match(/^\/api\/v1\/orders\/(\d+)\/receipt$/);
        if (receiptMatch && req.method === "GET") {
          requireRank(auth, 1, "print receipts");
          const order = db2.order(int(receiptMatch[1]));
          if (!order) throw new ApiError("Order not found", 404, "not_found");
          ok(res, { receipt: receiptText(db2, order), order });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/payments") {
          requireRank(auth, 1, "view payments");
          ok(res, db2.paymentLedger(clean(url.searchParams.get("from"), 12), clean(url.searchParams.get("to"), 12)));
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/returns") {
          requireRank(auth, 1, "view returns");
          ok(res, { returns: db2.orders({ limit: 500, type: "RETURN" }) });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/expenses") {
          requireRank(auth, 1, "view expenses");
          ok(res, { expenses: db2.listExpenses(url.searchParams.get("limit") || 300) });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/expenses") {
          requireRank(auth, 2, "record expenses");
          const result = db2.createExpense(body);
          ok(res, { ...result, message: result.duplicate ? "Expense already recorded" : "Expense recorded" });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/customers") {
          requireRank(auth, 1, "view customers");
          const customers = db2.customers(clean(url.searchParams.get("q"), 120));
          ok(res, { customers, count: customers.length });
          return;
        }
        const customerMatch = path3.match(/^\/api\/v1\/customers\/(\d+)$/);
        if (customerMatch && req.method === "GET") {
          requireRank(auth, 1, "view customers");
          const customer = db2.customer(int(customerMatch[1]));
          if (!customer) throw new ApiError("Customer not found", 404, "not_found");
          const orders = db2.orders({ limit: 500 }).filter((order) => int(order.customer_id) === customer.id);
          ok(res, { customer, orders });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/dashboard") {
          requireRank(auth, 1, "view the dashboard");
          ok(res, { data: db2.dashboard() });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/reports/sales") {
          requireRank(auth, 1, "view reports");
          ok(res, db2.salesReport(
            clean(url.searchParams.get("from"), 12),
            clean(url.searchParams.get("to"), 12)
          ));
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/settings") {
          if (auth.rank < 3) {
            ok(res, { settings: db2.publicSettings(), scope: "public" });
            return;
          }
          ok(res, {
            settings: { ...db2.settings(), ...db2.publicSettings() },
            public: db2.publicSettings(),
            scope: auth.rank >= 4 ? "admin" : "manager",
            rev: db2.currentRev()
          });
          return;
        }
        if ((req.method === "PUT" || req.method === "PATCH") && path3 === "/api/v1/settings") {
          requireRank(auth, 3, "change shop settings");
          const result = db2.saveSettings(body);
          ok(res, { message: "Settings saved", ...result });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/staff") {
          requireRank(auth, 1, "view staff");
          ok(res, { staff: db2.listStaff() });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/staff") {
          requireAdmin(auth);
          const staff = db2.createStaff(body);
          ok(res, { message: "Staff member added", staff }, 201);
          return;
        }
        const staffMatch = path3.match(/^\/api\/v1\/staff\/(\d+)$/);
        if (staffMatch && (req.method === "PUT" || req.method === "PATCH")) {
          requireAdmin(auth);
          const staff = db2.updateStaff(int(staffMatch[1]), body);
          ok(res, { message: "Staff member updated", staff });
          return;
        }
        if (staffMatch && req.method === "DELETE") {
          requireAdmin(auth);
          db2.deleteStaff(int(staffMatch[1]));
          ok(res, { message: "Staff member removed" });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/audit") {
          requireRank(auth, 1, "view the audit log");
          ok(res, { entries: db2.auditLog(url.searchParams.get("limit") || 200) });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/database/snapshots") {
          requireAdmin(auth);
          ok(res, { snapshots: db2.snapshots() });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/database/rollback") {
          requireAdmin(auth);
          const result = db2.rollback(body.snapshot);
          ok(res, { message: `Restored ${result.snapshot}`, ...result });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/sync") {
          const since = Math.max(0, int(url.searchParams.get("since")));
          ok(res, db2.sync(since, { isAdmin: auth.rank >= 4, isStaff: auth.rank >= 1 }));
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/sync/status") {
          ok(res, {
            server_rev: db2.currentRev(),
            server_time: nowIso(),
            scope: auth.rank >= 4 ? "admin" : auth.rank >= 1 ? "staff" : "public"
          });
          return;
        }
        if (path3 === "/api/v1/courier/settings") {
          if (req.method === "GET") {
            requireRank(auth, 3, "view courier settings");
            ok(res, { settings: courier.settings() });
            return;
          }
          if (req.method === "PUT" || req.method === "PATCH") {
            requireAdmin(auth);
            courier.saveSettings(body);
            ok(res, { message: "SteadFast settings saved", configured: courier.settings().configured });
            return;
          }
        }
        if (req.method === "GET" && path3 === "/api/v1/courier/balance") {
          requireRank(auth, 1, "view courier balance");
          ok(res, { balance: await courier.balance() });
          return;
        }
        if (req.method === "GET" && path3 === "/api/v1/courier/returns") {
          requireRank(auth, 1, "view courier returns");
          ok(res, { returns: await courier.returns() });
          return;
        }
        if (req.method === "POST" && path3 === "/api/v1/courier/webhook") {
          const supplied = bearer(req) || clean(url.searchParams.get("token"), 200);
          const expected = courier.webhookToken();
          if (expected !== "" && !safeEqual(expected, supplied)) {
            throw new ApiError("Unauthorized", 401, "unauthorized");
          }
          const consignmentId = int(body.consignment_id);
          const invoice = clean(body.invoice, 80);
          const row = (consignmentId > 0 ? db2.data.orders.find((order) => int(order.courier_consignment_id) === consignmentId) : null) || (invoice ? db2.data.orders.find((order) => order.order_number === invoice.replace(/^DXN-/, "")) : null);
          if (row && String(body.notification_type || "") === "delivery_status") {
            const sfStatus = String(body.status || "").toLowerCase();
            if (sfStatus) row.courier_status = sfStatus;
            row.updated_at = nowIso();
            row.rev = db2.nextRev();
            db2.save();
            db2.audit("courier_webhook", "order", String(row.id), sfStatus);
            const mapped = courier.mapOrderStatus(sfStatus);
            if (mapped && mapped !== row.status) {
              try {
                db2.updateOrderStatus(row.id, mapped);
              } catch (error3) {
                db2.audit("courier_webhook_skipped", "order", String(row.id), error3.message);
              }
            }
          }
          ok(res, { status: "success", message: "Webhook received successfully." });
          return;
        }
        const shipMatch = path3.match(/^\/api\/v1\/courier\/ship\/(\d+)$/);
        if (shipMatch && req.method === "POST") {
          requireRank(auth, 2, "ship orders");
          const id = int(shipMatch[1]);
          const order = db2.order(id);
          const row = db2.orderRow(id);
          if (!order || !row) throw new ApiError("Order not found", 404, "not_found");
          if (row.courier_consignment_id) {
            throw new ApiError(
              `This order already has a consignment (${row.courier_tracking_code || row.courier_consignment_id})`,
              409,
              "already_shipped"
            );
          }
          const phone = clean(order.customer_phone, 40);
          const address = clean(body.recipient_address, 250);
          if (!phone) throw new ApiError("Customer phone is required to ship", 422, "validation_error");
          if (!address) throw new ApiError("Recipient address is required", 422, "validation_error");
          const codAmount = body.cod_amount !== void 0 && Number.isFinite(Number(body.cod_amount)) ? money(body.cod_amount) : money(order.total_amount);
          const payload = {
            invoice: `DXN-${order.order_number}`,
            recipient_name: clean(order.customer_name, 100) || "Customer",
            recipient_phone: phone,
            recipient_address: address,
            cod_amount: codAmount
          };
          const note = clean(body.note ?? order.note, 500);
          if (note) payload.note = note;
          const description = clean(body.item_description, 250);
          if (description) payload.item_description = description;
          if (body.delivery_type !== void 0) payload.delivery_type = int(body.delivery_type);
          const result = await courier.createOrder(payload);
          const consignment = result.consignment || result;
          if (!consignment?.consignment_id) {
            throw new ApiError("SteadFast did not return a consignment", 502, "courier_error");
          }
          row.courier_provider = "steadfast";
          row.courier_consignment_id = int(consignment.consignment_id);
          row.courier_tracking_code = clean(consignment.tracking_code, 80) || null;
          row.courier_status = clean(consignment.status, 40) || "in_review";
          row.courier_cod_amount = codAmount;
          row.courier_created_at = nowIso();
          row.updated_at = nowIso();
          row.rev = db2.nextRev();
          db2.save();
          db2.audit("courier_shipment_created", "order", String(id), `consignment ${row.courier_consignment_id}`);
          ok(res, {
            message: "Shipment created with SteadFast",
            order: db2.order(id),
            consignment
          });
          return;
        }
        const courierStatusMatch = path3.match(/^\/api\/v1\/courier\/status\/(\d+)$/);
        if (courierStatusMatch && req.method === "GET") {
          requireRank(auth, 2, "refresh shipments");
          const id = int(courierStatusMatch[1]);
          const row = db2.orderRow(id);
          if (!row) throw new ApiError("Order not found", 404, "not_found");
          if (!row.courier_consignment_id) throw new ApiError("No consignment for this order", 404, "no_consignment");
          const result = await courier.statusByCid(row.courier_consignment_id);
          const sfStatus = clean(result.delivery_status ?? result.status, 40) || row.courier_status || "";
          row.courier_status = sfStatus;
          row.updated_at = nowIso();
          row.rev = db2.nextRev();
          db2.save();
          const mapped = courier.mapOrderStatus(sfStatus);
          if (mapped && mapped !== row.status) {
            try {
              db2.updateOrderStatus(id, mapped);
              db2.audit("courier_status_synced", "order", String(id), `${row.status} -> ${mapped}`);
            } catch (error3) {
              db2.audit("courier_status_skipped", "order", String(id), error3.message);
            }
          }
          ok(res, { order: db2.order(id), courier_status: sfStatus, mapped_status: mapped });
          return;
        }
        const courierReturnMatch = path3.match(/^\/api\/v1\/courier\/return\/(\d+)$/);
        if (courierReturnMatch && req.method === "POST") {
          requireRank(auth, 2, "request courier returns");
          const id = int(courierReturnMatch[1]);
          const order = db2.order(id);
          if (!order) throw new ApiError("Order not found", 404, "not_found");
          if (!order.courier_consignment_id) throw new ApiError("No consignment for this order", 404, "no_consignment");
          const payload = { consignment_id: int(order.courier_consignment_id) };
          const reason = clean(body.reason, 250);
          if (reason) payload.reason = reason;
          const result = await courier.createReturn(payload);
          db2.audit("courier_return_requested", "order", String(id), reason);
          ok(res, { message: "Return request created", result });
          return;
        }
        if (path3.startsWith("/api/v1/courier/") && req.method === "POST") {
          throw new ApiError(`No route for ${req.method} ${path3}`, 404, "not_found");
        }
        if (req.method === "POST" && path3 === "/api/v1/demo/seed") {
          requireAdmin(auth);
          const result = db2.seedDemoOrders();
          ok(res, { message: "Demo sales created", ...result });
          return;
        }
        throw new ApiError(`No route for ${req.method} ${path3}`, 404, "not_found");
      } catch (error3) {
        fail(res, error3);
      }
    });
  }, "handleApi");
}
__name(createApi, "createApi");

// index.js
var db = null;
var handleApi = null;
var initPromise = null;
async function init(env2) {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const database = new Database({
      dataDir: null,
      catalogPath: null,
      pin: env2.DXN_PIN || "2468",
      adminKey: env2.DXN_ADMIN_KEY || "",
      d1: env2.DB,
      deferLoad: true
    });
    await database.initD1();
    const allowedOrigins = String(env2.DXN_CORS_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const rateLimiter = new RateLimiter({ limit: 300, windowMs: 60 * 1e3 });
    const handler = createApi({ db: database, options: { allowedOrigins, rateLimiter } });
    db = database;
    handleApi = handler;
    return { db: database, handleApi: handler };
  })();
  return initPromise;
}
__name(init, "init");
var index_default = {
  async fetch(request, env2, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      return new Response("DXN StockPoint API. See /api/v1/health", { status: 404 });
    }
    const { db: database, handleApi: handler } = await init(env2);
    const bodyText = request.method === "GET" || request.method === "HEAD" ? "" : await request.text().catch(() => "");
    console.log("BODY:", JSON.stringify(bodyText));
    const { req, res, getResponse } = createShim(request, url, bodyText);
    try {
      await handler(req, res, url);
    } catch (error3) {
      if (!res._ended) {
        res.statusCode = 500;
        res._body = JSON.stringify({ success: false, message: error3?.message || "Server error" });
        res._ended = true;
      }
    }
    ctx.waitUntil(database.flushPersist());
    return getResponse();
  }
};
function createShim(request, url, bodyText) {
  const headersObj = {};
  for (const [k, v] of request.headers.entries()) headersObj[k.toLowerCase()] = v;
  if (!headersObj.host) headersObj.host = url.host;
  const listeners2 = { data: [], end: [] };
  const req = {
    method: request.method,
    url: request.url,
    headers: headersObj,
    socket: {
      remoteAddress: request.headers.get("cf-connecting-ip") || "unknown",
      encrypted: true
    },
    on(event, cb) {
      if (event === "data" || event === "end") {
        listeners2[event].push(cb);
        if (event === "end") {
          queueMicrotask(() => {
            if (bodyText) {
              const chunk = new TextEncoder().encode(bodyText);
              for (const c of listeners2.data) c(chunk);
            }
            for (const c of listeners2.end) c();
          });
        }
      }
      return this;
    }
  };
  let statusCode = 200;
  const resHeaders = new Headers();
  let responseBody = "";
  let ended = false;
  const res = {
    _ended: false,
    _body: "",
    setHeader(name, value) {
      resHeaders.set(name, value);
    },
    writeHead(status, hdrs = {}) {
      statusCode = status;
      for (const [k, v] of Object.entries(hdrs)) resHeaders.set(k, v);
    },
    end(chunk) {
      if (ended) return;
      ended = true;
      this._ended = true;
      if (chunk) {
        responseBody += typeof chunk === "string" ? chunk : new TextDecoder().decode(chunk);
      }
      if (this._body) responseBody = this._body;
    },
    get headersSent() {
      return ended;
    }
  };
  Object.defineProperty(res, "statusCode", {
    get() {
      return statusCode;
    },
    set(v) {
      statusCode = v;
    }
  });
  const getResponse = /* @__PURE__ */ __name(() => {
    if (!ended) {
      res.end();
    }
    return new Response(responseBody || res._body, { status: statusCode, headers: resHeaders });
  }, "getResponse");
  return { req, res, getResponse };
}
__name(createShim, "createShim");

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-XA0Axl/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = index_default;

// ../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-XA0Axl/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init2) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init2.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init2) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init2.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
