(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-EHKYXZ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-EHKYXZ/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function setTouchControls(controls) {
    try {
      globalThis.pillowfort?.gamepad?.setControls(controls);
    } catch {
    }
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_gauntlet.mp3",
    jump: "assets/audio/sfx_jump.wav",
    walljump: "assets/audio/sfx_walljump.wav",
    slash: "assets/audio/sfx_slash.wav",
    pogo: "assets/audio/sfx_pogo.wav",
    death: "assets/audio/sfx_death.wav",
    trap: "assets/audio/sfx_trap.wav",
    crumble: "assets/audio/sfx_crumble.wav",
    clear: "assets/audio/sfx_clear.wav"
  };
  var GauntletAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "cruel_gauntlet_muted",
        defaultSfxMinGapMs: 35
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    playJump() {
      this.mgr.playSfx("jump", { volume: 0.58, jitter: 0.06 });
    }
    playWallJump() {
      this.mgr.playSfx("walljump", { volume: 0.64, jitter: 0.05 });
    }
    playSlash() {
      this.mgr.playSfx("slash", { volume: 0.55, jitter: 0.08 });
    }
    playPogo() {
      this.mgr.playSfx("pogo", { volume: 0.82, jitter: 0.04, minGapMs: 50 });
    }
    playDeath() {
      this.mgr.playSfx("death", { volume: 0.85, jitter: 0.05, minGapMs: 80 });
    }
    playTrap() {
      this.mgr.playSfx("trap", { volume: 0.72, jitter: 0.06, minGapMs: 70 });
    }
    playCrumble() {
      this.mgr.playSfx("crumble", { volume: 0.68, jitter: 0.08, minGapMs: 60 });
    }
    playClear() {
      this.mgr.playSfx("clear", { volume: 0.78, minGapMs: 200 });
    }
  };

  // src/scenes/GauntletScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/stages.ts
  var STAGES = [
    // =========================================================================
    // STAGE 1: TRUST NOTHING
    // Teaches movement, jump, false floor (crumble), pop-up spikes, and crusher.
    // =========================================================================
    {
      index: 0,
      name: "TRUST NOTHING",
      worldWidth: 1560,
      worldHeight: 640,
      spawn: { x: 96, y: 442 },
      hints: [
        { x: 140, y: 380, text: "A / D  MOVE   \u2022   SPACE  JUMP" },
        { x: 890, y: 210, text: "KEEP MOVING" }
      ],
      platforms: [
        // Left boundary wall
        { id: "s1_wall_l", x: -40, y: 0, w: 40, h: 640, kind: "solid" },
        // Start terrace
        { id: "s1_start", x: 0, y: 480, w: 280, h: 160, kind: "solid" },
        // Deceptive false floor right after start!
        { id: "s1_false1", x: 280, y: 480, w: 130, h: 160, kind: "crumble", crumbleDelay: 0.05 },
        // Mid terrace
        { id: "s1_mid1", x: 410, y: 480, w: 230, h: 160, kind: "solid" },
        // Crusher corridor floor
        { id: "s1_corr", x: 750, y: 480, w: 300, h: 160, kind: "solid" },
        // Step-up ledge
        { id: "s1_step", x: 1090, y: 430, w: 110, h: 210, kind: "solid" },
        // Second deceptive false bridge before exit
        { id: "s1_false2", x: 1200, y: 430, w: 90, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        // Final exit terrace
        { id: "s1_end", x: 1290, y: 430, w: 270, h: 210, kind: "solid" },
        // Right boundary wall
        { id: "s1_wall_r", x: 1560, y: 0, w: 40, h: 640, kind: "solid" }
      ],
      spikes: [
        // Pop-up spike right before the first real jump!
        {
          id: "s1_pop1",
          x: 565,
          y: 456,
          w: 48,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 510, y: 360, w: 130, h: 130 }
        }
      ],
      saws: [
        // Overhead menacing sawblade (also makes title screen look alive)
        {
          id: "s1_saw1",
          x1: 1060,
          y1: 270,
          x2: 1280,
          y2: 270,
          radius: 26,
          speed: 135,
          phase: 0.2
        }
      ],
      crushers: [
        // Sudden ceiling crusher over the corridor
        {
          id: "s1_crush1",
          x: 800,
          y: 250,
          w: 190,
          h: 110,
          dx: 0,
          dy: 112,
          speed: 480,
          delay: 0.08,
          triggerZone: { x: 770, y: 340, w: 240, h: 150 }
        }
      ],
      exit: { x: 1430, y: 366, w: 44, h: 64 }
    },
    // =========================================================================
    // STAGE 2: BLADE DANCE
    // Teaches downward air-slash / pogo bouncing off spikes & saws + beat platforms.
    // =========================================================================
    {
      index: 1,
      name: "BLADE DANCE",
      worldWidth: 1800,
      worldHeight: 640,
      spawn: { x: 88, y: 442 },
      hints: [
        { x: 400, y: 350, text: "MID-AIR: DOWN + JUMP  OR  Z / J  TO POGO OFF SPIKES" },
        { x: 1390, y: 310, text: "POGO THE SAWBLADE" }
      ],
      platforms: [
        { id: "s2_wall_l", x: -40, y: 0, w: 40, h: 640, kind: "solid" },
        { id: "s2_start", x: 0, y: 480, w: 230, h: 160, kind: "solid" },
        // Sub-floor under spike pit
        { id: "s2_pitfloor", x: 230, y: 540, w: 350, h: 100, kind: "solid" },
        // Landing island after first pogo pit
        { id: "s2_mid1", x: 580, y: 460, w: 160, h: 180, kind: "solid" },
        // Beat-vanishing platforms
        { id: "s2_beat1", x: 785, y: 415, w: 105, h: 24, kind: "vanish_beat", cycleSec: 2.4, phaseSec: 0 },
        { id: "s2_beat2", x: 945, y: 380, w: 105, h: 24, kind: "vanish_beat", cycleSec: 2.4, phaseSec: 1.2 },
        // Mid-island 2
        { id: "s2_mid2", x: 1100, y: 420, w: 160, h: 220, kind: "solid" },
        // Final terrace
        { id: "s2_end", x: 1540, y: 400, w: 260, h: 240, kind: "solid" },
        { id: "s2_wall_r", x: 1800, y: 0, w: 40, h: 640, kind: "solid" }
      ],
      spikes: [
        // Wide pogo spike bed
        { id: "s2_spk1", x: 235, y: 514, w: 340, h: 26, dir: "up" },
        // Sneaky pop-up spike on mid2 edge
        {
          id: "s2_pop1",
          x: 1210,
          y: 396,
          w: 44,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 1165, y: 300, w: 110, h: 130 }
        }
      ],
      saws: [
        // Lower sawblade under beat platforms (alternative pro pogo route!)
        {
          id: "s2_saw1",
          x1: 790,
          y1: 490,
          x2: 1045,
          y2: 490,
          radius: 26,
          speed: 145,
          phase: 0
        },
        // Final gap pogo sawblade
        {
          id: "s2_saw2",
          x1: 1345,
          y1: 425,
          x2: 1455,
          y2: 425,
          radius: 28,
          speed: 115,
          phase: 0.5
        }
      ],
      crushers: [],
      exit: { x: 1665, y: 336, w: 44, h: 64 }
    },
    // =========================================================================
    // STAGE 3: THE CHIMNEY
    // Wall-slide & wall-jump climb with crushing wall, approach-vanish platform,
    // and a deceptive Exit Door fake-out!
    // =========================================================================
    {
      index: 2,
      name: "THE CHIMNEY",
      worldWidth: 1760,
      worldHeight: 680,
      spawn: { x: 90, y: 522 },
      hints: [
        { x: 340, y: 470, text: "WALL-SLIDE & WALL-JUMP" }
      ],
      platforms: [
        { id: "s3_wall_l", x: -40, y: 0, w: 40, h: 680, kind: "solid" },
        { id: "s3_start", x: 0, y: 560, w: 280, h: 120, kind: "solid" },
        // Chimney left wall (leaves gap at bottom to enter)
        { id: "s3_chim_l", x: 250, y: 220, w: 40, h: 250, kind: "solid" },
        // Chimney right wall
        { id: "s3_chim_r", x: 410, y: 220, w: 40, h: 380, kind: "solid" },
        // Floor at bottom of chimney
        { id: "s3_chim_floor", x: 280, y: 560, w: 170, h: 120, kind: "solid" },
        // Top terrace out of chimney
        { id: "s3_top", x: 450, y: 220, w: 190, h: 40, kind: "solid" },
        // Approach-vanishing trap platform!
        { id: "s3_vanish1", x: 700, y: 255, w: 115, h: 24, kind: "vanish_approach", triggerDist: 92 },
        // Lower catch platform lined with pogo spikes
        { id: "s3_lower", x: 640, y: 460, w: 310, h: 40, kind: "solid" },
        // Safe landing after lower pogo
        { id: "s3_mid", x: 1e3, y: 410, w: 170, h: 270, kind: "solid" },
        // False floor bridge before fake exit
        { id: "s3_false_bridge", x: 1170, y: 410, w: 105, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        // Fake exit platform (collapses when exit flees!)
        { id: "s3_fake_plat", x: 1275, y: 410, w: 135, h: 40, kind: "crumble", crumbleDelay: 0.28 },
        // Small bridge for the escape
        { id: "s3_escape_step", x: 1445, y: 410, w: 70, h: 270, kind: "solid" },
        // True exit terrace
        { id: "s3_end", x: 1545, y: 410, w: 215, h: 270, kind: "solid" },
        { id: "s3_wall_r", x: 1760, y: 0, w: 40, h: 680, kind: "solid" }
      ],
      spikes: [
        // Pogo spike bed on lower catch platform
        { id: "s3_spk1", x: 710, y: 436, w: 190, h: 24, dir: "up" },
        // Pop-up spike triggered by the Exit fake-out
        {
          id: "s3_fake_spike",
          x: 1455,
          y: 386,
          w: 48,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 1410, y: 280, w: 120, h: 150 }
        }
      ],
      saws: [],
      crushers: [
        // Crushing wall inside the chimney that narrows it mid-climb!
        {
          id: "s3_crush_wall",
          x: 410,
          y: 280,
          w: 40,
          h: 175,
          dx: -48,
          dy: 0,
          speed: 220,
          delay: 0.12,
          triggerZone: { x: 290, y: 310, w: 120, h: 170 }
        }
      ],
      exit: {
        x: 1320,
        y: 346,
        w: 44,
        h: 64,
        fakeout: {
          triggerZone: { x: 1235, y: 280, w: 160, h: 160 },
          moveToX: 1630,
          moveToY: 346,
          collapsePlatformIds: ["s3_fake_plat"],
          triggerSpikeIds: ["s3_fake_spike"]
        }
      }
    },
    // =========================================================================
    // STAGE 4: SAWBLADE SYMPHONY
    // Precision sawblade pogo chains, spiked wall-jump, crushing ceiling sprint.
    // =========================================================================
    {
      index: 3,
      name: "SAWBLADE SYMPHONY",
      worldWidth: 2060,
      worldHeight: 680,
      spawn: { x: 80, y: 452 },
      platforms: [
        { id: "s4_wall_l", x: -40, y: 0, w: 40, h: 680, kind: "solid" },
        { id: "s4_start", x: 0, y: 500, w: 200, h: 180, kind: "solid" },
        // Mid island after twin sawblades
        { id: "s4_mid1", x: 660, y: 450, w: 150, h: 230, kind: "solid" },
        // Wall-jump pillar left
        { id: "s4_pil_l", x: 870, y: 240, w: 38, h: 260, kind: "solid" },
        // Wall-jump column right
        { id: "s4_pil_r", x: 1015, y: 220, w: 40, h: 350, kind: "solid" },
        // Upper crushing corridor (mix of solid + crumble!)
        { id: "s4_corr1", x: 1055, y: 260, w: 135, h: 40, kind: "solid" },
        { id: "s4_corr_c1", x: 1190, y: 260, w: 95, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        { id: "s4_corr2", x: 1285, y: 260, w: 85, h: 40, kind: "solid" },
        { id: "s4_corr_c2", x: 1370, y: 260, w: 95, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        { id: "s4_corr3", x: 1465, y: 260, w: 80, h: 40, kind: "solid" },
        // Final terrace
        { id: "s4_end", x: 1810, y: 390, w: 250, h: 290, kind: "solid" },
        { id: "s4_wall_r", x: 2060, y: 0, w: 40, h: 680, kind: "solid" }
      ],
      spikes: [
        // Pop-up spike on mid1 right edge
        {
          id: "s4_pop1",
          x: 760,
          y: 426,
          w: 44,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 715, y: 330, w: 100, h: 130 }
        },
        // Lower wall spikes on right pillar so you stay high
        { id: "s4_wspk", x: 993, y: 430, w: 22, h: 120, dir: "left" }
      ],
      saws: [
        // Saw 1: Horizontal glider
        { id: "s4_saw1", x1: 285, y1: 475, x2: 420, y2: 475, radius: 27, speed: 140, phase: 0 },
        // Saw 2: Vertical bouncer
        { id: "s4_saw2", x1: 550, y1: 415, x2: 550, y2: 515, radius: 27, speed: 120, phase: 0.35 },
        // Saw 3: Final gap pogo saw
        { id: "s4_saw3", x1: 1615, y1: 430, x2: 1735, y2: 430, radius: 28, speed: 130, phase: 0.5 }
      ],
      crushers: [
        // Crushing ceiling across the upper sprint corridor
        {
          id: "s4_crush1",
          x: 1120,
          y: 65,
          w: 320,
          h: 90,
          dx: 0,
          dy: 98,
          speed: 380,
          delay: 0.08,
          triggerZone: { x: 1085, y: 150, w: 360, h: 130 }
        }
      ],
      exit: { x: 1930, y: 326, w: 44, h: 64 }
    },
    // =========================================================================
    // STAGE 5: THE CRUEL GAUNTLET
    // Grand finale: crumble sprint, saw + beat pogo, crushing chimney,
    // ceiling squeeze, and final elevated Exit Door fake-out!
    // =========================================================================
    {
      index: 4,
      name: "THE CRUEL GAUNTLET",
      worldWidth: 2260,
      worldHeight: 680,
      spawn: { x: 76, y: 462 },
      platforms: [
        { id: "s5_wall_l", x: -40, y: 0, w: 40, h: 680, kind: "solid" },
        { id: "s5_start", x: 0, y: 500, w: 175, h: 180, kind: "solid" },
        // Crumbling sprint bridge
        { id: "s5_c1", x: 175, y: 500, w: 92, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        { id: "s5_c2", x: 267, y: 500, w: 92, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        { id: "s5_c3", x: 359, y: 500, w: 92, h: 40, kind: "crumble", crumbleDelay: 0.06 },
        // Landing pad
        { id: "s5_mid1", x: 451, y: 500, w: 120, h: 180, kind: "solid" },
        // Beat platform between twin saws
        { id: "s5_beat1", x: 830, y: 425, w: 105, h: 24, kind: "vanish_beat", cycleSec: 2.2, phaseSec: 0 },
        // Chimney base & walls
        { id: "s5_chim_base", x: 1095, y: 510, w: 185, h: 170, kind: "solid" },
        { id: "s5_chim_l", x: 1110, y: 220, w: 38, h: 210, kind: "solid" },
        { id: "s5_chim_r", x: 1255, y: 210, w: 40, h: 300, kind: "solid" },
        // Upper sprint corridor
        { id: "s5_upper", x: 1295, y: 230, w: 365, h: 40, kind: "solid" },
        // Final arena floor
        { id: "s5_arena", x: 1720, y: 440, w: 540, h: 240, kind: "solid" },
        // High pedestal for the true Exit after fake-out!
        { id: "s5_high_exit", x: 2050, y: 295, w: 160, h: 32, kind: "solid" },
        { id: "s5_wall_r", x: 2260, y: 0, w: 40, h: 680, kind: "solid" }
      ],
      spikes: [
        // Pop-up spike mid-crumble bridge
        {
          id: "s5_pop_bridge",
          x: 292,
          y: 476,
          w: 44,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 235, y: 380, w: 120, h: 140 }
        },
        // Pop-up spike inside upper crusher corridor
        {
          id: "s5_pop_upper",
          x: 1485,
          y: 206,
          w: 44,
          h: 24,
          dir: "up",
          popup: true,
          triggerZone: { x: 1425, y: 120, w: 120, h: 120 }
        },
        // Pop-up spike row in final arena (turns into pogo launchpad to reach high exit!)
        {
          id: "s5_final_spikes",
          x: 1845,
          y: 414,
          w: 170,
          h: 26,
          dir: "up",
          popup: true,
          triggerZone: { x: 1805, y: 300, w: 180, h: 160 }
        }
      ],
      saws: [
        { id: "s5_saw1", x1: 645, y1: 480, x2: 765, y2: 480, radius: 26, speed: 135, phase: 0 },
        { id: "s5_saw2", x1: 1010, y1: 395, x2: 1010, y2: 495, radius: 26, speed: 125, phase: 0.4 },
        // Helpful/deadly sawblade near high exit pedestal for chaining the final pogo
        { id: "s5_saw3", x1: 1965, y1: 345, x2: 2010, y2: 345, radius: 24, speed: 95, phase: 0.2 }
      ],
      crushers: [
        // Chimney wall crusher
        {
          id: "s5_crush_chim",
          x: 1110,
          y: 255,
          w: 38,
          h: 145,
          dx: 46,
          dy: 0,
          speed: 210,
          delay: 0.14,
          triggerZone: { x: 1148, y: 250, w: 110, h: 180 }
        },
        // Upper ceiling crusher
        {
          id: "s5_crush_ceil",
          x: 1350,
          y: 40,
          w: 255,
          h: 85,
          dx: 0,
          dy: 98,
          speed: 410,
          delay: 0.08,
          triggerZone: { x: 1320, y: 120, w: 300, h: 130 }
        }
      ],
      exit: {
        x: 1865,
        y: 376,
        w: 44,
        h: 64,
        fakeout: {
          triggerZone: { x: 1785, y: 300, w: 150, h: 160 },
          moveToX: 2110,
          moveToY: 231,
          triggerSpikeIds: ["s5_final_spikes"]
        }
      }
    }
  ];

  // src/physics.ts
  var PHYSICS = {
    GRAVITY: 1950,
    MAX_FALL: 920,
    WALL_SLIDE_SPEED: 115,
    MOVE_SPEED: 325,
    GROUND_ACCEL: 2900,
    GROUND_DECEL: 2800,
    AIR_ACCEL: 2100,
    AIR_DECEL: 1100,
    JUMP_VEL: -625,
    JUMP_CUT_MULT: 0.48,
    WALL_JUMP_VX: 345,
    WALL_JUMP_VY: -595,
    WALL_JUMP_LOCK: 0.095,
    POGO_VEL: -595,
    COYOTE_TIME: 0.105,
    JUMP_BUFFER: 0.125,
    SLASH_DURATION: 0.135,
    SLASH_COOLDOWN: 0.19,
    RESPAWN_DELAY: 0.44,
    PLAYER_W: 18,
    PLAYER_H: 38
  };
  var StageSimulation = class {
    stage;
    player;
    platforms = [];
    spikes = [];
    saws = [];
    crushers = [];
    exit;
    shards = [];
    sparks = [];
    rings = [];
    elapsed = 0;
    hitStop = 0;
    shakeTimer = 0;
    shakeIntensity = 0;
    stageCleared = false;
    deathsInStage = 0;
    events;
    constructor(stage, events) {
      this.stage = stage;
      this.events = events;
      this.player = this.createPlayer(stage.spawn.x, stage.spawn.y);
      this.resetStage(false);
    }
    createPlayer(x, y) {
      const scarf = Array.from({ length: 5 }, () => ({ x: x + 9, y: y + 14 }));
      return {
        x,
        y,
        w: PHYSICS.PLAYER_W,
        h: PHYSICS.PLAYER_H,
        vx: 0,
        vy: 0,
        facing: 1,
        onGround: false,
        onWall: 0,
        coyoteTimer: 0,
        jumpBufferTimer: 0,
        wallJumpLockTimer: 0,
        slashTimer: 0,
        slashCooldown: 0,
        slashDidPogo: false,
        alive: true,
        respawnTimer: 0,
        runCycle: 0,
        squashX: 1,
        squashY: 1,
        scarf
      };
    }
    resetStage(keepShards = true) {
      this.stageCleared = false;
      this.elapsed = 0;
      this.player = this.createPlayer(this.stage.spawn.x, this.stage.spawn.y);
      this.platforms = this.stage.platforms.map((def) => ({
        def,
        x: def.x,
        y: def.y,
        w: def.w,
        h: def.h,
        active: true,
        crumbleState: 0,
        crumbleTimer: 0,
        fallVy: 0,
        alpha: 1,
        vanishTriggered: false
      }));
      this.spikes = this.stage.spikes.map((def) => ({
        def,
        triggered: !def.popup,
        extend: def.popup ? 0 : 1
      }));
      this.saws = this.stage.saws.map((def) => {
        const p = def.phase ?? 0;
        return {
          def,
          x: def.x1 + (def.x2 - def.x1) * p,
          y: def.y1 + (def.y2 - def.y1) * p,
          angle: 0,
          progress: p,
          dir: 1
        };
      });
      this.crushers = this.stage.crushers.map((def) => ({
        def,
        x: def.x,
        y: def.y,
        w: def.w,
        h: def.h,
        triggered: false,
        delayTimer: def.delay ?? 0,
        progress: 0
      }));
      this.exit = {
        def: this.stage.exit,
        x: this.stage.exit.x,
        y: this.stage.exit.y,
        w: this.stage.exit.w,
        h: this.stage.exit.h,
        fakeTriggered: false,
        moveProgress: 0,
        glitchTimer: 0
      };
      if (!keepShards) {
        this.shards = [];
        this.sparks = [];
        this.rings = [];
      }
    }
    step(dt, input, demoMode = false) {
      const safeDt = Math.min(Math.max(dt, 0), 0.05);
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - safeDt);
      }
      this.updateEffects(safeDt);
      if (this.hitStop > 0) {
        this.hitStop = Math.max(0, this.hitStop - safeDt);
        return;
      }
      this.elapsed += safeDt;
      this.updateSaws(safeDt);
      this.updatePlatforms(safeDt, demoMode);
      if (demoMode) {
        this.player.runCycle += safeDt * 2.2;
        this.updateScarf(safeDt);
        return;
      }
      if (this.stageCleared) {
        return;
      }
      const p = this.player;
      if (!p.alive) {
        p.respawnTimer -= safeDt;
        if (p.respawnTimer <= 0) {
          this.resetStage(true);
        }
        return;
      }
      this.updateCrushers(safeDt);
      this.updateSpikes(safeDt);
      this.updateExit(safeDt);
      if (p.coyoteTimer > 0) p.coyoteTimer = Math.max(0, p.coyoteTimer - safeDt);
      if (p.jumpBufferTimer > 0) p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - safeDt);
      if (p.wallJumpLockTimer > 0) p.wallJumpLockTimer = Math.max(0, p.wallJumpLockTimer - safeDt);
      if (p.slashCooldown > 0) p.slashCooldown = Math.max(0, p.slashCooldown - safeDt);
      if (p.slashTimer > 0) {
        p.slashTimer = Math.max(0, p.slashTimer - safeDt);
      }
      p.squashX += (1 - p.squashX) * Math.min(1, safeDt * 18);
      p.squashY += (1 - p.squashY) * Math.min(1, safeDt * 18);
      const wantsSlash = !p.onGround && p.slashCooldown <= 0 && (input.slashPressed || input.down && input.jumpPressed);
      if (wantsSlash) {
        p.slashTimer = PHYSICS.SLASH_DURATION;
        p.slashCooldown = PHYSICS.SLASH_COOLDOWN;
        p.slashDidPogo = false;
        this.events.onSlash();
      }
      if (input.jumpPressed && !(input.down && !p.onGround)) {
        p.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
      }
      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (p.wallJumpLockTimer <= 0) {
        if (moveDir !== 0) {
          p.facing = moveDir;
          const accel = p.onGround ? PHYSICS.GROUND_ACCEL : PHYSICS.AIR_ACCEL;
          p.vx += moveDir * accel * safeDt;
          if (Math.abs(p.vx) > PHYSICS.MOVE_SPEED) {
            p.vx = Math.sign(p.vx) * PHYSICS.MOVE_SPEED;
          }
        } else {
          const decel = p.onGround ? PHYSICS.GROUND_DECEL : PHYSICS.AIR_DECEL;
          if (Math.abs(p.vx) <= decel * safeDt) {
            p.vx = 0;
          } else {
            p.vx -= Math.sign(p.vx) * decel * safeDt;
          }
        }
      }
      if (p.jumpBufferTimer > 0) {
        if (p.coyoteTimer > 0) {
          p.vy = PHYSICS.JUMP_VEL;
          p.onGround = false;
          p.coyoteTimer = 0;
          p.jumpBufferTimer = 0;
          p.squashX = 0.78;
          p.squashY = 1.26;
          this.spawnDust(p.x + p.w * 0.5, p.y + p.h, 5);
          this.events.onJump();
        } else if (p.onWall !== 0) {
          p.vx = -p.onWall * PHYSICS.WALL_JUMP_VX;
          p.vy = PHYSICS.WALL_JUMP_VY;
          p.facing = -p.onWall;
          p.wallJumpLockTimer = PHYSICS.WALL_JUMP_LOCK;
          p.jumpBufferTimer = 0;
          p.squashX = 0.76;
          p.squashY = 1.24;
          const wx = p.onWall === 1 ? p.x + p.w : p.x;
          this.spawnDust(wx, p.y + p.h * 0.5, 6);
          this.events.onWallJump();
        }
      }
      if (!input.jumpHeld && p.vy < -180 && p.wallJumpLockTimer <= 0 && !p.slashDidPogo) {
        p.vy *= Math.pow(PHYSICS.JUMP_CUT_MULT, safeDt * 18);
      }
      const pressingIntoWall = !p.onGround && (p.onWall === -1 && input.left || p.onWall === 1 && input.right);
      p.vy += PHYSICS.GRAVITY * safeDt;
      const maxFall = pressingIntoWall && p.vy > 0 ? PHYSICS.WALL_SLIDE_SPEED : PHYSICS.MAX_FALL;
      if (p.vy > maxFall) {
        p.vy = maxFall;
      }
      if (pressingIntoWall && p.vy > 30 && Math.random() < safeDt * 18) {
        const wx = p.onWall === 1 ? p.x + p.w : p.x;
        this.sparks.push({
          x: wx,
          y: p.y + p.h * 0.35 + Math.random() * 14,
          vx: -p.onWall * (18 + Math.random() * 26),
          vy: -15 - Math.random() * 35,
          size: 2.5,
          color: 1315862,
          life: 0.18,
          maxLife: 0.18
        });
      }
      const wasOnGround = p.onGround;
      const solids = this.getActiveSolidRects();
      p.x += p.vx * safeDt;
      p.onWall = 0;
      for (const s of solids) {
        if (this.rectsOverlap(p.x, p.y, p.w, p.h, s.x, s.y, s.w, s.h)) {
          if (p.vx > 0) {
            p.x = s.x - p.w;
            p.vx = 0;
            p.onWall = 1;
          } else if (p.vx < 0) {
            p.x = s.x + s.w;
            p.vx = 0;
            p.onWall = -1;
          }
        }
      }
      if (p.onWall === 0 && !p.onGround) {
        for (const s of solids) {
          if (this.rectsOverlap(p.x + 2.5, p.y + 4, p.w, p.h - 8, s.x, s.y, s.w, s.h)) {
            p.onWall = 1;
            break;
          }
          if (this.rectsOverlap(p.x - 2.5, p.y + 4, p.w, p.h - 8, s.x, s.y, s.w, s.h)) {
            p.onWall = -1;
            break;
          }
        }
      }
      p.y += p.vy * safeDt;
      p.onGround = false;
      let landedPlatform = null;
      for (const s of solids) {
        if (this.rectsOverlap(p.x, p.y, p.w, p.h, s.x, s.y, s.w, s.h)) {
          if (p.vy >= 0) {
            p.y = s.y - p.h;
            if (!wasOnGround && p.vy > 220) {
              p.squashX = 1.24;
              p.squashY = 0.78;
              this.spawnDust(p.x + p.w * 0.5, p.y + p.h, 5);
            }
            p.vy = 0;
            p.onGround = true;
            p.slashDidPogo = false;
            if (s.plat) landedPlatform = s.plat;
          } else if (p.vy < 0) {
            p.y = s.y + s.h;
            p.vy = 0;
          }
        }
      }
      if (p.onGround) {
        p.coyoteTimer = PHYSICS.COYOTE_TIME;
        if (Math.abs(p.vx) > 20) {
          p.runCycle += safeDt * (Math.abs(p.vx) / 28);
        } else {
          p.runCycle += safeDt * 2;
        }
      }
      if (landedPlatform && landedPlatform.def.kind === "crumble" && landedPlatform.crumbleState === 0) {
        landedPlatform.crumbleState = 1;
        landedPlatform.crumbleTimer = landedPlatform.def.crumbleDelay ?? 0.06;
        this.events.onCrumble();
      }
      if (p.slashTimer > 0 && !p.slashDidPogo) {
        this.checkPogoHit();
      }
      for (const c of this.crushers) {
        if (this.rectsOverlap(p.x + 3, p.y + 3, p.w - 6, p.h - 6, c.x, c.y, c.w, c.h)) {
          this.killPlayer();
          return;
        }
      }
      if (this.checkHazards()) {
        this.killPlayer();
        return;
      }
      if (p.y > this.stage.worldHeight + 55) {
        this.killPlayer();
        return;
      }
      if (this.rectsOverlap(p.x, p.y, p.w, p.h, this.exit.x + 4, this.exit.y + 4, this.exit.w - 8, this.exit.h - 4) && (!this.exit.def.fakeout || this.exit.moveProgress >= 0.85)) {
        this.stageCleared = true;
        this.events.onStageClear();
        return;
      }
      this.updateScarf(safeDt);
    }
    checkPogoHit() {
      const p = this.player;
      const slashBox = {
        x: p.x - 14,
        y: p.y + p.h - 6,
        w: p.w + 28,
        h: 34
      };
      for (const sp of this.spikes) {
        if (sp.extend < 0.35) continue;
        const r = this.getSpikeRect(sp);
        if (this.rectsOverlap(slashBox.x, slashBox.y, slashBox.w, slashBox.h, r.x, r.y, r.w, r.h)) {
          this.triggerPogo(p.x + p.w * 0.5, r.y);
          return;
        }
      }
      for (const saw of this.saws) {
        if (this.circleRectOverlap(saw.x, saw.y, saw.def.radius + 7, slashBox)) {
          this.triggerPogo(p.x + p.w * 0.5, saw.y - saw.def.radius * 0.6);
          return;
        }
      }
    }
    triggerPogo(hitX, hitY) {
      const p = this.player;
      p.vy = PHYSICS.POGO_VEL;
      p.slashDidPogo = true;
      p.slashCooldown = 0.14;
      p.squashX = 0.74;
      p.squashY = 1.3;
      this.hitStop = 0.032;
      this.shakeTimer = 0.09;
      this.shakeIntensity = 4;
      this.rings.push({
        x: hitX,
        y: hitY,
        radius: 6,
        maxRadius: 34,
        color: 15046681,
        life: 0.18,
        maxLife: 0.18
      });
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI * 0.1 - Math.random() * Math.PI * 0.8;
        const spd = 120 + Math.random() * 220;
        this.sparks.push({
          x: hitX,
          y: hitY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 3 + Math.random() * 2.5,
          color: i % 2 === 0 ? 15046681 : 16777215,
          life: 0.22 + Math.random() * 0.1,
          maxLife: 0.32
        });
      }
      this.events.onPogo(hitX, hitY);
    }
    checkHazards() {
      const p = this.player;
      const hx = p.x + 3;
      const hy = p.y + 4;
      const hw = p.w - 6;
      const hh = p.h - 7;
      for (const sp of this.spikes) {
        if (sp.extend < 0.45) continue;
        const r = this.getSpikeRect(sp);
        if (this.rectsOverlap(hx, hy, hw, hh, r.x + 3, r.y + 4, Math.max(4, r.w - 6), Math.max(4, r.h - 4))) {
          return true;
        }
      }
      for (const saw of this.saws) {
        if (this.circleRectOverlap(saw.x, saw.y, saw.def.radius - 4, { x: hx, y: hy, w: hw, h: hh })) {
          return true;
        }
      }
      return false;
    }
    killPlayer() {
      const p = this.player;
      if (!p.alive) return;
      p.alive = false;
      p.respawnTimer = PHYSICS.RESPAWN_DELAY;
      this.deathsInStage += 1;
      this.hitStop = 0.045;
      this.shakeTimer = 0.22;
      this.shakeIntensity = 9;
      const cx = p.x + p.w * 0.5;
      const cy = p.y + p.h * 0.5;
      this.rings.push({
        x: cx,
        y: cy,
        radius: 8,
        maxRadius: 56,
        color: 14231096,
        life: 0.28,
        maxLife: 0.28
      });
      this.shards.push({
        x: cx,
        y: p.y + 6,
        vx: p.vx * 0.35 + (Math.random() - 0.5) * 180,
        vy: -240 - Math.random() * 140,
        rot: 0,
        vrot: (Math.random() - 0.5) * 14,
        size: 6,
        kind: "head",
        color: 1315862,
        life: 1.5,
        maxLife: 1.5
      });
      for (let i = 0; i < 19; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 110 + Math.random() * 290;
        const isCrimson = i % 4 === 0;
        this.shards.push({
          x: cx + (Math.random() - 0.5) * 10,
          y: cy + (Math.random() - 0.5) * 20,
          vx: Math.cos(ang) * spd + p.vx * 0.25,
          vy: Math.sin(ang) * spd - 140,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 18,
          size: 4 + Math.random() * 6,
          kind: i < 6 ? "line" : "tri",
          color: isCrimson ? 14231096 : 1315862,
          life: 1.2 + Math.random() * 0.5,
          maxLife: 1.7
        });
      }
      this.events.onDeath(cx, cy);
    }
    updatePlatforms(dt, demoMode) {
      const p = this.player;
      const pcx = p.x + p.w * 0.5;
      const pcy = p.y + p.h * 0.5;
      for (const plat of this.platforms) {
        if (plat.def.kind === "crumble") {
          if (plat.crumbleState === 1) {
            plat.crumbleTimer -= dt;
            if (plat.crumbleTimer <= 0) {
              plat.crumbleState = 2;
              plat.active = false;
              plat.fallVy = 80;
            }
          } else if (plat.crumbleState === 2) {
            plat.fallVy += PHYSICS.GRAVITY * 0.9 * dt;
            plat.y += plat.fallVy * dt;
            plat.alpha = Math.max(0, plat.alpha - dt * 2.2);
          }
        } else if (plat.def.kind === "vanish_beat") {
          const cycle = plat.def.cycleSec ?? 2.4;
          const phase = (this.elapsed + (plat.def.phaseSec ?? 0)) % cycle;
          const isSolid = phase < cycle * 0.54;
          plat.active = isSolid;
          plat.alpha = isSolid ? 1 : 0.16;
        } else if (plat.def.kind === "vanish_approach" && !demoMode) {
          if (!plat.vanishTriggered) {
            const cx = plat.x + plat.w * 0.5;
            const cy = plat.y + plat.h * 0.5;
            const dist = Math.hypot(pcx - cx, pcy - cy);
            if (dist < (plat.def.triggerDist ?? 95)) {
              plat.vanishTriggered = true;
              plat.active = false;
              this.events.onTrap();
              this.spawnDust(cx, cy, 8);
            }
          } else {
            plat.alpha = Math.max(0, plat.alpha - dt * 7);
          }
        }
      }
    }
    updateSpikes(dt) {
      const p = this.player;
      for (const sp of this.spikes) {
        if (!sp.triggered && sp.def.popup && sp.def.triggerZone) {
          const tz = sp.def.triggerZone;
          if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
            sp.triggered = true;
            this.events.onTrap();
          }
        }
        if (sp.triggered && sp.extend < 1) {
          sp.extend = Math.min(1, sp.extend + dt * 15);
        }
      }
    }
    updateSaws(dt) {
      for (const saw of this.saws) {
        saw.angle += dt * 11;
        const dist = Math.hypot(saw.def.x2 - saw.def.x1, saw.def.y2 - saw.def.y1);
        if (dist > 1) {
          saw.progress += saw.def.speed / dist * saw.dir * dt;
          if (saw.progress >= 1) {
            saw.progress = 1;
            saw.dir = -1;
          } else if (saw.progress <= 0) {
            saw.progress = 0;
            saw.dir = 1;
          }
          saw.x = saw.def.x1 + (saw.def.x2 - saw.def.x1) * saw.progress;
          saw.y = saw.def.y1 + (saw.def.y2 - saw.def.y1) * saw.progress;
        }
      }
    }
    updateCrushers(dt) {
      const p = this.player;
      for (const c of this.crushers) {
        if (!c.triggered) {
          const tz = c.def.triggerZone;
          if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
            c.triggered = true;
            this.events.onTrap();
          }
        }
        if (c.triggered && c.progress < 1) {
          if (c.delayTimer > 0) {
            c.delayTimer -= dt;
          } else {
            const totalDist = Math.hypot(c.def.dx, c.def.dy);
            if (totalDist > 0) {
              c.progress = Math.min(1, c.progress + c.def.speed / totalDist * dt);
              c.x = c.def.x + c.def.dx * c.progress;
              c.y = c.def.y + c.def.dy * c.progress;
              if (c.progress >= 1) {
                this.shakeTimer = Math.max(this.shakeTimer, 0.14);
                this.shakeIntensity = Math.max(this.shakeIntensity, 5);
              }
            }
          }
        }
      }
    }
    updateExit(dt) {
      const ex = this.exit;
      const fk = ex.def.fakeout;
      if (!fk) return;
      const p = this.player;
      if (!ex.fakeTriggered) {
        const tz = fk.triggerZone;
        if (this.rectsOverlap(p.x, p.y, p.w, p.h, tz.x, tz.y, tz.w, tz.h)) {
          ex.fakeTriggered = true;
          ex.glitchTimer = 0.25;
          this.events.onTrap();
          this.shakeTimer = Math.max(this.shakeTimer, 0.16);
          this.shakeIntensity = Math.max(this.shakeIntensity, 5);
          if (fk.collapsePlatformIds) {
            for (const id of fk.collapsePlatformIds) {
              const plat = this.platforms.find((pl) => pl.def.id === id);
              if (plat && plat.crumbleState === 0) {
                plat.crumbleState = 1;
                plat.crumbleTimer = 0.22;
                this.events.onCrumble();
              }
            }
          }
          if (fk.triggerSpikeIds) {
            for (const id of fk.triggerSpikeIds) {
              const sp = this.spikes.find((s) => s.def.id === id);
              if (sp) sp.triggered = true;
            }
          }
        }
      } else if (ex.moveProgress < 1) {
        ex.glitchTimer = Math.max(0, ex.glitchTimer - dt);
        ex.moveProgress = Math.min(1, ex.moveProgress + dt * 3.8);
        const t = 1 - Math.pow(1 - ex.moveProgress, 3);
        ex.x = ex.def.x + (fk.moveToX - ex.def.x) * t;
        ex.y = ex.def.y + (fk.moveToY - ex.def.y) * t;
      }
    }
    updateEffects(dt) {
      const solids = this.getActiveSolidRects();
      for (let i = this.shards.length - 1; i >= 0; i--) {
        const sh = this.shards[i];
        sh.life -= dt;
        if (sh.life <= 0) {
          this.shards.splice(i, 1);
          continue;
        }
        sh.vy += PHYSICS.GRAVITY * 0.72 * dt;
        const nx = sh.x + sh.vx * dt;
        const ny = sh.y + sh.vy * dt;
        let bounced = false;
        for (const s of solids) {
          if (nx >= s.x && nx <= s.x + s.w && ny >= s.y && ny <= s.y + s.h) {
            if (sh.y < s.y && sh.vy > 0) {
              sh.y = s.y - 1;
              sh.vy = -sh.vy * 0.52;
              sh.vx *= 0.78;
              sh.vrot *= 0.75;
            } else {
              sh.vx = -sh.vx * 0.55;
            }
            bounced = true;
            break;
          }
        }
        if (!bounced) {
          sh.x = nx;
          sh.y = ny;
        }
        sh.rot += sh.vrot * dt;
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.life -= dt;
        if (sp.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 420 * dt;
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.life -= dt;
        if (r.life <= 0) {
          this.rings.splice(i, 1);
          continue;
        }
        const p = 1 - r.life / r.maxLife;
        r.radius = r.maxRadius * (1 - Math.pow(1 - p, 2));
      }
    }
    updateScarf(dt) {
      const p = this.player;
      const anchorX = p.x + p.w * 0.5 - p.facing * 2;
      const anchorY = p.y + 13;
      p.scarf[0].x = anchorX;
      p.scarf[0].y = anchorY;
      for (let i = 1; i < p.scarf.length; i++) {
        const prev = p.scarf[i - 1];
        const cur = p.scarf[i];
        const targetX = prev.x - p.facing * 5.5;
        const targetY = prev.y + 1.5 + Math.sin(this.elapsed * 12 + i * 1.1) * 1.2;
        cur.x += (targetX - cur.x) * Math.min(1, dt * 22);
        cur.y += (targetY - cur.y) * Math.min(1, dt * 22);
      }
    }
    spawnDust(x, y, count) {
      for (let i = 0; i < count; i++) {
        this.sparks.push({
          x: x + (Math.random() - 0.5) * 10,
          y,
          vx: (Math.random() - 0.5) * 110,
          vy: -30 - Math.random() * 75,
          size: 2.5 + Math.random() * 2,
          color: 3684413,
          life: 0.2 + Math.random() * 0.12,
          maxLife: 0.32
        });
      }
    }
    getSpikeRect(sp) {
      const d = sp.def;
      if (d.dir === "up") {
        const h = d.h * sp.extend;
        return { x: d.x, y: d.y + (d.h - h), w: d.w, h };
      }
      if (d.dir === "down") {
        return { x: d.x, y: d.y, w: d.w, h: d.h * sp.extend };
      }
      if (d.dir === "left") {
        const w = d.w * sp.extend;
        return { x: d.x + (d.w - w), y: d.y, w, h: d.h };
      }
      return { x: d.x, y: d.y, w: d.w * sp.extend, h: d.h };
    }
    getActiveSolidRects() {
      const res = [];
      for (const pl of this.platforms) {
        if (pl.active) {
          res.push({ x: pl.x, y: pl.y, w: pl.w, h: pl.h, plat: pl });
        }
      }
      for (const c of this.crushers) {
        res.push({ x: c.x, y: c.y, w: c.w, h: c.h });
      }
      return res;
    }
    rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
      return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
    }
    circleRectOverlap(cx, cy, r, rect) {
      const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
      const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
      const dx = cx - closestX;
      const dy = cy - closestY;
      return dx * dx + dy * dy <= r * r;
    }
  };

  // src/renderer.ts
  var PALETTE = {
    BG: 15723750,
    GRID: 14670802,
    GRID_BOLD: 13815234,
    INK: 1315862,
    INK_INNER: 2500139,
    CRIMSON: 14231096,
    CRIMSON_DARK: 10032676,
    AMBER: 15046681,
    AMBER_GLOW: 16237906,
    WHITE: 16777215
  };
  var GauntletRenderer = class {
    bgGfx;
    worldGfx;
    fxGfx;
    hintTexts = [];
    scene;
    constructor(scene) {
      this.scene = scene;
      this.bgGfx = scene.add.graphics().setDepth(0);
      this.worldGfx = scene.add.graphics().setDepth(10);
      this.fxGfx = scene.add.graphics().setDepth(20);
    }
    rebuildStaticHints(sim) {
      for (const t of this.hintTexts) t.destroy();
      this.hintTexts = [];
      if (sim.stage.hints) {
        for (const h of sim.stage.hints) {
          const txt = this.scene.add.text(h.x, h.y, h.text, {
            fontFamily: "SpaceMono, monospace",
            fontSize: "13px",
            color: "#5B5850",
            align: "center"
          }).setOrigin(0.5).setDepth(2);
          this.hintTexts.push(txt);
        }
      }
      this.bgGfx.clear();
      const W = sim.stage.worldWidth;
      const H = sim.stage.worldHeight;
      this.bgGfx.fillStyle(PALETTE.BG, 1);
      this.bgGfx.fillRect(-300, -300, W + 600, H + 600);
      this.bgGfx.lineStyle(1, PALETTE.GRID, 0.75);
      const step = 40;
      for (let x = 0; x <= W; x += step) {
        this.bgGfx.beginPath();
        this.bgGfx.moveTo(x, 0);
        this.bgGfx.lineTo(x, H);
        this.bgGfx.strokePath();
      }
      for (let y = 0; y <= H; y += step) {
        this.bgGfx.beginPath();
        this.bgGfx.moveTo(0, y);
        this.bgGfx.lineTo(W, y);
        this.bgGfx.strokePath();
      }
      this.bgGfx.lineStyle(1.5, PALETTE.GRID_BOLD, 0.9);
      for (let x = 0; x <= W; x += 320) {
        this.bgGfx.beginPath();
        this.bgGfx.moveTo(x, 0);
        this.bgGfx.lineTo(x, H);
        this.bgGfx.strokePath();
      }
    }
    render(sim) {
      const g = this.worldGfx;
      const fx = this.fxGfx;
      g.clear();
      fx.clear();
      this.drawSawTracks(g, sim);
      this.drawExit(g, sim);
      this.drawPlatforms(g, sim);
      this.drawCrushers(g, sim);
      this.drawSpikes(g, sim);
      this.drawSaws(g, sim);
      if (sim.player.alive) {
        this.drawStickFigure(g, fx, sim);
      }
      this.drawEffects(fx, sim);
    }
    drawSawTracks(g, sim) {
      for (const saw of sim.saws) {
        const { x1, y1, x2, y2 } = saw.def;
        const dist = Math.hypot(x2 - x1, y2 - y1);
        if (dist < 2) continue;
        g.lineStyle(2, PALETTE.INK, 0.28);
        const dash = 8;
        const count = Math.floor(dist / (dash * 2));
        for (let i = 0; i <= count; i++) {
          const t0 = i * dash * 2 / dist;
          const t1 = Math.min(1, (i * dash * 2 + dash) / dist);
          g.beginPath();
          g.moveTo(x1 + (x2 - x1) * t0, y1 + (y2 - y1) * t0);
          g.lineTo(x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1);
          g.strokePath();
        }
        g.fillStyle(PALETTE.INK, 0.45);
        g.fillCircle(x1, y1, 4);
        g.fillCircle(x2, y2, 4);
      }
    }
    drawPlatforms(g, sim) {
      for (const pl of sim.platforms) {
        if (pl.alpha <= 0.02) continue;
        const shakeX = pl.crumbleState === 1 ? (Math.random() - 0.5) * 4 : 0;
        const shakeY = pl.crumbleState === 1 ? (Math.random() - 0.5) * 2 : 0;
        const x = pl.x + shakeX;
        const y = pl.y + shakeY;
        if (pl.def.kind === "vanish_beat" && !pl.active) {
          g.lineStyle(2, PALETTE.INK, 0.35);
          g.strokeRect(x + 1, y + 1, pl.w - 2, pl.h - 2);
          g.lineStyle(1, PALETTE.INK, 0.18);
          g.beginPath();
          g.moveTo(x + 4, y + 4);
          g.lineTo(x + pl.w - 4, y + pl.h - 4);
          g.moveTo(x + pl.w - 4, y + 4);
          g.lineTo(x + 4, y + pl.h - 4);
          g.strokePath();
          continue;
        }
        g.fillStyle(PALETTE.INK, pl.alpha);
        g.fillRect(x, y, pl.w, pl.h);
        if (pl.w > 16 && pl.h > 16) {
          g.lineStyle(1.5, PALETTE.INK_INNER, pl.alpha);
          g.strokeRect(x + 3, y + 3, pl.w - 6, pl.h - 6);
        }
        if (pl.def.kind === "vanish_beat" && pl.active) {
          const cycle = pl.def.cycleSec ?? 2.4;
          const phase = (sim.elapsed + (pl.def.phaseSec ?? 0)) % cycle;
          const remaining = cycle * 0.54 - phase;
          if (remaining < 0.35) {
            g.lineStyle(2, PALETTE.AMBER, 0.85);
            g.strokeRect(x + 1, y + 1, pl.w - 2, pl.h - 2);
          }
        }
        if (pl.crumbleState >= 1) {
          g.lineStyle(2, PALETTE.BG, pl.alpha);
          g.beginPath();
          g.moveTo(x + pl.w * 0.3, y);
          g.lineTo(x + pl.w * 0.42, y + Math.min(pl.h, 24));
          g.lineTo(x + pl.w * 0.28, y + Math.min(pl.h, 46));
          g.moveTo(x + pl.w * 0.72, y);
          g.lineTo(x + pl.w * 0.62, y + Math.min(pl.h, 28));
          g.strokePath();
        }
      }
    }
    drawCrushers(g, sim) {
      for (const c of sim.crushers) {
        g.fillStyle(PALETTE.INK, 1);
        g.fillRect(c.x, c.y, c.w, c.h);
        g.lineStyle(2.5, PALETTE.CRIMSON, 1);
        g.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2);
        g.fillStyle(PALETTE.CRIMSON, 1);
        if (c.def.dy > 0) {
          const toothW = 16;
          const count = Math.floor(c.w / toothW);
          for (let i = 0; i < count; i++) {
            const tx = c.x + i * toothW;
            g.fillTriangle(tx, c.y + c.h, tx + toothW, c.y + c.h, tx + toothW * 0.5, c.y + c.h + 7);
          }
        } else if (c.def.dx < 0) {
          const toothH = 16;
          const count = Math.floor(c.h / toothH);
          for (let i = 0; i < count; i++) {
            const ty = c.y + i * toothH;
            g.fillTriangle(c.x, ty, c.x, ty + toothH, c.x - 7, ty + toothH * 0.5);
          }
        } else if (c.def.dx > 0) {
          const toothH = 16;
          const count = Math.floor(c.h / toothH);
          for (let i = 0; i < count; i++) {
            const ty = c.y + i * toothH;
            g.fillTriangle(c.x + c.w, ty, c.x + c.w, ty + toothH, c.x + c.w + 7, ty + toothH * 0.5);
          }
        }
      }
    }
    drawSpikes(g, sim) {
      for (const sp of sim.spikes) {
        const d = sp.def;
        if (sp.extend <= 0.02) {
          g.fillStyle(PALETTE.CRIMSON, 0.32);
          if (d.dir === "up") g.fillRect(d.x + 2, d.y + d.h - 2, d.w - 4, 2);
          continue;
        }
        const r = sim.getSpikeRect(sp);
        g.fillStyle(PALETTE.CRIMSON, 1);
        g.lineStyle(1.5, PALETTE.INK, 1);
        if (d.dir === "up") {
          const toothW = 16;
          const count = Math.max(1, Math.round(r.w / toothW));
          const actualW = r.w / count;
          for (let i = 0; i < count; i++) {
            const tx = r.x + i * actualW;
            g.fillTriangle(tx, r.y + r.h, tx + actualW, r.y + r.h, tx + actualW * 0.5, r.y);
            g.strokeTriangle(tx, r.y + r.h, tx + actualW, r.y + r.h, tx + actualW * 0.5, r.y);
          }
        } else if (d.dir === "left") {
          const toothH = 16;
          const count = Math.max(1, Math.round(r.h / toothH));
          const actualH = r.h / count;
          for (let i = 0; i < count; i++) {
            const ty = r.y + i * actualH;
            g.fillTriangle(r.x + r.w, ty, r.x + r.w, ty + actualH, r.x, ty + actualH * 0.5);
            g.strokeTriangle(r.x + r.w, ty, r.x + r.w, ty + actualH, r.x, ty + actualH * 0.5);
          }
        } else if (d.dir === "right") {
          const toothH = 16;
          const count = Math.max(1, Math.round(r.h / toothH));
          const actualH = r.h / count;
          for (let i = 0; i < count; i++) {
            const ty = r.y + i * actualH;
            g.fillTriangle(r.x, ty, r.x, ty + actualH, r.x + r.w, ty + actualH * 0.5);
            g.strokeTriangle(r.x, ty, r.x, ty + actualH, r.x + r.w, ty + actualH * 0.5);
          }
        }
      }
    }
    drawSaws(g, sim) {
      for (const saw of sim.saws) {
        const r = saw.def.radius;
        const teeth = 10;
        g.fillStyle(PALETTE.CRIMSON, 1);
        g.lineStyle(2, PALETTE.INK, 1);
        g.beginPath();
        for (let i = 0; i < teeth * 2; i++) {
          const a = saw.angle + i * Math.PI / teeth;
          const rad = i % 2 === 0 ? r : r * 0.68;
          const px = saw.x + Math.cos(a) * rad;
          const py = saw.y + Math.sin(a) * rad;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.closePath();
        g.fillPath();
        g.strokePath();
        g.fillStyle(PALETTE.INK, 1);
        g.fillCircle(saw.x, saw.y, r * 0.34);
        g.fillStyle(PALETTE.BG, 1);
        g.fillCircle(saw.x, saw.y, r * 0.14);
      }
    }
    drawExit(g, sim) {
      const ex = sim.exit;
      const pulse = 0.5 + 0.5 * Math.sin(sim.elapsed * 5.2);
      const accent = ex.glitchTimer > 0 ? PALETTE.CRIMSON : PALETTE.AMBER;
      g.fillStyle(PALETTE.INK, 1);
      g.fillRect(ex.x - 4, ex.y - 4, ex.w + 8, ex.h + 4);
      g.fillStyle(accent, 0.25 + pulse * 0.2);
      g.fillRect(ex.x, ex.y, ex.w, ex.h);
      g.lineStyle(2.5, accent, 1);
      g.strokeRect(ex.x + 2, ex.y + 2, ex.w - 4, ex.h - 4);
      g.lineStyle(1.5, PALETTE.AMBER_GLOW, 0.85);
      g.strokeRect(ex.x + 8, ex.y + 8, ex.w - 16, ex.h - 14);
      const bx = ex.x + ex.w * 0.5;
      const by = ex.y - 16 - pulse * 4;
      g.fillStyle(accent, 1);
      g.fillTriangle(bx, by - 6, bx + 6, by, bx, by + 6);
      g.fillTriangle(bx, by - 6, bx - 6, by, bx, by + 6);
    }
    drawStickFigure(g, fx, sim) {
      const p = sim.player;
      const cx = p.x + p.w * 0.5;
      const footY = p.y + p.h;
      if (p.scarf.length > 1) {
        g.lineStyle(3.2, PALETTE.CRIMSON, 0.92);
        g.beginPath();
        g.moveTo(p.scarf[0].x, p.scarf[0].y);
        for (let i = 1; i < p.scarf.length; i++) {
          g.lineTo(p.scarf[i].x, p.scarf[i].y);
        }
        g.strokePath();
      }
      const sx = p.squashX;
      const sy = p.squashY;
      const lean = p.onGround ? p.vx / PHYSICS.MOVE_SPEED * 4.5 : p.facing * 2.5;
      const hipX = cx;
      const hipY = footY - 14 * sy;
      const shoulderX = cx + lean;
      const shoulderY = footY - 26 * sy;
      const headX = shoulderX + lean * 0.35;
      const headY = shoulderY - 7.5 * sy;
      g.lineStyle(3.2, PALETTE.INK, 1);
      g.beginPath();
      g.moveTo(hipX, hipY);
      g.lineTo(shoulderX, shoulderY);
      g.strokePath();
      g.fillStyle(PALETTE.INK, 1);
      g.fillCircle(headX, headY, 5.6 * ((sx + sy) * 0.5));
      if (!p.onGround && p.onWall !== 0) {
        const wallDir = p.onWall;
        this.drawLimb(g, hipX, hipY, hipX + wallDir * 6, hipY + 6, hipX + wallDir * 9, footY - 2);
        this.drawLimb(g, hipX, hipY, hipX - wallDir * 4, hipY + 7, hipX - wallDir * 2, footY);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX + wallDir * 8, shoulderY - 3, shoulderX + wallDir * 9, shoulderY - 7);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX - wallDir * 7, shoulderY + 4, shoulderX - wallDir * 10, shoulderY + 9);
      } else if (!p.onGround) {
        const tuck = p.vy < 0 ? -4 : 3;
        this.drawLimb(g, hipX, hipY, hipX + p.facing * 5, hipY + 6 + tuck * 0.4, hipX + p.facing * 2, footY - 2 + tuck * 0.5);
        this.drawLimb(g, hipX, hipY, hipX - p.facing * 5, hipY + 7, hipX - p.facing * 7, footY - 1);
        if (p.slashTimer > 0) {
          this.drawLimb(g, shoulderX, shoulderY, shoulderX + p.facing * 5, shoulderY + 10, shoulderX, shoulderY + 18);
          this.drawLimb(g, shoulderX, shoulderY, shoulderX - p.facing * 7, shoulderY - 3, shoulderX - p.facing * 10, shoulderY + 2);
        } else {
          this.drawLimb(g, shoulderX, shoulderY, shoulderX + p.facing * 7, shoulderY - 4, shoulderX + p.facing * 10, shoulderY - 8);
          this.drawLimb(g, shoulderX, shoulderY, shoulderX - p.facing * 7, shoulderY - 2, shoulderX - p.facing * 9, shoulderY + 4);
        }
      } else if (Math.abs(p.vx) > 25) {
        const phase = p.runCycle;
        const s1 = Math.sin(phase);
        const s2 = Math.sin(phase + Math.PI);
        this.drawLimb(g, hipX, hipY, hipX + s1 * 7, hipY + 7, hipX + s1 * 10, footY);
        this.drawLimb(g, hipX, hipY, hipX + s2 * 7, hipY + 7, hipX + s2 * 10, footY);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX + s2 * 7, shoulderY + 5, shoulderX + s2 * 10, shoulderY + 10);
        this.drawLimb(g, shoulderX, shoulderY, shoulderX + s1 * 7, shoulderY + 5, shoulderX + s1 * 10, shoulderY + 10);
      } else {
        const breath = Math.sin(p.runCycle) * 1.1;
        this.drawLimb(g, hipX, hipY, hipX - 4, hipY + 7, hipX - 5, footY);
        this.drawLimb(g, hipX, hipY, hipX + 4, hipY + 7, hipX + 5, footY);
        this.drawLimb(g, shoulderX, shoulderY + breath, shoulderX - 6, shoulderY + 6, shoulderX - 7, shoulderY + 12);
        this.drawLimb(g, shoulderX, shoulderY + breath, shoulderX + 6, shoulderY + 6, shoulderX + 7, shoulderY + 12);
      }
      if (p.slashTimer > 0) {
        const progress = 1 - p.slashTimer / PHYSICS.SLASH_DURATION;
        const alpha = Math.max(0, 1 - progress * 0.7);
        const arcX = cx;
        const arcY = footY + 4;
        const rad = 24;
        fx.lineStyle(6, PALETTE.AMBER, alpha * 0.9);
        fx.beginPath();
        fx.arc(arcX, arcY - 6, rad, Math.PI * 0.14, Math.PI * 0.86, false);
        fx.strokePath();
        fx.lineStyle(2.5, PALETTE.WHITE, alpha);
        fx.beginPath();
        fx.arc(arcX, arcY - 6, rad - 2, Math.PI * 0.18, Math.PI * 0.82, false);
        fx.strokePath();
      }
    }
    drawLimb(g, x0, y0, x1, y1, x2, y2) {
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x1, y1);
      g.lineTo(x2, y2);
      g.strokePath();
    }
    drawEffects(fx, sim) {
      for (const r of sim.rings) {
        const a = Math.max(0, r.life / r.maxLife);
        fx.lineStyle(3.5 * a + 1, r.color, a);
        fx.strokeCircle(r.x, r.y, r.radius);
      }
      for (const sp of sim.sparks) {
        const a = Math.max(0, sp.life / sp.maxLife);
        fx.fillStyle(sp.color, a);
        fx.fillRect(sp.x - sp.size * 0.5, sp.y - sp.size * 0.5, sp.size, sp.size);
      }
      for (const sh of sim.shards) {
        const a = Math.min(1, sh.life / sh.maxLife * 1.4);
        if (sh.kind === "head") {
          fx.fillStyle(sh.color, a);
          fx.fillCircle(sh.x, sh.y, sh.size * 0.85);
        } else if (sh.kind === "line") {
          const dx = Math.cos(sh.rot) * sh.size;
          const dy = Math.sin(sh.rot) * sh.size;
          fx.lineStyle(2.8, sh.color, a);
          fx.beginPath();
          fx.moveTo(sh.x - dx, sh.y - dy);
          fx.lineTo(sh.x + dx, sh.y + dy);
          fx.strokePath();
        } else {
          const r = sh.size;
          const x1 = sh.x + Math.cos(sh.rot) * r;
          const y1 = sh.y + Math.sin(sh.rot) * r;
          const x2 = sh.x + Math.cos(sh.rot + 2.1) * r;
          const y2 = sh.y + Math.sin(sh.rot + 2.1) * r;
          const x3 = sh.x + Math.cos(sh.rot + 4.2) * r;
          const y3 = sh.y + Math.sin(sh.rot + 4.2) * r;
          fx.fillStyle(sh.color, a);
          fx.fillTriangle(x1, y1, x2, y2, x3, y3);
        }
      }
    }
    destroy() {
      for (const t of this.hintTexts) t.destroy();
      this.hintTexts = [];
      this.bgGfx.destroy();
      this.worldGfx.destroy();
      this.fxGfx.destroy();
    }
  };

  // src/scenes/GauntletScene.ts
  var GauntletScene = class extends import_phaser.default.Scene {
    sim;
    gauntletRenderer;
    eventsBus;
    audio;
    screen = "title";
    stageIndex = 0;
    totalDeaths = 0;
    totalRunTime = 0;
    stageTime = 0;
    paused = false;
    keys;
    prevJumpHeld = false;
    prevSlashHeld = false;
    pointerSlashQueued = false;
    camX = 0;
    camY = 0;
    hudEmitAccum = 0;
    resizeHandler;
    constructor() {
      super({ key: "GauntletScene" });
    }
    init(data) {
      if (data?.eventsBus) this.eventsBus = data.eventsBus;
      if (data?.audio) this.audio = data.audio;
    }
    create() {
      this.screen = "title";
      this.stageIndex = 0;
      this.totalDeaths = 0;
      this.totalRunTime = 0;
      this.stageTime = 0;
      this.paused = false;
      this.prevJumpHeld = false;
      this.prevSlashHeld = false;
      this.pointerSlashQueued = false;
      this.gauntletRenderer = new GauntletRenderer(this);
      this.loadStageInternal(0, false);
      const kb = this.input.keyboard;
      this.keys = {
        left: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT, false),
        right: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT, false),
        up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP, false),
        down: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN, false),
        a: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A, false),
        d: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D, false),
        w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W, false),
        s: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S, false),
        space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE, false),
        z: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.Z, false),
        j: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.J, false),
        x: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.X, false),
        shift: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SHIFT, false),
        r: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.R, false),
        m: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.M, false)
      };
      this.input.on("pointerdown", () => {
        if (this.screen === "playing" && !this.paused) {
          this.audio?.unlockAndStartBgm();
          this.pointerSlashQueued = true;
        }
      });
      this.keys.r.on("down", () => {
        if (this.screen === "playing") {
          this.restartCurrentStage();
        }
      });
      this.keys.m.on("down", () => {
        if (this.audio) {
          const muted = this.audio.toggleMute();
          this.eventsBus?.emit("mute-changed", muted);
        }
      });
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        setTouchControls(null);
        this.gauntletRenderer?.destroy();
      });
      setTouchControls(null);
      this.emitHud();
      this.eventsBus?.emit("scene-ready", this);
    }
    startNewRun(startStage = 0) {
      this.audio?.unlockAndStartBgm();
      this.totalDeaths = 0;
      this.totalRunTime = 0;
      this.stageTime = 0;
      this.paused = false;
      this.screen = "playing";
      this.loadStageInternal(Math.max(0, Math.min(startStage, STAGES.length - 1)), false);
      this.enableTouchGamepad();
      this.emitHud();
    }
    loadStage(index) {
      const clamped = Math.max(0, Math.min(index, STAGES.length - 1));
      this.stageTime = 0;
      this.screen = "playing";
      this.loadStageInternal(clamped, false);
      this.enableTouchGamepad();
      this.emitHud();
    }
    nextStage() {
      this.audio?.unlockAndStartBgm();
      if (this.stageIndex + 1 < STAGES.length) {
        this.stageIndex += 1;
        this.stageTime = 0;
        this.screen = "playing";
        this.loadStageInternal(this.stageIndex, false);
        this.enableTouchGamepad();
        this.emitHud();
      } else {
        this.screen = "gameover";
        setTouchControls(null);
        this.emitHud();
        this.eventsBus?.emit("victory", this.getSnapshot());
      }
    }
    restartCurrentStage() {
      if (!this.sim) return;
      this.sim.resetStage(false);
      this.emitHud();
    }
    enableTouchGamepad() {
      setTouchControls({
        dpad: "arrows",
        a: { label: "JUMP", key: "Space" },
        b: { label: "POGO", key: "KeyZ" }
      });
    }
    loadStageInternal(index, keepShards) {
      this.stageIndex = index;
      const def = STAGES[index];
      this.sim = new StageSimulation(def, {
        onJump: () => this.audio?.playJump(),
        onWallJump: () => this.audio?.playWallJump(),
        onSlash: () => this.audio?.playSlash(),
        onPogo: () => {
          this.audio?.playPogo();
          navigator.vibrate?.(12);
        },
        onDeath: () => {
          this.totalDeaths += 1;
          this.audio?.playDeath();
          navigator.vibrate?.(25);
          this.emitHud();
        },
        onTrap: () => this.audio?.playTrap(),
        onCrumble: () => this.audio?.playCrumble(),
        onStageClear: () => this.handleStageClear()
      });
      if (!keepShards) {
        this.sim.shards = [];
      }
      this.gauntletRenderer.rebuildStaticHints(this.sim);
      this.camX = this.sim.player.x + 120;
      this.camY = this.sim.player.y - 40;
      this.updateCameraLayout();
    }
    handleStageClear() {
      this.audio?.playClear();
      navigator.vibrate?.([15, 40, 25]);
      setTouchControls(null);
      if (this.stageIndex + 1 >= STAGES.length) {
        this.screen = "gameover";
        this.emitHud();
        this.eventsBus?.emit("victory", this.getSnapshot());
      } else {
        this.screen = "stage_clear";
        this.emitHud();
        this.eventsBus?.emit("stage-clear", this.getSnapshot());
      }
    }
    updateCameraLayout() {
      if (!this.cameras?.main || !this.sim) return;
      const cam = this.cameras.main;
      const vw = this.scale.width || 1280;
      const vh = this.scale.height || 720;
      const targetH = this.sim.stage.worldHeight;
      const zoomY = vh / targetH;
      const zoomX = vw / 1020;
      const zoom = Math.max(0.55, Math.min(1.65, Math.min(zoomY * 1.04, zoomX * 1.15)));
      cam.setZoom(zoom);
      cam.setBounds(0, 0, this.sim.stage.worldWidth, this.sim.stage.worldHeight);
    }
    pollInput() {
      let left = this.keys.left.isDown || this.keys.a.isDown;
      let right = this.keys.right.isDown || this.keys.d.isDown;
      let down = this.keys.down.isDown || this.keys.s.isDown;
      let jumpHeld = this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown;
      let slashHeld = this.keys.z.isDown || this.keys.j.isDown || this.keys.x.isDown || this.keys.shift.isDown;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        if (pad.axes[0] < -0.35 || pad.buttons[14]?.pressed) left = true;
        if (pad.axes[0] > 0.35 || pad.buttons[15]?.pressed) right = true;
        if (pad.axes[1] > 0.45 || pad.buttons[13]?.pressed) down = true;
        if (pad.buttons[0]?.pressed || pad.buttons[12]?.pressed) jumpHeld = true;
        if (pad.buttons[2]?.pressed || pad.buttons[1]?.pressed || pad.buttons[5]?.pressed) {
          slashHeld = true;
        }
      }
      const jumpPressed = jumpHeld && !this.prevJumpHeld;
      const slashPressed = slashHeld && !this.prevSlashHeld || this.pointerSlashQueued;
      this.prevJumpHeld = jumpHeld;
      this.prevSlashHeld = slashHeld;
      this.pointerSlashQueued = false;
      return { left, right, down, jumpHeld, jumpPressed, slashPressed };
    }
    update(_time, delta) {
      if (this.paused || !this.sim) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepFixed(seconds) {
      const stepSize = 1 / 60;
      let rem = Math.max(0, seconds);
      while (rem > 1e-4) {
        const dt = Math.min(stepSize, rem);
        this.stepSimulation(dt);
        rem -= dt;
      }
    }
    stepSimulation(dt) {
      const isDemo = this.screen !== "playing";
      const input = isDemo ? { left: false, right: false, down: false, jumpHeld: false, jumpPressed: false, slashPressed: false } : this.pollInput();
      if (!isDemo) {
        this.totalRunTime += dt;
        this.stageTime += dt;
      }
      this.sim.step(dt, input, isDemo);
      const p = this.sim.player;
      const targetX = isDemo ? 560 : p.x + p.w * 0.5 + p.facing * 70;
      const targetY = isDemo ? 350 : p.y + p.h * 0.5 - 24;
      const lerp = Math.min(1, dt * 8.5);
      this.camX += (targetX - this.camX) * lerp;
      this.camY += (targetY - this.camY) * lerp;
      let shakeX = 0;
      let shakeY = 0;
      if (this.sim.shakeTimer > 0) {
        const mag = this.sim.shakeIntensity * (this.sim.shakeTimer / 0.22);
        shakeX = (Math.random() - 0.5) * 2 * mag;
        shakeY = (Math.random() - 0.5) * 2 * mag;
      }
      this.cameras.main.centerOn(this.camX + shakeX, this.camY + shakeY);
      this.gauntletRenderer.render(this.sim);
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.08) {
        this.hudEmitAccum = 0;
        this.emitHud();
      }
    }
    getSnapshot() {
      return {
        screen: this.screen,
        stageIndex: this.stageIndex,
        stageCount: STAGES.length,
        stageName: this.sim?.stage.name ?? STAGES[0].name,
        deaths: this.totalDeaths,
        runTimeSec: this.totalRunTime,
        stageDeaths: this.sim?.deathsInStage ?? 0,
        stageTimeSec: this.stageTime
      };
    }
    emitHud() {
      this.eventsBus?.emit("hud-update", this.getSnapshot());
    }
  };

  // src/main.ts
  var SAVE_KEY = "cruel_gauntlet_records_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    bestTimeMs: null,
    fewestDeaths: null,
    unlockedStage: 0
  };
  function formatTime(sec) {
    const safe = Math.max(0, Number.isFinite(sec) ? sec : 0);
    const mins = Math.floor(safe / 60);
    const rem = safe - mins * 60;
    const whole = Math.floor(rem);
    const tenths = Math.floor((rem - whole) * 10);
    return `${String(mins).padStart(2, "0")}:${String(whole).padStart(2, "0")}.${tenths}`;
  }
  function computeRank(deaths, timeSec) {
    if (deaths <= 5 && timeSec <= 95) return "S";
    if (deaths <= 15 && timeSec <= 150) return "A";
    if (deaths <= 35) return "B";
    return "C";
  }
  async function hydrateRecords() {
    const raw = await loadState(SAVE_KEY, null);
    if (!raw || typeof raw !== "object") {
      return { ...DEFAULT_SAVE };
    }
    return {
      schemaVersion: 1,
      bestTimeMs: typeof raw.bestTimeMs === "number" && Number.isFinite(raw.bestTimeMs) ? raw.bestTimeMs : null,
      fewestDeaths: typeof raw.fewestDeaths === "number" && Number.isFinite(raw.fewestDeaths) ? raw.fewestDeaths : null,
      unlockedStage: typeof raw.unlockedStage === "number" && Number.isFinite(raw.unlockedStage) ? Math.max(0, Math.min(4, Math.floor(raw.unlockedStage))) : 0
    };
  }
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GauntletAudio();
    void audio.preload();
    let records = await hydrateRecords();
    const eventsBus = new eventemitter3_default();
    const hudBar = document.getElementById("hud-bar");
    const hudStageNum = document.getElementById("hud-stage-num");
    const hudStageName = document.getElementById("hud-stage-name");
    const hudDeaths = document.getElementById("hud-deaths");
    const hudTime = document.getElementById("hud-time");
    const btnRestart = document.getElementById("btn-restart");
    const btnMute = document.getElementById("btn-mute");
    const titleScreen = document.getElementById("title-screen");
    const controlsCopy = document.getElementById("controls-copy");
    const btnPlay = document.getElementById("btn-play");
    const btnContinue = document.getElementById("btn-continue");
    const titleBest = document.getElementById("title-best");
    const clearScreen = document.getElementById("clear-screen");
    const clearKicker = document.getElementById("clear-kicker");
    const clearTitle = document.getElementById("clear-title");
    const clearDeaths = document.getElementById("clear-deaths");
    const clearTime = document.getElementById("clear-time");
    const btnNextStage = document.getElementById("btn-next-stage");
    const victoryScreen = document.getElementById("victory-screen");
    const victoryRank = document.getElementById("victory-rank");
    const victoryTime = document.getElementById("victory-time");
    const victoryDeaths = document.getElementById("victory-deaths");
    const victoryBestTime = document.getElementById("victory-best-time");
    const victoryBestDeaths = document.getElementById("victory-best-deaths");
    const btnPlayAgain = document.getElementById("btn-play-again");
    if (window.matchMedia?.("(pointer: coarse)").matches) {
      controlsCopy.innerHTML = "<span><b>MOVE</b> D-Pad</span><span><b>JUMP / WALL-JUMP</b> A Button</span><span><b>POGO SLASH</b> B Button / Tap</span>";
    }
    function refreshTitleRecords() {
      if (records.unlockedStage > 0) {
        btnContinue.style.display = "inline-block";
        btnContinue.textContent = `STAGE ${records.unlockedStage + 1}`;
      } else {
        btnContinue.style.display = "none";
      }
      if (records.bestTimeMs !== null) {
        titleBest.textContent = `BEST RUN: ${formatTime(records.bestTimeMs / 1e3)}  \u2022  FEWEST DEATHS: ${records.fewestDeaths ?? 0}`;
      } else {
        titleBest.textContent = "";
      }
    }
    refreshTitleRecords();
    btnPlay.disabled = true;
    btnContinue.disabled = true;
    let activeScene = null;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      backgroundColor: "#EFECE6",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        pixelArt: false,
        roundPixels: false
      },
      scene: [GauntletScene]
    });
    game.scene.start("GauntletScene", { eventsBus, audio });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    function syncScreens(snap) {
      titleScreen.classList.toggle("visible", snap.screen === "title");
      clearScreen.classList.toggle("visible", snap.screen === "stage_clear");
      victoryScreen.classList.toggle("visible", snap.screen === "gameover");
      hudBar.classList.toggle("visible", snap.screen === "playing");
      hudStageNum.textContent = `STAGE ${snap.stageIndex + 1}/${snap.stageCount}`;
      hudStageName.textContent = snap.stageName;
      hudDeaths.textContent = String(snap.deaths);
      hudTime.textContent = formatTime(snap.runTimeSec);
    }
    eventsBus.on("scene-ready", (scene) => {
      activeScene = scene;
      btnPlay.disabled = false;
      btnContinue.disabled = false;
      btnMute.textContent = audio.isMuted() ? "MUTE" : "SFX";
      syncScreens(scene.getSnapshot());
    });
    eventsBus.on("hud-update", (snap) => {
      syncScreens(snap);
    });
    eventsBus.on("mute-changed", (muted) => {
      btnMute.textContent = muted ? "MUTE" : "SFX";
    });
    eventsBus.on("stage-clear", async (snap) => {
      clearKicker.textContent = `STAGE ${snap.stageIndex + 1} CLEARED`;
      clearTitle.textContent = snap.stageName;
      clearDeaths.textContent = `DEATHS: ${snap.stageDeaths}`;
      clearTime.textContent = `TIME: ${formatTime(snap.stageTimeSec)}`;
      const nextIdx = Math.min(snap.stageCount - 1, snap.stageIndex + 1);
      if (nextIdx > records.unlockedStage) {
        records = { ...records, unlockedStage: nextIdx };
        await saveState(SAVE_KEY, records);
        refreshTitleRecords();
      }
    });
    eventsBus.on("victory", async (snap) => {
      const timeMs = Math.round(snap.runTimeSec * 1e3);
      const bestTimeMs = records.bestTimeMs === null ? timeMs : Math.min(records.bestTimeMs, timeMs);
      const fewestDeaths = records.fewestDeaths === null ? snap.deaths : Math.min(records.fewestDeaths, snap.deaths);
      records = {
        schemaVersion: 1,
        bestTimeMs,
        fewestDeaths,
        unlockedStage: snap.stageCount - 1
      };
      await saveState(SAVE_KEY, records);
      refreshTitleRecords();
      victoryRank.textContent = computeRank(snap.deaths, snap.runTimeSec);
      victoryTime.textContent = formatTime(snap.runTimeSec);
      victoryDeaths.textContent = String(snap.deaths);
      victoryBestTime.textContent = formatTime(bestTimeMs / 1e3);
      victoryBestDeaths.textContent = String(fewestDeaths);
    });
    btnPlay.addEventListener("click", () => {
      activeScene?.startNewRun(0);
    });
    btnContinue.addEventListener("click", () => {
      activeScene?.startNewRun(records.unlockedStage);
    });
    btnNextStage.addEventListener("click", () => {
      activeScene?.nextStage();
    });
    btnPlayAgain.addEventListener("click", () => {
      activeScene?.startNewRun(0);
    });
    btnRestart.addEventListener("click", () => {
      activeScene?.restartCurrentStage();
    });
    btnMute.addEventListener("click", () => {
      audio.unlockAndStartBgm();
      const muted = audio.toggleMute();
      btnMute.textContent = muted ? "MUTE" : "SFX";
    });
    window.addEventListener("keydown", (e) => {
      if (!activeScene) return;
      if (activeScene.screen === "stage_clear" && (e.code === "Space" || e.code === "Enter")) {
        e.preventDefault();
        activeScene.nextStage();
      } else if (activeScene.screen === "title" && e.code === "Enter") {
        e.preventDefault();
        activeScene.startNewRun(0);
      }
    });
    window.game = {
      get state() {
        const sc = activeScene;
        const p = sc?.sim?.player;
        return {
          screen: sc?.screen ?? "title",
          score: sc ? sc.stageIndex * 1e3 : 0,
          lives: 99,
          stageIndex: sc?.stageIndex ?? 0,
          stageCount: 5,
          stageName: sc?.sim?.stage.name ?? "TRUST NOTHING",
          deaths: sc?.totalDeaths ?? 0,
          runTimeSec: sc?.totalRunTime ?? 0,
          player: {
            x: p?.x ?? 0,
            y: p?.y ?? 0,
            vx: p?.vx ?? 0,
            vy: p?.vy ?? 0,
            onGround: p?.onGround ?? false,
            onWall: p?.onWall ?? 0,
            alive: p?.alive ?? true,
            slashing: (p?.slashTimer ?? 0) > 0
          }
        };
      },
      sim(seconds) {
        activeScene?.stepFixed(seconds);
      },
      pause() {
        if (activeScene) activeScene.paused = true;
      },
      resume() {
        if (activeScene) activeScene.paused = false;
      },
      loadStage(index) {
        activeScene?.loadStage(index);
      },
      startNewRun() {
        activeScene?.startNewRun(0);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUVIS1lYWi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9HYXVudGxldFNjZW5lLnRzIiwgIi4uL3NyYy9zdGFnZXMudHMiLCAiLi4vc3JjL3BoeXNpY3MudHMiLCAiLi4vc3JjL3JlbmRlcmVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IEdhdW50bGV0QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEdhdW50bGV0U2NlbmUsIHR5cGUgSHVkU25hcHNob3QgfSBmcm9tICcuL3NjZW5lcy9HYXVudGxldFNjZW5lJztcbmltcG9ydCB0eXBlIHsgU2F2ZVJlY29yZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdjcnVlbF9nYXVudGxldF9yZWNvcmRzX3YxJztcbmNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZVJlY29yZCA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgYmVzdFRpbWVNczogbnVsbCxcbiAgZmV3ZXN0RGVhdGhzOiBudWxsLFxuICB1bmxvY2tlZFN0YWdlOiAwLFxufTtcblxuZnVuY3Rpb24gZm9ybWF0VGltZShzZWM6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IHNhZmUgPSBNYXRoLm1heCgwLCBOdW1iZXIuaXNGaW5pdGUoc2VjKSA/IHNlYyA6IDApO1xuICBjb25zdCBtaW5zID0gTWF0aC5mbG9vcihzYWZlIC8gNjApO1xuICBjb25zdCByZW0gPSBzYWZlIC0gbWlucyAqIDYwO1xuICBjb25zdCB3aG9sZSA9IE1hdGguZmxvb3IocmVtKTtcbiAgY29uc3QgdGVudGhzID0gTWF0aC5mbG9vcigocmVtIC0gd2hvbGUpICogMTApO1xuICByZXR1cm4gYCR7U3RyaW5nKG1pbnMpLnBhZFN0YXJ0KDIsICcwJyl9OiR7U3RyaW5nKHdob2xlKS5wYWRTdGFydCgyLCAnMCcpfS4ke3RlbnRoc31gO1xufVxuXG5mdW5jdGlvbiBjb21wdXRlUmFuayhkZWF0aHM6IG51bWJlciwgdGltZVNlYzogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKGRlYXRocyA8PSA1ICYmIHRpbWVTZWMgPD0gOTUpIHJldHVybiAnUyc7XG4gIGlmIChkZWF0aHMgPD0gMTUgJiYgdGltZVNlYyA8PSAxNTApIHJldHVybiAnQSc7XG4gIGlmIChkZWF0aHMgPD0gMzUpIHJldHVybiAnQic7XG4gIHJldHVybiAnQyc7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGh5ZHJhdGVSZWNvcmRzKCk6IFByb21pc2U8U2F2ZVJlY29yZD4ge1xuICBjb25zdCByYXcgPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxTYXZlUmVjb3JkPiB8IG51bGw+KFNBVkVfS0VZLCBudWxsKTtcbiAgaWYgKCFyYXcgfHwgdHlwZW9mIHJhdyAhPT0gJ29iamVjdCcpIHtcbiAgICByZXR1cm4geyAuLi5ERUZBVUxUX1NBVkUgfTtcbiAgfVxuICByZXR1cm4ge1xuICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgYmVzdFRpbWVNczogdHlwZW9mIHJhdy5iZXN0VGltZU1zID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUocmF3LmJlc3RUaW1lTXMpID8gcmF3LmJlc3RUaW1lTXMgOiBudWxsLFxuICAgIGZld2VzdERlYXRoczpcbiAgICAgIHR5cGVvZiByYXcuZmV3ZXN0RGVhdGhzID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUocmF3LmZld2VzdERlYXRocykgPyByYXcuZmV3ZXN0RGVhdGhzIDogbnVsbCxcbiAgICB1bmxvY2tlZFN0YWdlOlxuICAgICAgdHlwZW9mIHJhdy51bmxvY2tlZFN0YWdlID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUocmF3LnVubG9ja2VkU3RhZ2UpXG4gICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oNCwgTWF0aC5mbG9vcihyYXcudW5sb2NrZWRTdGFnZSkpKVxuICAgICAgICA6IDAsXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIENvbnRpbnVlIGV2ZW4gaWYgZm9udCByZWFkaW5lc3MgcmVqZWN0c1xuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgR2F1bnRsZXRBdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBsZXQgcmVjb3JkcyA9IGF3YWl0IGh5ZHJhdGVSZWNvcmRzKCk7XG4gIGNvbnN0IGV2ZW50c0J1cyA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcblxuICAvLyBET00gcmVmZXJlbmNlc1xuICBjb25zdCBodWRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJhcicpITtcbiAgY29uc3QgaHVkU3RhZ2VOdW0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXN0YWdlLW51bScpITtcbiAgY29uc3QgaHVkU3RhZ2VOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFnZS1uYW1lJykhO1xuICBjb25zdCBodWREZWF0aHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRlYXRocycpITtcbiAgY29uc3QgaHVkVGltZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGltZScpITtcbiAgY29uc3QgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3QgdGl0bGVTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtc2NyZWVuJykhO1xuICBjb25zdCBjb250cm9sc0NvcHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJvbHMtY29weScpITtcbiAgY29uc3QgYnRuUGxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBidG5Db250aW51ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgdGl0bGVCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QnKSE7XG5cbiAgY29uc3QgY2xlYXJTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xlYXItc2NyZWVuJykhO1xuICBjb25zdCBjbGVhcktpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbGVhci1raWNrZXInKSE7XG4gIGNvbnN0IGNsZWFyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xlYXItdGl0bGUnKSE7XG4gIGNvbnN0IGNsZWFyRGVhdGhzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NsZWFyLWRlYXRocycpITtcbiAgY29uc3QgY2xlYXJUaW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NsZWFyLXRpbWUnKSE7XG4gIGNvbnN0IGJ0bk5leHRTdGFnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV4dC1zdGFnZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0IHZpY3RvcnlTY3JlZW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS1zY3JlZW4nKSE7XG4gIGNvbnN0IHZpY3RvcnlSYW5rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3RvcnktcmFuaycpITtcbiAgY29uc3QgdmljdG9yeVRpbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS10aW1lJykhO1xuICBjb25zdCB2aWN0b3J5RGVhdGhzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3RvcnktZGVhdGhzJykhO1xuICBjb25zdCB2aWN0b3J5QmVzdFRpbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS1iZXN0LXRpbWUnKSE7XG4gIGNvbnN0IHZpY3RvcnlCZXN0RGVhdGhzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3RvcnktYmVzdC1kZWF0aHMnKSE7XG4gIGNvbnN0IGJ0blBsYXlBZ2FpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIC8vIERldmljZS1hd2FyZSBjb250cm9sIHByb21wdFxuICBpZiAod2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzKSB7XG4gICAgY29udHJvbHNDb3B5LmlubmVySFRNTCA9XG4gICAgICAnPHNwYW4+PGI+TU9WRTwvYj4gRC1QYWQ8L3NwYW4+PHNwYW4+PGI+SlVNUCAvIFdBTEwtSlVNUDwvYj4gQSBCdXR0b248L3NwYW4+PHNwYW4+PGI+UE9HTyBTTEFTSDwvYj4gQiBCdXR0b24gLyBUYXA8L3NwYW4+JztcbiAgfVxuXG4gIGZ1bmN0aW9uIHJlZnJlc2hUaXRsZVJlY29yZHMoKTogdm9pZCB7XG4gICAgaWYgKHJlY29yZHMudW5sb2NrZWRTdGFnZSA+IDApIHtcbiAgICAgIGJ0bkNvbnRpbnVlLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWJsb2NrJztcbiAgICAgIGJ0bkNvbnRpbnVlLnRleHRDb250ZW50ID0gYFNUQUdFICR7cmVjb3Jkcy51bmxvY2tlZFN0YWdlICsgMX1gO1xuICAgIH0gZWxzZSB7XG4gICAgICBidG5Db250aW51ZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH1cbiAgICBpZiAocmVjb3Jkcy5iZXN0VGltZU1zICE9PSBudWxsKSB7XG4gICAgICB0aXRsZUJlc3QudGV4dENvbnRlbnQgPSBgQkVTVCBSVU46ICR7Zm9ybWF0VGltZShyZWNvcmRzLmJlc3RUaW1lTXMgLyAxMDAwKX0gIFx1MjAyMiAgRkVXRVNUIERFQVRIUzogJHtyZWNvcmRzLmZld2VzdERlYXRocyA/PyAwfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRpdGxlQmVzdC50ZXh0Q29udGVudCA9ICcnO1xuICAgIH1cbiAgfVxuICByZWZyZXNoVGl0bGVSZWNvcmRzKCk7XG5cbiAgLy8gRGlzYWJsZSBzdGFydCBidXR0b25zIHVudGlsIHNjZW5lIGZpbmlzaGVzIGNyZWF0ZSgpXG4gIGJ0blBsYXkuZGlzYWJsZWQgPSB0cnVlO1xuICBidG5Db250aW51ZS5kaXNhYmxlZCA9IHRydWU7XG5cbiAgbGV0IGFjdGl2ZVNjZW5lOiBHYXVudGxldFNjZW5lIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRUZFQ0U2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBwaXhlbEFydDogZmFsc2UsXG4gICAgICByb3VuZFBpeGVsczogZmFsc2UsXG4gICAgfSxcbiAgICBzY2VuZTogW0dhdW50bGV0U2NlbmVdLFxuICB9KTtcblxuICAvLyBQYXNzIHNoYXJlZCBhdWRpbyArIGV2ZW50IGJ1cyBpbnRvIHNjZW5lIHN0YXJ0XG4gIGdhbWUuc2NlbmUuc3RhcnQoJ0dhdW50bGV0U2NlbmUnLCB7IGV2ZW50c0J1cywgYXVkaW8gfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIGZ1bmN0aW9uIHN5bmNTY3JlZW5zKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGl0bGVTY3JlZW4uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICBjbGVhclNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc25hcC5zY3JlZW4gPT09ICdzdGFnZV9jbGVhcicpO1xuICAgIHZpY3RvcnlTY3JlZW4uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKTtcbiAgICBodWRCYXIuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuXG4gICAgaHVkU3RhZ2VOdW0udGV4dENvbnRlbnQgPSBgU1RBR0UgJHtzbmFwLnN0YWdlSW5kZXggKyAxfS8ke3NuYXAuc3RhZ2VDb3VudH1gO1xuICAgIGh1ZFN0YWdlTmFtZS50ZXh0Q29udGVudCA9IHNuYXAuc3RhZ2VOYW1lO1xuICAgIGh1ZERlYXRocy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRlYXRocyk7XG4gICAgaHVkVGltZS50ZXh0Q29udGVudCA9IGZvcm1hdFRpbWUoc25hcC5ydW5UaW1lU2VjKTtcbiAgfVxuXG4gIGV2ZW50c0J1cy5vbignc2NlbmUtcmVhZHknLCAoc2NlbmU6IEdhdW50bGV0U2NlbmUpID0+IHtcbiAgICBhY3RpdmVTY2VuZSA9IHNjZW5lO1xuICAgIGJ0blBsYXkuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICBidG5Db250aW51ZS5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIGJ0bk11dGUudGV4dENvbnRlbnQgPSBhdWRpby5pc011dGVkKCkgPyAnTVVURScgOiAnU0ZYJztcbiAgICBzeW5jU2NyZWVucyhzY2VuZS5nZXRTbmFwc2hvdCgpKTtcbiAgfSk7XG5cbiAgZXZlbnRzQnVzLm9uKCdodWQtdXBkYXRlJywgKHNuYXA6IEh1ZFNuYXBzaG90KSA9PiB7XG4gICAgc3luY1NjcmVlbnMoc25hcCk7XG4gIH0pO1xuXG4gIGV2ZW50c0J1cy5vbignbXV0ZS1jaGFuZ2VkJywgKG11dGVkOiBib29sZWFuKSA9PiB7XG4gICAgYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gIH0pO1xuXG4gIGV2ZW50c0J1cy5vbignc3RhZ2UtY2xlYXInLCBhc3luYyAoc25hcDogSHVkU25hcHNob3QpID0+IHtcbiAgICBjbGVhcktpY2tlci50ZXh0Q29udGVudCA9IGBTVEFHRSAke3NuYXAuc3RhZ2VJbmRleCArIDF9IENMRUFSRURgO1xuICAgIGNsZWFyVGl0bGUudGV4dENvbnRlbnQgPSBzbmFwLnN0YWdlTmFtZTtcbiAgICBjbGVhckRlYXRocy50ZXh0Q29udGVudCA9IGBERUFUSFM6ICR7c25hcC5zdGFnZURlYXRoc31gO1xuICAgIGNsZWFyVGltZS50ZXh0Q29udGVudCA9IGBUSU1FOiAke2Zvcm1hdFRpbWUoc25hcC5zdGFnZVRpbWVTZWMpfWA7XG5cbiAgICBjb25zdCBuZXh0SWR4ID0gTWF0aC5taW4oc25hcC5zdGFnZUNvdW50IC0gMSwgc25hcC5zdGFnZUluZGV4ICsgMSk7XG4gICAgaWYgKG5leHRJZHggPiByZWNvcmRzLnVubG9ja2VkU3RhZ2UpIHtcbiAgICAgIHJlY29yZHMgPSB7IC4uLnJlY29yZHMsIHVubG9ja2VkU3RhZ2U6IG5leHRJZHggfTtcbiAgICAgIGF3YWl0IHNhdmVTdGF0ZShTQVZFX0tFWSwgcmVjb3Jkcyk7XG4gICAgICByZWZyZXNoVGl0bGVSZWNvcmRzKCk7XG4gICAgfVxuICB9KTtcblxuICBldmVudHNCdXMub24oJ3ZpY3RvcnknLCBhc3luYyAoc25hcDogSHVkU25hcHNob3QpID0+IHtcbiAgICBjb25zdCB0aW1lTXMgPSBNYXRoLnJvdW5kKHNuYXAucnVuVGltZVNlYyAqIDEwMDApO1xuICAgIGNvbnN0IGJlc3RUaW1lTXMgPSByZWNvcmRzLmJlc3RUaW1lTXMgPT09IG51bGwgPyB0aW1lTXMgOiBNYXRoLm1pbihyZWNvcmRzLmJlc3RUaW1lTXMsIHRpbWVNcyk7XG4gICAgY29uc3QgZmV3ZXN0RGVhdGhzID1cbiAgICAgIHJlY29yZHMuZmV3ZXN0RGVhdGhzID09PSBudWxsID8gc25hcC5kZWF0aHMgOiBNYXRoLm1pbihyZWNvcmRzLmZld2VzdERlYXRocywgc25hcC5kZWF0aHMpO1xuXG4gICAgcmVjb3JkcyA9IHtcbiAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICBiZXN0VGltZU1zLFxuICAgICAgZmV3ZXN0RGVhdGhzLFxuICAgICAgdW5sb2NrZWRTdGFnZTogc25hcC5zdGFnZUNvdW50IC0gMSxcbiAgICB9O1xuICAgIGF3YWl0IHNhdmVTdGF0ZShTQVZFX0tFWSwgcmVjb3Jkcyk7XG4gICAgcmVmcmVzaFRpdGxlUmVjb3JkcygpO1xuXG4gICAgdmljdG9yeVJhbmsudGV4dENvbnRlbnQgPSBjb21wdXRlUmFuayhzbmFwLmRlYXRocywgc25hcC5ydW5UaW1lU2VjKTtcbiAgICB2aWN0b3J5VGltZS50ZXh0Q29udGVudCA9IGZvcm1hdFRpbWUoc25hcC5ydW5UaW1lU2VjKTtcbiAgICB2aWN0b3J5RGVhdGhzLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuZGVhdGhzKTtcbiAgICB2aWN0b3J5QmVzdFRpbWUudGV4dENvbnRlbnQgPSBmb3JtYXRUaW1lKGJlc3RUaW1lTXMgLyAxMDAwKTtcbiAgICB2aWN0b3J5QmVzdERlYXRocy50ZXh0Q29udGVudCA9IFN0cmluZyhmZXdlc3REZWF0aHMpO1xuICB9KTtcblxuICAvLyBVSSBCdXR0b24gTGlzdGVuZXJzXG4gIGJ0blBsYXkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgYWN0aXZlU2NlbmU/LnN0YXJ0TmV3UnVuKDApO1xuICB9KTtcblxuICBidG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBhY3RpdmVTY2VuZT8uc3RhcnROZXdSdW4ocmVjb3Jkcy51bmxvY2tlZFN0YWdlKTtcbiAgfSk7XG5cbiAgYnRuTmV4dFN0YWdlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGFjdGl2ZVNjZW5lPy5uZXh0U3RhZ2UoKTtcbiAgfSk7XG5cbiAgYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGFjdGl2ZVNjZW5lPy5zdGFydE5ld1J1bigwKTtcbiAgfSk7XG5cbiAgYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBhY3RpdmVTY2VuZT8ucmVzdGFydEN1cnJlbnRTdGFnZSgpO1xuICB9KTtcblxuICBidG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ01VVEUnIDogJ1NGWCc7XG4gIH0pO1xuXG4gIC8vIEFsbG93IEVudGVyIC8gU3BhY2UgdG8gYWR2YW5jZSBTdGFnZSBDbGVhciBiYW5uZXIgc21vb3RobHlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmICghYWN0aXZlU2NlbmUpIHJldHVybjtcbiAgICBpZiAoYWN0aXZlU2NlbmUuc2NyZWVuID09PSAnc3RhZ2VfY2xlYXInICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgYWN0aXZlU2NlbmUubmV4dFN0YWdlKCk7XG4gICAgfSBlbHNlIGlmIChhY3RpdmVTY2VuZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgZS5jb2RlID09PSAnRW50ZXInKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBhY3RpdmVTY2VuZS5zdGFydE5ld1J1bigwKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFJlZ2lzdGVyIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGRlYnVnZ2luZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzYyA9IGFjdGl2ZVNjZW5lO1xuICAgICAgY29uc3QgcCA9IHNjPy5zaW0/LnBsYXllcjtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc2M/LnNjcmVlbiA/PyAndGl0bGUnLFxuICAgICAgICBzY29yZTogc2MgPyBzYy5zdGFnZUluZGV4ICogMTAwMCA6IDAsXG4gICAgICAgIGxpdmVzOiA5OSxcbiAgICAgICAgc3RhZ2VJbmRleDogc2M/LnN0YWdlSW5kZXggPz8gMCxcbiAgICAgICAgc3RhZ2VDb3VudDogNSxcbiAgICAgICAgc3RhZ2VOYW1lOiBzYz8uc2ltPy5zdGFnZS5uYW1lID8/ICdUUlVTVCBOT1RISU5HJyxcbiAgICAgICAgZGVhdGhzOiBzYz8udG90YWxEZWF0aHMgPz8gMCxcbiAgICAgICAgcnVuVGltZVNlYzogc2M/LnRvdGFsUnVuVGltZSA/PyAwLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB4OiBwPy54ID8/IDAsXG4gICAgICAgICAgeTogcD8ueSA/PyAwLFxuICAgICAgICAgIHZ4OiBwPy52eCA/PyAwLFxuICAgICAgICAgIHZ5OiBwPy52eSA/PyAwLFxuICAgICAgICAgIG9uR3JvdW5kOiBwPy5vbkdyb3VuZCA/PyBmYWxzZSxcbiAgICAgICAgICBvbldhbGw6IHA/Lm9uV2FsbCA/PyAwLFxuICAgICAgICAgIGFsaXZlOiBwPy5hbGl2ZSA/PyB0cnVlLFxuICAgICAgICAgIHNsYXNoaW5nOiAocD8uc2xhc2hUaW1lciA/PyAwKSA+IDAsXG4gICAgICAgIH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgYWN0aXZlU2NlbmU/LnN0ZXBGaXhlZChzZWNvbmRzKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgaWYgKGFjdGl2ZVNjZW5lKSBhY3RpdmVTY2VuZS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgaWYgKGFjdGl2ZVNjZW5lKSBhY3RpdmVTY2VuZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIGxvYWRTdGFnZShpbmRleDogbnVtYmVyKSB7XG4gICAgICBhY3RpdmVTY2VuZT8ubG9hZFN0YWdlKGluZGV4KTtcbiAgICB9LFxuICAgIHN0YXJ0TmV3UnVuKCkge1xuICAgICAgYWN0aXZlU2NlbmU/LnN0YXJ0TmV3UnVuKDApO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2dhdW50bGV0Lm1wMycsXG4gIGp1bXA6ICdhc3NldHMvYXVkaW8vc2Z4X2p1bXAud2F2JyxcbiAgd2FsbGp1bXA6ICdhc3NldHMvYXVkaW8vc2Z4X3dhbGxqdW1wLndhdicsXG4gIHNsYXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9zbGFzaC53YXYnLFxuICBwb2dvOiAnYXNzZXRzL2F1ZGlvL3NmeF9wb2dvLndhdicsXG4gIGRlYXRoOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWF0aC53YXYnLFxuICB0cmFwOiAnYXNzZXRzL2F1ZGlvL3NmeF90cmFwLndhdicsXG4gIGNydW1ibGU6ICdhc3NldHMvYXVkaW8vc2Z4X2NydW1ibGUud2F2JyxcbiAgY2xlYXI6ICdhc3NldHMvYXVkaW8vc2Z4X2NsZWFyLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgR2F1bnRsZXRBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjcnVlbF9nYXVudGxldF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDM1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKFRSQUNLUyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgaW4gaGVhZGxlc3Mgb3IgcmVzdHJpY3RlZCBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIHBsYXlKdW1wKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2p1bXAnLCB7IHZvbHVtZTogMC41OCwgaml0dGVyOiAwLjA2IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlXYWxsSnVtcCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd3YWxsanVtcCcsIHsgdm9sdW1lOiAwLjY0LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNsYXNoKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ3NsYXNoJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wOCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UG9nbygpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdwb2dvJywgeyB2b2x1bWU6IDAuODIsIGppdHRlcjogMC4wNCwgbWluR2FwTXM6IDUwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlEZWF0aCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdkZWF0aCcsIHsgdm9sdW1lOiAwLjg1LCBqaXR0ZXI6IDAuMDUsIG1pbkdhcE1zOiA4MCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VHJhcCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd0cmFwJywgeyB2b2x1bWU6IDAuNzIsIGppdHRlcjogMC4wNiwgbWluR2FwTXM6IDcwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlDcnVtYmxlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2NydW1ibGUnLCB7IHZvbHVtZTogMC42OCwgaml0dGVyOiAwLjA4LCBtaW5HYXBNczogNjAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNsZWFyKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2NsZWFyJywgeyB2b2x1bWU6IDAuNzgsIG1pbkdhcE1zOiAyMDAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgc2V0VG91Y2hDb250cm9scyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU1RBR0VTIH0gZnJvbSAnLi4vc3RhZ2VzJztcbmltcG9ydCB7IFN0YWdlU2ltdWxhdGlvbiB9IGZyb20gJy4uL3BoeXNpY3MnO1xuaW1wb3J0IHsgR2F1bnRsZXRSZW5kZXJlciB9IGZyb20gJy4uL3JlbmRlcmVyJztcbmltcG9ydCB0eXBlIHsgR2F1bnRsZXRBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgSW5wdXRTdGF0ZSwgU2NyZWVuU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkU25hcHNob3Qge1xuICBzY3JlZW46IFNjcmVlblN0YXRlO1xuICBzdGFnZUluZGV4OiBudW1iZXI7XG4gIHN0YWdlQ291bnQ6IG51bWJlcjtcbiAgc3RhZ2VOYW1lOiBzdHJpbmc7XG4gIGRlYXRoczogbnVtYmVyO1xuICBydW5UaW1lU2VjOiBudW1iZXI7XG4gIHN0YWdlRGVhdGhzOiBudW1iZXI7XG4gIHN0YWdlVGltZVNlYzogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgR2F1bnRsZXRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHB1YmxpYyBzaW0hOiBTdGFnZVNpbXVsYXRpb247XG4gIHB1YmxpYyBnYXVudGxldFJlbmRlcmVyITogR2F1bnRsZXRSZW5kZXJlcjtcbiAgcHVibGljIGV2ZW50c0J1cyE6IEV2ZW50RW1pdHRlcjtcbiAgcHVibGljIGF1ZGlvITogR2F1bnRsZXRBdWRpbztcblxuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBzdGFnZUluZGV4ID0gMDtcbiAgcHVibGljIHRvdGFsRGVhdGhzID0gMDtcbiAgcHVibGljIHRvdGFsUnVuVGltZSA9IDA7XG4gIHB1YmxpYyBzdGFnZVRpbWUgPSAwO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIGxlZnQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgcmlnaHQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdXA6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZG93bjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHo6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgajogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB4OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNoaWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHI6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgbTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgfTtcblxuICBwcml2YXRlIHByZXZKdW1wSGVsZCA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZTbGFzaEhlbGQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwb2ludGVyU2xhc2hRdWV1ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjYW1YID0gMDtcbiAgcHJpdmF0ZSBjYW1ZID0gMDtcbiAgcHJpdmF0ZSBodWRFbWl0QWNjdW0gPSAwO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnR2F1bnRsZXRTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhOiB7IGV2ZW50c0J1cz86IEV2ZW50RW1pdHRlcjsgYXVkaW8/OiBHYXVudGxldEF1ZGlvIH0pOiB2b2lkIHtcbiAgICBpZiAoZGF0YT8uZXZlbnRzQnVzKSB0aGlzLmV2ZW50c0J1cyA9IGRhdGEuZXZlbnRzQnVzO1xuICAgIGlmIChkYXRhPy5hdWRpbykgdGhpcy5hdWRpbyA9IGRhdGEuYXVkaW87XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLnN0YWdlSW5kZXggPSAwO1xuICAgIHRoaXMudG90YWxEZWF0aHMgPSAwO1xuICAgIHRoaXMudG90YWxSdW5UaW1lID0gMDtcbiAgICB0aGlzLnN0YWdlVGltZSA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnByZXZKdW1wSGVsZCA9IGZhbHNlO1xuICAgIHRoaXMucHJldlNsYXNoSGVsZCA9IGZhbHNlO1xuICAgIHRoaXMucG9pbnRlclNsYXNoUXVldWVkID0gZmFsc2U7XG5cbiAgICB0aGlzLmdhdW50bGV0UmVuZGVyZXIgPSBuZXcgR2F1bnRsZXRSZW5kZXJlcih0aGlzKTtcbiAgICB0aGlzLmxvYWRTdGFnZUludGVybmFsKDAsIGZhbHNlKTtcblxuICAgIC8vIEtleWJvYXJkIGJpbmRpbmdzXG4gICAgY29uc3Qga2IgPSB0aGlzLmlucHV0LmtleWJvYXJkITtcbiAgICB0aGlzLmtleXMgPSB7XG4gICAgICBsZWZ0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQsIGZhbHNlKSxcbiAgICAgIHJpZ2h0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlJJR0hULCBmYWxzZSksXG4gICAgICB1cDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VUCwgZmFsc2UpLFxuICAgICAgZG93bjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5ET1dOLCBmYWxzZSksXG4gICAgICBhOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEsIGZhbHNlKSxcbiAgICAgIGQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCwgZmFsc2UpLFxuICAgICAgdzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XLCBmYWxzZSksXG4gICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMsIGZhbHNlKSxcbiAgICAgIHNwYWNlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFLCBmYWxzZSksXG4gICAgICB6OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlosIGZhbHNlKSxcbiAgICAgIGo6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuSiwgZmFsc2UpLFxuICAgICAgeDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5YLCBmYWxzZSksXG4gICAgICBzaGlmdDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TSElGVCwgZmFsc2UpLFxuICAgICAgcjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5SLCBmYWxzZSksXG4gICAgICBtOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLk0sIGZhbHNlKSxcbiAgICB9O1xuXG4gICAgLy8gTW91c2UgLyBwb2ludGVyIHRhcCBvbiBjYW52YXMgd2hpbGUgYWlyYm9ybmUgdHJpZ2dlcnMgcG9nbyBzbGFzaFxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8/LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMucG9pbnRlclNsYXNoUXVldWVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFF1aWNrIHJlc3RhcnQgJiBtdXRlIGhvdGtleXNcbiAgICB0aGlzLmtleXMuci5vbignZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMucmVzdGFydEN1cnJlbnRTdGFnZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5rZXlzLm0ub24oJ2Rvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5hdWRpbykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLmV2ZW50c0J1cz8uZW1pdCgnbXV0ZS1jaGFuZ2VkJywgbXV0ZWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIHNldFRvdWNoQ29udHJvbHMobnVsbCk7XG4gICAgICB0aGlzLmdhdW50bGV0UmVuZGVyZXI/LmRlc3Ryb3koKTtcbiAgICB9KTtcblxuICAgIHNldFRvdWNoQ29udHJvbHMobnVsbCk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgdGhpcy5ldmVudHNCdXM/LmVtaXQoJ3NjZW5lLXJlYWR5JywgdGhpcyk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdSdW4oc3RhcnRTdGFnZSA9IDApOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvPy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMudG90YWxEZWF0aHMgPSAwO1xuICAgIHRoaXMudG90YWxSdW5UaW1lID0gMDtcbiAgICB0aGlzLnN0YWdlVGltZSA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmxvYWRTdGFnZUludGVybmFsKE1hdGgubWF4KDAsIE1hdGgubWluKHN0YXJ0U3RhZ2UsIFNUQUdFUy5sZW5ndGggLSAxKSksIGZhbHNlKTtcbiAgICB0aGlzLmVuYWJsZVRvdWNoR2FtZXBhZCgpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIGxvYWRTdGFnZShpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKGluZGV4LCBTVEFHRVMubGVuZ3RoIC0gMSkpO1xuICAgIHRoaXMuc3RhZ2VUaW1lID0gMDtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmxvYWRTdGFnZUludGVybmFsKGNsYW1wZWQsIGZhbHNlKTtcbiAgICB0aGlzLmVuYWJsZVRvdWNoR2FtZXBhZCgpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIG5leHRTdGFnZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvPy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGlmICh0aGlzLnN0YWdlSW5kZXggKyAxIDwgU1RBR0VTLmxlbmd0aCkge1xuICAgICAgdGhpcy5zdGFnZUluZGV4ICs9IDE7XG4gICAgICB0aGlzLnN0YWdlVGltZSA9IDA7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMubG9hZFN0YWdlSW50ZXJuYWwodGhpcy5zdGFnZUluZGV4LCBmYWxzZSk7XG4gICAgICB0aGlzLmVuYWJsZVRvdWNoR2FtZXBhZCgpO1xuICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHNldFRvdWNoQ29udHJvbHMobnVsbCk7XG4gICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgIHRoaXMuZXZlbnRzQnVzPy5lbWl0KCd2aWN0b3J5JywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEN1cnJlbnRTdGFnZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgdGhpcy5zaW0ucmVzZXRTdGFnZShmYWxzZSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGVuYWJsZVRvdWNoR2FtZXBhZCgpOiB2b2lkIHtcbiAgICBzZXRUb3VjaENvbnRyb2xzKHtcbiAgICAgIGRwYWQ6ICdhcnJvd3MnLFxuICAgICAgYTogeyBsYWJlbDogJ0pVTVAnLCBrZXk6ICdTcGFjZScgfSxcbiAgICAgIGI6IHsgbGFiZWw6ICdQT0dPJywga2V5OiAnS2V5WicgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZFN0YWdlSW50ZXJuYWwoaW5kZXg6IG51bWJlciwga2VlcFNoYXJkczogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhZ2VJbmRleCA9IGluZGV4O1xuICAgIGNvbnN0IGRlZiA9IFNUQUdFU1tpbmRleF07XG4gICAgdGhpcy5zaW0gPSBuZXcgU3RhZ2VTaW11bGF0aW9uKGRlZiwge1xuICAgICAgb25KdW1wOiAoKSA9PiB0aGlzLmF1ZGlvPy5wbGF5SnVtcCgpLFxuICAgICAgb25XYWxsSnVtcDogKCkgPT4gdGhpcy5hdWRpbz8ucGxheVdhbGxKdW1wKCksXG4gICAgICBvblNsYXNoOiAoKSA9PiB0aGlzLmF1ZGlvPy5wbGF5U2xhc2goKSxcbiAgICAgIG9uUG9nbzogKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvPy5wbGF5UG9nbygpO1xuICAgICAgICBuYXZpZ2F0b3IudmlicmF0ZT8uKDEyKTtcbiAgICAgIH0sXG4gICAgICBvbkRlYXRoOiAoKSA9PiB7XG4gICAgICAgIHRoaXMudG90YWxEZWF0aHMgKz0gMTtcbiAgICAgICAgdGhpcy5hdWRpbz8ucGxheURlYXRoKCk7XG4gICAgICAgIG5hdmlnYXRvci52aWJyYXRlPy4oMjUpO1xuICAgICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgIH0sXG4gICAgICBvblRyYXA6ICgpID0+IHRoaXMuYXVkaW8/LnBsYXlUcmFwKCksXG4gICAgICBvbkNydW1ibGU6ICgpID0+IHRoaXMuYXVkaW8/LnBsYXlDcnVtYmxlKCksXG4gICAgICBvblN0YWdlQ2xlYXI6ICgpID0+IHRoaXMuaGFuZGxlU3RhZ2VDbGVhcigpLFxuICAgIH0pO1xuICAgIGlmICgha2VlcFNoYXJkcykge1xuICAgICAgdGhpcy5zaW0uc2hhcmRzID0gW107XG4gICAgfVxuXG4gICAgdGhpcy5nYXVudGxldFJlbmRlcmVyLnJlYnVpbGRTdGF0aWNIaW50cyh0aGlzLnNpbSk7XG4gICAgdGhpcy5jYW1YID0gdGhpcy5zaW0ucGxheWVyLnggKyAxMjA7XG4gICAgdGhpcy5jYW1ZID0gdGhpcy5zaW0ucGxheWVyLnkgLSA0MDtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVTdGFnZUNsZWFyKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8/LnBsYXlDbGVhcigpO1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4oWzE1LCA0MCwgMjVdKTtcbiAgICBzZXRUb3VjaENvbnRyb2xzKG51bGwpO1xuXG4gICAgaWYgKHRoaXMuc3RhZ2VJbmRleCArIDEgPj0gU1RBR0VTLmxlbmd0aCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgICB0aGlzLmV2ZW50c0J1cz8uZW1pdCgndmljdG9yeScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3N0YWdlX2NsZWFyJztcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgdGhpcy5ldmVudHNCdXM/LmVtaXQoJ3N0YWdlLWNsZWFyJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2FtZXJhcz8ubWFpbiB8fCAhdGhpcy5zaW0pIHJldHVybjtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGggfHwgMTI4MDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0IHx8IDcyMDtcblxuICAgIC8vIEZpdCB+NjQwcHggdmVydGljYWwgd29ybGQgaGVpZ2h0IG5pY2VseSBhY3Jvc3MgZGVza3RvcCBhbmQgbW9iaWxlIGxhbmRzY2FwZVxuICAgIGNvbnN0IHRhcmdldEggPSB0aGlzLnNpbS5zdGFnZS53b3JsZEhlaWdodDtcbiAgICBjb25zdCB6b29tWSA9IHZoIC8gdGFyZ2V0SDtcbiAgICBjb25zdCB6b29tWCA9IHZ3IC8gMTAyMDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoMC41NSwgTWF0aC5taW4oMS42NSwgTWF0aC5taW4oem9vbVkgKiAxLjA0LCB6b29tWCAqIDEuMTUpKSk7XG5cbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICBjYW0uc2V0Qm91bmRzKDAsIDAsIHRoaXMuc2ltLnN0YWdlLndvcmxkV2lkdGgsIHRoaXMuc2ltLnN0YWdlLndvcmxkSGVpZ2h0KTtcbiAgfVxuXG4gIHByaXZhdGUgcG9sbElucHV0KCk6IElucHV0U3RhdGUge1xuICAgIGxldCBsZWZ0ID0gdGhpcy5rZXlzLmxlZnQuaXNEb3duIHx8IHRoaXMua2V5cy5hLmlzRG93bjtcbiAgICBsZXQgcmlnaHQgPSB0aGlzLmtleXMucmlnaHQuaXNEb3duIHx8IHRoaXMua2V5cy5kLmlzRG93bjtcbiAgICBsZXQgZG93biA9IHRoaXMua2V5cy5kb3duLmlzRG93biB8fCB0aGlzLmtleXMucy5pc0Rvd247XG4gICAgbGV0IGp1bXBIZWxkID0gdGhpcy5rZXlzLnNwYWNlLmlzRG93biB8fCB0aGlzLmtleXMudXAuaXNEb3duIHx8IHRoaXMua2V5cy53LmlzRG93bjtcbiAgICBsZXQgc2xhc2hIZWxkID1cbiAgICAgIHRoaXMua2V5cy56LmlzRG93biB8fFxuICAgICAgdGhpcy5rZXlzLmouaXNEb3duIHx8XG4gICAgICB0aGlzLmtleXMueC5pc0Rvd24gfHxcbiAgICAgIHRoaXMua2V5cy5zaGlmdC5pc0Rvd247XG5cbiAgICAvLyBIYXJkd2FyZSBHYW1lcGFkIHN1cHBvcnQgdmlhIG5hdmlnYXRvci5nZXRHYW1lcGFkcygpXG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgZm9yIChjb25zdCBwYWQgb2YgcGFkcykge1xuICAgICAgaWYgKCFwYWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKHBhZC5heGVzWzBdIDwgLTAuMzUgfHwgcGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkKSBsZWZ0ID0gdHJ1ZTtcbiAgICAgIGlmIChwYWQuYXhlc1swXSA+IDAuMzUgfHwgcGFkLmJ1dHRvbnNbMTVdPy5wcmVzc2VkKSByaWdodCA9IHRydWU7XG4gICAgICBpZiAocGFkLmF4ZXNbMV0gPiAwLjQ1IHx8IHBhZC5idXR0b25zWzEzXT8ucHJlc3NlZCkgZG93biA9IHRydWU7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMTJdPy5wcmVzc2VkKSBqdW1wSGVsZCA9IHRydWU7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbNV0/LnByZXNzZWQpIHtcbiAgICAgICAgc2xhc2hIZWxkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBqdW1wUHJlc3NlZCA9IGp1bXBIZWxkICYmICF0aGlzLnByZXZKdW1wSGVsZDtcbiAgICBjb25zdCBzbGFzaFByZXNzZWQgPSAoc2xhc2hIZWxkICYmICF0aGlzLnByZXZTbGFzaEhlbGQpIHx8IHRoaXMucG9pbnRlclNsYXNoUXVldWVkO1xuXG4gICAgdGhpcy5wcmV2SnVtcEhlbGQgPSBqdW1wSGVsZDtcbiAgICB0aGlzLnByZXZTbGFzaEhlbGQgPSBzbGFzaEhlbGQ7XG4gICAgdGhpcy5wb2ludGVyU2xhc2hRdWV1ZWQgPSBmYWxzZTtcblxuICAgIHJldHVybiB7IGxlZnQsIHJpZ2h0LCBkb3duLCBqdW1wSGVsZCwganVtcFByZXNzZWQsIHNsYXNoUHJlc3NlZCB9O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkIHx8ICF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwRml4ZWQoc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcFNpemUgPSAxIC8gNjA7XG4gICAgbGV0IHJlbSA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgIHdoaWxlIChyZW0gPiAwLjAwMDEpIHtcbiAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcFNpemUsIHJlbSk7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIHJlbSAtPSBkdDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBpc0RlbW8gPSB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlucHV0OiBJbnB1dFN0YXRlID0gaXNEZW1vXG4gICAgICA/IHsgbGVmdDogZmFsc2UsIHJpZ2h0OiBmYWxzZSwgZG93bjogZmFsc2UsIGp1bXBIZWxkOiBmYWxzZSwganVtcFByZXNzZWQ6IGZhbHNlLCBzbGFzaFByZXNzZWQ6IGZhbHNlIH1cbiAgICAgIDogdGhpcy5wb2xsSW5wdXQoKTtcblxuICAgIGlmICghaXNEZW1vKSB7XG4gICAgICB0aGlzLnRvdGFsUnVuVGltZSArPSBkdDtcbiAgICAgIHRoaXMuc3RhZ2VUaW1lICs9IGR0O1xuICAgIH1cblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQsIGlucHV0LCBpc0RlbW8pO1xuXG4gICAgLy8gU21vb3RoIGxvb2stYWhlYWQgY2FtZXJhIHRyYWNraW5nXG4gICAgY29uc3QgcCA9IHRoaXMuc2ltLnBsYXllcjtcbiAgICBjb25zdCB0YXJnZXRYID0gaXNEZW1vID8gNTYwIDogcC54ICsgcC53ICogMC41ICsgcC5mYWNpbmcgKiA3MDtcbiAgICBjb25zdCB0YXJnZXRZID0gaXNEZW1vID8gMzUwIDogcC55ICsgcC5oICogMC41IC0gMjQ7XG5cbiAgICBjb25zdCBsZXJwID0gTWF0aC5taW4oMSwgZHQgKiA4LjUpO1xuICAgIHRoaXMuY2FtWCArPSAodGFyZ2V0WCAtIHRoaXMuY2FtWCkgKiBsZXJwO1xuICAgIHRoaXMuY2FtWSArPSAodGFyZ2V0WSAtIHRoaXMuY2FtWSkgKiBsZXJwO1xuXG4gICAgbGV0IHNoYWtlWCA9IDA7XG4gICAgbGV0IHNoYWtlWSA9IDA7XG4gICAgaWYgKHRoaXMuc2ltLnNoYWtlVGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBtYWcgPSB0aGlzLnNpbS5zaGFrZUludGVuc2l0eSAqICh0aGlzLnNpbS5zaGFrZVRpbWVyIC8gMC4yMik7XG4gICAgICBzaGFrZVggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyICogbWFnO1xuICAgICAgc2hha2VZID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMiAqIG1hZztcbiAgICB9XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5jZW50ZXJPbih0aGlzLmNhbVggKyBzaGFrZVgsIHRoaXMuY2FtWSArIHNoYWtlWSk7XG4gICAgdGhpcy5nYXVudGxldFJlbmRlcmVyLnJlbmRlcih0aGlzLnNpbSk7XG5cbiAgICB0aGlzLmh1ZEVtaXRBY2N1bSArPSBkdDtcbiAgICBpZiAodGhpcy5odWRFbWl0QWNjdW0gPj0gMC4wOCkge1xuICAgICAgdGhpcy5odWRFbWl0QWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEh1ZFNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHN0YWdlSW5kZXg6IHRoaXMuc3RhZ2VJbmRleCxcbiAgICAgIHN0YWdlQ291bnQ6IFNUQUdFUy5sZW5ndGgsXG4gICAgICBzdGFnZU5hbWU6IHRoaXMuc2ltPy5zdGFnZS5uYW1lID8/IFNUQUdFU1swXS5uYW1lLFxuICAgICAgZGVhdGhzOiB0aGlzLnRvdGFsRGVhdGhzLFxuICAgICAgcnVuVGltZVNlYzogdGhpcy50b3RhbFJ1blRpbWUsXG4gICAgICBzdGFnZURlYXRoczogdGhpcy5zaW0/LmRlYXRoc0luU3RhZ2UgPz8gMCxcbiAgICAgIHN0YWdlVGltZVNlYzogdGhpcy5zdGFnZVRpbWUsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdEh1ZCgpOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50c0J1cz8uZW1pdCgnaHVkLXVwZGF0ZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IFN0YWdlRGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTVEFHRVM6IFN0YWdlRGVmW10gPSBbXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gU1RBR0UgMTogVFJVU1QgTk9USElOR1xuICAvLyBUZWFjaGVzIG1vdmVtZW50LCBqdW1wLCBmYWxzZSBmbG9vciAoY3J1bWJsZSksIHBvcC11cCBzcGlrZXMsIGFuZCBjcnVzaGVyLlxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpbmRleDogMCxcbiAgICBuYW1lOiAnVFJVU1QgTk9USElORycsXG4gICAgd29ybGRXaWR0aDogMTU2MCxcbiAgICB3b3JsZEhlaWdodDogNjQwLFxuICAgIHNwYXduOiB7IHg6IDk2LCB5OiA0NDIgfSxcbiAgICBoaW50czogW1xuICAgICAgeyB4OiAxNDAsIHk6IDM4MCwgdGV4dDogJ0EgLyBEICBNT1ZFICAgXHUyMDIyICAgU1BBQ0UgIEpVTVAnIH0sXG4gICAgICB7IHg6IDg5MCwgeTogMjEwLCB0ZXh0OiAnS0VFUCBNT1ZJTkcnIH0sXG4gICAgXSxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIC8vIExlZnQgYm91bmRhcnkgd2FsbFxuICAgICAgeyBpZDogJ3MxX3dhbGxfbCcsIHg6IC00MCwgeTogMCwgdzogNDAsIGg6IDY0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gU3RhcnQgdGVycmFjZVxuICAgICAgeyBpZDogJ3MxX3N0YXJ0JywgeDogMCwgeTogNDgwLCB3OiAyODAsIGg6IDE2MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gRGVjZXB0aXZlIGZhbHNlIGZsb29yIHJpZ2h0IGFmdGVyIHN0YXJ0IVxuICAgICAgeyBpZDogJ3MxX2ZhbHNlMScsIHg6IDI4MCwgeTogNDgwLCB3OiAxMzAsIGg6IDE2MCwga2luZDogJ2NydW1ibGUnLCBjcnVtYmxlRGVsYXk6IDAuMDUgfSxcbiAgICAgIC8vIE1pZCB0ZXJyYWNlXG4gICAgICB7IGlkOiAnczFfbWlkMScsIHg6IDQxMCwgeTogNDgwLCB3OiAyMzAsIGg6IDE2MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gQ3J1c2hlciBjb3JyaWRvciBmbG9vclxuICAgICAgeyBpZDogJ3MxX2NvcnInLCB4OiA3NTAsIHk6IDQ4MCwgdzogMzAwLCBoOiAxNjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIFN0ZXAtdXAgbGVkZ2VcbiAgICAgIHsgaWQ6ICdzMV9zdGVwJywgeDogMTA5MCwgeTogNDMwLCB3OiAxMTAsIGg6IDIxMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gU2Vjb25kIGRlY2VwdGl2ZSBmYWxzZSBicmlkZ2UgYmVmb3JlIGV4aXRcbiAgICAgIHsgaWQ6ICdzMV9mYWxzZTInLCB4OiAxMjAwLCB5OiA0MzAsIHc6IDkwLCBoOiA0MCwga2luZDogJ2NydW1ibGUnLCBjcnVtYmxlRGVsYXk6IDAuMDYgfSxcbiAgICAgIC8vIEZpbmFsIGV4aXQgdGVycmFjZVxuICAgICAgeyBpZDogJ3MxX2VuZCcsIHg6IDEyOTAsIHk6IDQzMCwgdzogMjcwLCBoOiAyMTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIFJpZ2h0IGJvdW5kYXJ5IHdhbGxcbiAgICAgIHsgaWQ6ICdzMV93YWxsX3InLCB4OiAxNTYwLCB5OiAwLCB3OiA0MCwgaDogNjQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBzcGlrZXM6IFtcbiAgICAgIC8vIFBvcC11cCBzcGlrZSByaWdodCBiZWZvcmUgdGhlIGZpcnN0IHJlYWwganVtcCFcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzMV9wb3AxJyxcbiAgICAgICAgeDogNTY1LFxuICAgICAgICB5OiA0NTYsXG4gICAgICAgIHc6IDQ4LFxuICAgICAgICBoOiAyNCxcbiAgICAgICAgZGlyOiAndXAnLFxuICAgICAgICBwb3B1cDogdHJ1ZSxcbiAgICAgICAgdHJpZ2dlclpvbmU6IHsgeDogNTEwLCB5OiAzNjAsIHc6IDEzMCwgaDogMTMwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgc2F3czogW1xuICAgICAgLy8gT3ZlcmhlYWQgbWVuYWNpbmcgc2F3YmxhZGUgKGFsc28gbWFrZXMgdGl0bGUgc2NyZWVuIGxvb2sgYWxpdmUpXG4gICAgICB7XG4gICAgICAgIGlkOiAnczFfc2F3MScsXG4gICAgICAgIHgxOiAxMDYwLFxuICAgICAgICB5MTogMjcwLFxuICAgICAgICB4MjogMTI4MCxcbiAgICAgICAgeTI6IDI3MCxcbiAgICAgICAgcmFkaXVzOiAyNixcbiAgICAgICAgc3BlZWQ6IDEzNSxcbiAgICAgICAgcGhhc2U6IDAuMixcbiAgICAgIH0sXG4gICAgXSxcbiAgICBjcnVzaGVyczogW1xuICAgICAgLy8gU3VkZGVuIGNlaWxpbmcgY3J1c2hlciBvdmVyIHRoZSBjb3JyaWRvclxuICAgICAge1xuICAgICAgICBpZDogJ3MxX2NydXNoMScsXG4gICAgICAgIHg6IDgwMCxcbiAgICAgICAgeTogMjUwLFxuICAgICAgICB3OiAxOTAsXG4gICAgICAgIGg6IDExMCxcbiAgICAgICAgZHg6IDAsXG4gICAgICAgIGR5OiAxMTIsXG4gICAgICAgIHNwZWVkOiA0ODAsXG4gICAgICAgIGRlbGF5OiAwLjA4LFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiA3NzAsIHk6IDM0MCwgdzogMjQwLCBoOiAxNTAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBleGl0OiB7IHg6IDE0MzAsIHk6IDM2NiwgdzogNDQsIGg6IDY0IH0sXG4gIH0sXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyBTVEFHRSAyOiBCTEFERSBEQU5DRVxuICAvLyBUZWFjaGVzIGRvd253YXJkIGFpci1zbGFzaCAvIHBvZ28gYm91bmNpbmcgb2ZmIHNwaWtlcyAmIHNhd3MgKyBiZWF0IHBsYXRmb3Jtcy5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ0JMQURFIERBTkNFJyxcbiAgICB3b3JsZFdpZHRoOiAxODAwLFxuICAgIHdvcmxkSGVpZ2h0OiA2NDAsXG4gICAgc3Bhd246IHsgeDogODgsIHk6IDQ0MiB9LFxuICAgIGhpbnRzOiBbXG4gICAgICB7IHg6IDQwMCwgeTogMzUwLCB0ZXh0OiAnTUlELUFJUjogRE9XTiArIEpVTVAgIE9SICBaIC8gSiAgVE8gUE9HTyBPRkYgU1BJS0VTJyB9LFxuICAgICAgeyB4OiAxMzkwLCB5OiAzMTAsIHRleHQ6ICdQT0dPIFRIRSBTQVdCTEFERScgfSxcbiAgICBdLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ3MyX3dhbGxfbCcsIHg6IC00MCwgeTogMCwgdzogNDAsIGg6IDY0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyBpZDogJ3MyX3N0YXJ0JywgeDogMCwgeTogNDgwLCB3OiAyMzAsIGg6IDE2MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gU3ViLWZsb29yIHVuZGVyIHNwaWtlIHBpdFxuICAgICAgeyBpZDogJ3MyX3BpdGZsb29yJywgeDogMjMwLCB5OiA1NDAsIHc6IDM1MCwgaDogMTAwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBMYW5kaW5nIGlzbGFuZCBhZnRlciBmaXJzdCBwb2dvIHBpdFxuICAgICAgeyBpZDogJ3MyX21pZDEnLCB4OiA1ODAsIHk6IDQ2MCwgdzogMTYwLCBoOiAxODAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEJlYXQtdmFuaXNoaW5nIHBsYXRmb3Jtc1xuICAgICAgeyBpZDogJ3MyX2JlYXQxJywgeDogNzg1LCB5OiA0MTUsIHc6IDEwNSwgaDogMjQsIGtpbmQ6ICd2YW5pc2hfYmVhdCcsIGN5Y2xlU2VjOiAyLjQsIHBoYXNlU2VjOiAwIH0sXG4gICAgICB7IGlkOiAnczJfYmVhdDInLCB4OiA5NDUsIHk6IDM4MCwgdzogMTA1LCBoOiAyNCwga2luZDogJ3ZhbmlzaF9iZWF0JywgY3ljbGVTZWM6IDIuNCwgcGhhc2VTZWM6IDEuMiB9LFxuICAgICAgLy8gTWlkLWlzbGFuZCAyXG4gICAgICB7IGlkOiAnczJfbWlkMicsIHg6IDExMDAsIHk6IDQyMCwgdzogMTYwLCBoOiAyMjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEZpbmFsIHRlcnJhY2VcbiAgICAgIHsgaWQ6ICdzMl9lbmQnLCB4OiAxNTQwLCB5OiA0MDAsIHc6IDI2MCwgaDogMjQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IGlkOiAnczJfd2FsbF9yJywgeDogMTgwMCwgeTogMCwgdzogNDAsIGg6IDY0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgc3Bpa2VzOiBbXG4gICAgICAvLyBXaWRlIHBvZ28gc3Bpa2UgYmVkXG4gICAgICB7IGlkOiAnczJfc3BrMScsIHg6IDIzNSwgeTogNTE0LCB3OiAzNDAsIGg6IDI2LCBkaXI6ICd1cCcgfSxcbiAgICAgIC8vIFNuZWFreSBwb3AtdXAgc3Bpa2Ugb24gbWlkMiBlZGdlXG4gICAgICB7XG4gICAgICAgIGlkOiAnczJfcG9wMScsXG4gICAgICAgIHg6IDEyMTAsXG4gICAgICAgIHk6IDM5NixcbiAgICAgICAgdzogNDQsXG4gICAgICAgIGg6IDI0LFxuICAgICAgICBkaXI6ICd1cCcsXG4gICAgICAgIHBvcHVwOiB0cnVlLFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxMTY1LCB5OiAzMDAsIHc6IDExMCwgaDogMTMwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgc2F3czogW1xuICAgICAgLy8gTG93ZXIgc2F3YmxhZGUgdW5kZXIgYmVhdCBwbGF0Zm9ybXMgKGFsdGVybmF0aXZlIHBybyBwb2dvIHJvdXRlISlcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzMl9zYXcxJyxcbiAgICAgICAgeDE6IDc5MCxcbiAgICAgICAgeTE6IDQ5MCxcbiAgICAgICAgeDI6IDEwNDUsXG4gICAgICAgIHkyOiA0OTAsXG4gICAgICAgIHJhZGl1czogMjYsXG4gICAgICAgIHNwZWVkOiAxNDUsXG4gICAgICAgIHBoYXNlOiAwLFxuICAgICAgfSxcbiAgICAgIC8vIEZpbmFsIGdhcCBwb2dvIHNhd2JsYWRlXG4gICAgICB7XG4gICAgICAgIGlkOiAnczJfc2F3MicsXG4gICAgICAgIHgxOiAxMzQ1LFxuICAgICAgICB5MTogNDI1LFxuICAgICAgICB4MjogMTQ1NSxcbiAgICAgICAgeTI6IDQyNSxcbiAgICAgICAgcmFkaXVzOiAyOCxcbiAgICAgICAgc3BlZWQ6IDExNSxcbiAgICAgICAgcGhhc2U6IDAuNSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBjcnVzaGVyczogW10sXG4gICAgZXhpdDogeyB4OiAxNjY1LCB5OiAzMzYsIHc6IDQ0LCBoOiA2NCB9LFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gU1RBR0UgMzogVEhFIENISU1ORVlcbiAgLy8gV2FsbC1zbGlkZSAmIHdhbGwtanVtcCBjbGltYiB3aXRoIGNydXNoaW5nIHdhbGwsIGFwcHJvYWNoLXZhbmlzaCBwbGF0Zm9ybSxcbiAgLy8gYW5kIGEgZGVjZXB0aXZlIEV4aXQgRG9vciBmYWtlLW91dCFcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ1RIRSBDSElNTkVZJyxcbiAgICB3b3JsZFdpZHRoOiAxNzYwLFxuICAgIHdvcmxkSGVpZ2h0OiA2ODAsXG4gICAgc3Bhd246IHsgeDogOTAsIHk6IDUyMiB9LFxuICAgIGhpbnRzOiBbXG4gICAgICB7IHg6IDM0MCwgeTogNDcwLCB0ZXh0OiAnV0FMTC1TTElERSAmIFdBTEwtSlVNUCcgfSxcbiAgICBdLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ3MzX3dhbGxfbCcsIHg6IC00MCwgeTogMCwgdzogNDAsIGg6IDY4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyBpZDogJ3MzX3N0YXJ0JywgeDogMCwgeTogNTYwLCB3OiAyODAsIGg6IDEyMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gQ2hpbW5leSBsZWZ0IHdhbGwgKGxlYXZlcyBnYXAgYXQgYm90dG9tIHRvIGVudGVyKVxuICAgICAgeyBpZDogJ3MzX2NoaW1fbCcsIHg6IDI1MCwgeTogMjIwLCB3OiA0MCwgaDogMjUwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBDaGltbmV5IHJpZ2h0IHdhbGxcbiAgICAgIHsgaWQ6ICdzM19jaGltX3InLCB4OiA0MTAsIHk6IDIyMCwgdzogNDAsIGg6IDM4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gRmxvb3IgYXQgYm90dG9tIG9mIGNoaW1uZXlcbiAgICAgIHsgaWQ6ICdzM19jaGltX2Zsb29yJywgeDogMjgwLCB5OiA1NjAsIHc6IDE3MCwgaDogMTIwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBUb3AgdGVycmFjZSBvdXQgb2YgY2hpbW5leVxuICAgICAgeyBpZDogJ3MzX3RvcCcsIHg6IDQ1MCwgeTogMjIwLCB3OiAxOTAsIGg6IDQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBBcHByb2FjaC12YW5pc2hpbmcgdHJhcCBwbGF0Zm9ybSFcbiAgICAgIHsgaWQ6ICdzM192YW5pc2gxJywgeDogNzAwLCB5OiAyNTUsIHc6IDExNSwgaDogMjQsIGtpbmQ6ICd2YW5pc2hfYXBwcm9hY2gnLCB0cmlnZ2VyRGlzdDogOTIgfSxcbiAgICAgIC8vIExvd2VyIGNhdGNoIHBsYXRmb3JtIGxpbmVkIHdpdGggcG9nbyBzcGlrZXNcbiAgICAgIHsgaWQ6ICdzM19sb3dlcicsIHg6IDY0MCwgeTogNDYwLCB3OiAzMTAsIGg6IDQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBTYWZlIGxhbmRpbmcgYWZ0ZXIgbG93ZXIgcG9nb1xuICAgICAgeyBpZDogJ3MzX21pZCcsIHg6IDEwMDAsIHk6IDQxMCwgdzogMTcwLCBoOiAyNzAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEZhbHNlIGZsb29yIGJyaWRnZSBiZWZvcmUgZmFrZSBleGl0XG4gICAgICB7IGlkOiAnczNfZmFsc2VfYnJpZGdlJywgeDogMTE3MCwgeTogNDEwLCB3OiAxMDUsIGg6IDQwLCBraW5kOiAnY3J1bWJsZScsIGNydW1ibGVEZWxheTogMC4wNiB9LFxuICAgICAgLy8gRmFrZSBleGl0IHBsYXRmb3JtIChjb2xsYXBzZXMgd2hlbiBleGl0IGZsZWVzISlcbiAgICAgIHsgaWQ6ICdzM19mYWtlX3BsYXQnLCB4OiAxMjc1LCB5OiA0MTAsIHc6IDEzNSwgaDogNDAsIGtpbmQ6ICdjcnVtYmxlJywgY3J1bWJsZURlbGF5OiAwLjI4IH0sXG4gICAgICAvLyBTbWFsbCBicmlkZ2UgZm9yIHRoZSBlc2NhcGVcbiAgICAgIHsgaWQ6ICdzM19lc2NhcGVfc3RlcCcsIHg6IDE0NDUsIHk6IDQxMCwgdzogNzAsIGg6IDI3MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gVHJ1ZSBleGl0IHRlcnJhY2VcbiAgICAgIHsgaWQ6ICdzM19lbmQnLCB4OiAxNTQ1LCB5OiA0MTAsIHc6IDIxNSwgaDogMjcwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IGlkOiAnczNfd2FsbF9yJywgeDogMTc2MCwgeTogMCwgdzogNDAsIGg6IDY4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgc3Bpa2VzOiBbXG4gICAgICAvLyBQb2dvIHNwaWtlIGJlZCBvbiBsb3dlciBjYXRjaCBwbGF0Zm9ybVxuICAgICAgeyBpZDogJ3MzX3NwazEnLCB4OiA3MTAsIHk6IDQzNiwgdzogMTkwLCBoOiAyNCwgZGlyOiAndXAnIH0sXG4gICAgICAvLyBQb3AtdXAgc3Bpa2UgdHJpZ2dlcmVkIGJ5IHRoZSBFeGl0IGZha2Utb3V0XG4gICAgICB7XG4gICAgICAgIGlkOiAnczNfZmFrZV9zcGlrZScsXG4gICAgICAgIHg6IDE0NTUsXG4gICAgICAgIHk6IDM4NixcbiAgICAgICAgdzogNDgsXG4gICAgICAgIGg6IDI0LFxuICAgICAgICBkaXI6ICd1cCcsXG4gICAgICAgIHBvcHVwOiB0cnVlLFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxNDEwLCB5OiAyODAsIHc6IDEyMCwgaDogMTUwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgc2F3czogW10sXG4gICAgY3J1c2hlcnM6IFtcbiAgICAgIC8vIENydXNoaW5nIHdhbGwgaW5zaWRlIHRoZSBjaGltbmV5IHRoYXQgbmFycm93cyBpdCBtaWQtY2xpbWIhXG4gICAgICB7XG4gICAgICAgIGlkOiAnczNfY3J1c2hfd2FsbCcsXG4gICAgICAgIHg6IDQxMCxcbiAgICAgICAgeTogMjgwLFxuICAgICAgICB3OiA0MCxcbiAgICAgICAgaDogMTc1LFxuICAgICAgICBkeDogLTQ4LFxuICAgICAgICBkeTogMCxcbiAgICAgICAgc3BlZWQ6IDIyMCxcbiAgICAgICAgZGVsYXk6IDAuMTIsXG4gICAgICAgIHRyaWdnZXJab25lOiB7IHg6IDI5MCwgeTogMzEwLCB3OiAxMjAsIGg6IDE3MCB9LFxuICAgICAgfSxcbiAgICBdLFxuICAgIGV4aXQ6IHtcbiAgICAgIHg6IDEzMjAsXG4gICAgICB5OiAzNDYsXG4gICAgICB3OiA0NCxcbiAgICAgIGg6IDY0LFxuICAgICAgZmFrZW91dDoge1xuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxMjM1LCB5OiAyODAsIHc6IDE2MCwgaDogMTYwIH0sXG4gICAgICAgIG1vdmVUb1g6IDE2MzAsXG4gICAgICAgIG1vdmVUb1k6IDM0NixcbiAgICAgICAgY29sbGFwc2VQbGF0Zm9ybUlkczogWydzM19mYWtlX3BsYXQnXSxcbiAgICAgICAgdHJpZ2dlclNwaWtlSWRzOiBbJ3MzX2Zha2Vfc3Bpa2UnXSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIFNUQUdFIDQ6IFNBV0JMQURFIFNZTVBIT05ZXG4gIC8vIFByZWNpc2lvbiBzYXdibGFkZSBwb2dvIGNoYWlucywgc3Bpa2VkIHdhbGwtanVtcCwgY3J1c2hpbmcgY2VpbGluZyBzcHJpbnQuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGluZGV4OiAzLFxuICAgIG5hbWU6ICdTQVdCTEFERSBTWU1QSE9OWScsXG4gICAgd29ybGRXaWR0aDogMjA2MCxcbiAgICB3b3JsZEhlaWdodDogNjgwLFxuICAgIHNwYXduOiB7IHg6IDgwLCB5OiA0NTIgfSxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgaWQ6ICdzNF93YWxsX2wnLCB4OiAtNDAsIHk6IDAsIHc6IDQwLCBoOiA2ODAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgaWQ6ICdzNF9zdGFydCcsIHg6IDAsIHk6IDUwMCwgdzogMjAwLCBoOiAxODAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIE1pZCBpc2xhbmQgYWZ0ZXIgdHdpbiBzYXdibGFkZXNcbiAgICAgIHsgaWQ6ICdzNF9taWQxJywgeDogNjYwLCB5OiA0NTAsIHc6IDE1MCwgaDogMjMwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBXYWxsLWp1bXAgcGlsbGFyIGxlZnRcbiAgICAgIHsgaWQ6ICdzNF9waWxfbCcsIHg6IDg3MCwgeTogMjQwLCB3OiAzOCwgaDogMjYwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBXYWxsLWp1bXAgY29sdW1uIHJpZ2h0XG4gICAgICB7IGlkOiAnczRfcGlsX3InLCB4OiAxMDE1LCB5OiAyMjAsIHc6IDQwLCBoOiAzNTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIFVwcGVyIGNydXNoaW5nIGNvcnJpZG9yIChtaXggb2Ygc29saWQgKyBjcnVtYmxlISlcbiAgICAgIHsgaWQ6ICdzNF9jb3JyMScsIHg6IDEwNTUsIHk6IDI2MCwgdzogMTM1LCBoOiA0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyBpZDogJ3M0X2NvcnJfYzEnLCB4OiAxMTkwLCB5OiAyNjAsIHc6IDk1LCBoOiA0MCwga2luZDogJ2NydW1ibGUnLCBjcnVtYmxlRGVsYXk6IDAuMDYgfSxcbiAgICAgIHsgaWQ6ICdzNF9jb3JyMicsIHg6IDEyODUsIHk6IDI2MCwgdzogODUsIGg6IDQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IGlkOiAnczRfY29ycl9jMicsIHg6IDEzNzAsIHk6IDI2MCwgdzogOTUsIGg6IDQwLCBraW5kOiAnY3J1bWJsZScsIGNydW1ibGVEZWxheTogMC4wNiB9LFxuICAgICAgeyBpZDogJ3M0X2NvcnIzJywgeDogMTQ2NSwgeTogMjYwLCB3OiA4MCwgaDogNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEZpbmFsIHRlcnJhY2VcbiAgICAgIHsgaWQ6ICdzNF9lbmQnLCB4OiAxODEwLCB5OiAzOTAsIHc6IDI1MCwgaDogMjkwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IGlkOiAnczRfd2FsbF9yJywgeDogMjA2MCwgeTogMCwgdzogNDAsIGg6IDY4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgc3Bpa2VzOiBbXG4gICAgICAvLyBQb3AtdXAgc3Bpa2Ugb24gbWlkMSByaWdodCBlZGdlXG4gICAgICB7XG4gICAgICAgIGlkOiAnczRfcG9wMScsXG4gICAgICAgIHg6IDc2MCxcbiAgICAgICAgeTogNDI2LFxuICAgICAgICB3OiA0NCxcbiAgICAgICAgaDogMjQsXG4gICAgICAgIGRpcjogJ3VwJyxcbiAgICAgICAgcG9wdXA6IHRydWUsXG4gICAgICAgIHRyaWdnZXJab25lOiB7IHg6IDcxNSwgeTogMzMwLCB3OiAxMDAsIGg6IDEzMCB9LFxuICAgICAgfSxcbiAgICAgIC8vIExvd2VyIHdhbGwgc3Bpa2VzIG9uIHJpZ2h0IHBpbGxhciBzbyB5b3Ugc3RheSBoaWdoXG4gICAgICB7IGlkOiAnczRfd3NwaycsIHg6IDk5MywgeTogNDMwLCB3OiAyMiwgaDogMTIwLCBkaXI6ICdsZWZ0JyB9LFxuICAgIF0sXG4gICAgc2F3czogW1xuICAgICAgLy8gU2F3IDE6IEhvcml6b250YWwgZ2xpZGVyXG4gICAgICB7IGlkOiAnczRfc2F3MScsIHgxOiAyODUsIHkxOiA0NzUsIHgyOiA0MjAsIHkyOiA0NzUsIHJhZGl1czogMjcsIHNwZWVkOiAxNDAsIHBoYXNlOiAwIH0sXG4gICAgICAvLyBTYXcgMjogVmVydGljYWwgYm91bmNlclxuICAgICAgeyBpZDogJ3M0X3NhdzInLCB4MTogNTUwLCB5MTogNDE1LCB4MjogNTUwLCB5MjogNTE1LCByYWRpdXM6IDI3LCBzcGVlZDogMTIwLCBwaGFzZTogMC4zNSB9LFxuICAgICAgLy8gU2F3IDM6IEZpbmFsIGdhcCBwb2dvIHNhd1xuICAgICAgeyBpZDogJ3M0X3NhdzMnLCB4MTogMTYxNSwgeTE6IDQzMCwgeDI6IDE3MzUsIHkyOiA0MzAsIHJhZGl1czogMjgsIHNwZWVkOiAxMzAsIHBoYXNlOiAwLjUgfSxcbiAgICBdLFxuICAgIGNydXNoZXJzOiBbXG4gICAgICAvLyBDcnVzaGluZyBjZWlsaW5nIGFjcm9zcyB0aGUgdXBwZXIgc3ByaW50IGNvcnJpZG9yXG4gICAgICB7XG4gICAgICAgIGlkOiAnczRfY3J1c2gxJyxcbiAgICAgICAgeDogMTEyMCxcbiAgICAgICAgeTogNjUsXG4gICAgICAgIHc6IDMyMCxcbiAgICAgICAgaDogOTAsXG4gICAgICAgIGR4OiAwLFxuICAgICAgICBkeTogOTgsXG4gICAgICAgIHNwZWVkOiAzODAsXG4gICAgICAgIGRlbGF5OiAwLjA4LFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxMDg1LCB5OiAxNTAsIHc6IDM2MCwgaDogMTMwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgZXhpdDogeyB4OiAxOTMwLCB5OiAzMjYsIHc6IDQ0LCBoOiA2NCB9LFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gU1RBR0UgNTogVEhFIENSVUVMIEdBVU5UTEVUXG4gIC8vIEdyYW5kIGZpbmFsZTogY3J1bWJsZSBzcHJpbnQsIHNhdyArIGJlYXQgcG9nbywgY3J1c2hpbmcgY2hpbW5leSxcbiAgLy8gY2VpbGluZyBzcXVlZXplLCBhbmQgZmluYWwgZWxldmF0ZWQgRXhpdCBEb29yIGZha2Utb3V0IVxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpbmRleDogNCxcbiAgICBuYW1lOiAnVEhFIENSVUVMIEdBVU5UTEVUJyxcbiAgICB3b3JsZFdpZHRoOiAyMjYwLFxuICAgIHdvcmxkSGVpZ2h0OiA2ODAsXG4gICAgc3Bhd246IHsgeDogNzYsIHk6IDQ2MiB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ3M1X3dhbGxfbCcsIHg6IC00MCwgeTogMCwgdzogNDAsIGg6IDY4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyBpZDogJ3M1X3N0YXJ0JywgeDogMCwgeTogNTAwLCB3OiAxNzUsIGg6IDE4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gQ3J1bWJsaW5nIHNwcmludCBicmlkZ2VcbiAgICAgIHsgaWQ6ICdzNV9jMScsIHg6IDE3NSwgeTogNTAwLCB3OiA5MiwgaDogNDAsIGtpbmQ6ICdjcnVtYmxlJywgY3J1bWJsZURlbGF5OiAwLjA2IH0sXG4gICAgICB7IGlkOiAnczVfYzInLCB4OiAyNjcsIHk6IDUwMCwgdzogOTIsIGg6IDQwLCBraW5kOiAnY3J1bWJsZScsIGNydW1ibGVEZWxheTogMC4wNiB9LFxuICAgICAgeyBpZDogJ3M1X2MzJywgeDogMzU5LCB5OiA1MDAsIHc6IDkyLCBoOiA0MCwga2luZDogJ2NydW1ibGUnLCBjcnVtYmxlRGVsYXk6IDAuMDYgfSxcbiAgICAgIC8vIExhbmRpbmcgcGFkXG4gICAgICB7IGlkOiAnczVfbWlkMScsIHg6IDQ1MSwgeTogNTAwLCB3OiAxMjAsIGg6IDE4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gQmVhdCBwbGF0Zm9ybSBiZXR3ZWVuIHR3aW4gc2F3c1xuICAgICAgeyBpZDogJ3M1X2JlYXQxJywgeDogODMwLCB5OiA0MjUsIHc6IDEwNSwgaDogMjQsIGtpbmQ6ICd2YW5pc2hfYmVhdCcsIGN5Y2xlU2VjOiAyLjIsIHBoYXNlU2VjOiAwIH0sXG4gICAgICAvLyBDaGltbmV5IGJhc2UgJiB3YWxsc1xuICAgICAgeyBpZDogJ3M1X2NoaW1fYmFzZScsIHg6IDEwOTUsIHk6IDUxMCwgdzogMTg1LCBoOiAxNzAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgaWQ6ICdzNV9jaGltX2wnLCB4OiAxMTEwLCB5OiAyMjAsIHc6IDM4LCBoOiAyMTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgaWQ6ICdzNV9jaGltX3InLCB4OiAxMjU1LCB5OiAyMTAsIHc6IDQwLCBoOiAzMDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIFVwcGVyIHNwcmludCBjb3JyaWRvclxuICAgICAgeyBpZDogJ3M1X3VwcGVyJywgeDogMTI5NSwgeTogMjMwLCB3OiAzNjUsIGg6IDQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBGaW5hbCBhcmVuYSBmbG9vclxuICAgICAgeyBpZDogJ3M1X2FyZW5hJywgeDogMTcyMCwgeTogNDQwLCB3OiA1NDAsIGg6IDI0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gSGlnaCBwZWRlc3RhbCBmb3IgdGhlIHRydWUgRXhpdCBhZnRlciBmYWtlLW91dCFcbiAgICAgIHsgaWQ6ICdzNV9oaWdoX2V4aXQnLCB4OiAyMDUwLCB5OiAyOTUsIHc6IDE2MCwgaDogMzIsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgaWQ6ICdzNV93YWxsX3InLCB4OiAyMjYwLCB5OiAwLCB3OiA0MCwgaDogNjgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBzcGlrZXM6IFtcbiAgICAgIC8vIFBvcC11cCBzcGlrZSBtaWQtY3J1bWJsZSBicmlkZ2VcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNV9wb3BfYnJpZGdlJyxcbiAgICAgICAgeDogMjkyLFxuICAgICAgICB5OiA0NzYsXG4gICAgICAgIHc6IDQ0LFxuICAgICAgICBoOiAyNCxcbiAgICAgICAgZGlyOiAndXAnLFxuICAgICAgICBwb3B1cDogdHJ1ZSxcbiAgICAgICAgdHJpZ2dlclpvbmU6IHsgeDogMjM1LCB5OiAzODAsIHc6IDEyMCwgaDogMTQwIH0sXG4gICAgICB9LFxuICAgICAgLy8gUG9wLXVwIHNwaWtlIGluc2lkZSB1cHBlciBjcnVzaGVyIGNvcnJpZG9yXG4gICAgICB7XG4gICAgICAgIGlkOiAnczVfcG9wX3VwcGVyJyxcbiAgICAgICAgeDogMTQ4NSxcbiAgICAgICAgeTogMjA2LFxuICAgICAgICB3OiA0NCxcbiAgICAgICAgaDogMjQsXG4gICAgICAgIGRpcjogJ3VwJyxcbiAgICAgICAgcG9wdXA6IHRydWUsXG4gICAgICAgIHRyaWdnZXJab25lOiB7IHg6IDE0MjUsIHk6IDEyMCwgdzogMTIwLCBoOiAxMjAgfSxcbiAgICAgIH0sXG4gICAgICAvLyBQb3AtdXAgc3Bpa2Ugcm93IGluIGZpbmFsIGFyZW5hICh0dXJucyBpbnRvIHBvZ28gbGF1bmNocGFkIHRvIHJlYWNoIGhpZ2ggZXhpdCEpXG4gICAgICB7XG4gICAgICAgIGlkOiAnczVfZmluYWxfc3Bpa2VzJyxcbiAgICAgICAgeDogMTg0NSxcbiAgICAgICAgeTogNDE0LFxuICAgICAgICB3OiAxNzAsXG4gICAgICAgIGg6IDI2LFxuICAgICAgICBkaXI6ICd1cCcsXG4gICAgICAgIHBvcHVwOiB0cnVlLFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxODA1LCB5OiAzMDAsIHc6IDE4MCwgaDogMTYwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgc2F3czogW1xuICAgICAgeyBpZDogJ3M1X3NhdzEnLCB4MTogNjQ1LCB5MTogNDgwLCB4MjogNzY1LCB5MjogNDgwLCByYWRpdXM6IDI2LCBzcGVlZDogMTM1LCBwaGFzZTogMCB9LFxuICAgICAgeyBpZDogJ3M1X3NhdzInLCB4MTogMTAxMCwgeTE6IDM5NSwgeDI6IDEwMTAsIHkyOiA0OTUsIHJhZGl1czogMjYsIHNwZWVkOiAxMjUsIHBoYXNlOiAwLjQgfSxcbiAgICAgIC8vIEhlbHBmdWwvZGVhZGx5IHNhd2JsYWRlIG5lYXIgaGlnaCBleGl0IHBlZGVzdGFsIGZvciBjaGFpbmluZyB0aGUgZmluYWwgcG9nb1xuICAgICAgeyBpZDogJ3M1X3NhdzMnLCB4MTogMTk2NSwgeTE6IDM0NSwgeDI6IDIwMTAsIHkyOiAzNDUsIHJhZGl1czogMjQsIHNwZWVkOiA5NSwgcGhhc2U6IDAuMiB9LFxuICAgIF0sXG4gICAgY3J1c2hlcnM6IFtcbiAgICAgIC8vIENoaW1uZXkgd2FsbCBjcnVzaGVyXG4gICAgICB7XG4gICAgICAgIGlkOiAnczVfY3J1c2hfY2hpbScsXG4gICAgICAgIHg6IDExMTAsXG4gICAgICAgIHk6IDI1NSxcbiAgICAgICAgdzogMzgsXG4gICAgICAgIGg6IDE0NSxcbiAgICAgICAgZHg6IDQ2LFxuICAgICAgICBkeTogMCxcbiAgICAgICAgc3BlZWQ6IDIxMCxcbiAgICAgICAgZGVsYXk6IDAuMTQsXG4gICAgICAgIHRyaWdnZXJab25lOiB7IHg6IDExNDgsIHk6IDI1MCwgdzogMTEwLCBoOiAxODAgfSxcbiAgICAgIH0sXG4gICAgICAvLyBVcHBlciBjZWlsaW5nIGNydXNoZXJcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNV9jcnVzaF9jZWlsJyxcbiAgICAgICAgeDogMTM1MCxcbiAgICAgICAgeTogNDAsXG4gICAgICAgIHc6IDI1NSxcbiAgICAgICAgaDogODUsXG4gICAgICAgIGR4OiAwLFxuICAgICAgICBkeTogOTgsXG4gICAgICAgIHNwZWVkOiA0MTAsXG4gICAgICAgIGRlbGF5OiAwLjA4LFxuICAgICAgICB0cmlnZ2VyWm9uZTogeyB4OiAxMzIwLCB5OiAxMjAsIHc6IDMwMCwgaDogMTMwIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgZXhpdDoge1xuICAgICAgeDogMTg2NSxcbiAgICAgIHk6IDM3NixcbiAgICAgIHc6IDQ0LFxuICAgICAgaDogNjQsXG4gICAgICBmYWtlb3V0OiB7XG4gICAgICAgIHRyaWdnZXJab25lOiB7IHg6IDE3ODUsIHk6IDMwMCwgdzogMTUwLCBoOiAxNjAgfSxcbiAgICAgICAgbW92ZVRvWDogMjExMCxcbiAgICAgICAgbW92ZVRvWTogMjMxLFxuICAgICAgICB0cmlnZ2VyU3Bpa2VJZHM6IFsnczVfZmluYWxfc3Bpa2VzJ10sXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCB0eXBlIHtcbiAgQ3J1c2hlckRlZixcbiAgRXhpdERlZixcbiAgSW5wdXRTdGF0ZSxcbiAgUGxhdGZvcm1EZWYsXG4gIFBsYXllclN0YXRlLFxuICBSZWN0LFxuICBTYXdEZWYsXG4gIFNoYXJkLFxuICBTaG9ja1JpbmcsXG4gIFNwYXJrLFxuICBTcGlrZURlZixcbiAgU3RhZ2VEZWYsXG59IGZyb20gJy4vdHlwZXMnO1xuXG4vLyBUdW5lZCBwcmVjaXNpb24gcGxhdGZvcm1lciBjb25zdGFudHNcbmV4cG9ydCBjb25zdCBQSFlTSUNTID0ge1xuICBHUkFWSVRZOiAxOTUwLFxuICBNQVhfRkFMTDogOTIwLFxuICBXQUxMX1NMSURFX1NQRUVEOiAxMTUsXG4gIE1PVkVfU1BFRUQ6IDMyNSxcbiAgR1JPVU5EX0FDQ0VMOiAyOTAwLFxuICBHUk9VTkRfREVDRUw6IDI4MDAsXG4gIEFJUl9BQ0NFTDogMjEwMCxcbiAgQUlSX0RFQ0VMOiAxMTAwLFxuICBKVU1QX1ZFTDogLTYyNSxcbiAgSlVNUF9DVVRfTVVMVDogMC40OCxcbiAgV0FMTF9KVU1QX1ZYOiAzNDUsXG4gIFdBTExfSlVNUF9WWTogLTU5NSxcbiAgV0FMTF9KVU1QX0xPQ0s6IDAuMDk1LFxuICBQT0dPX1ZFTDogLTU5NSxcbiAgQ09ZT1RFX1RJTUU6IDAuMTA1LFxuICBKVU1QX0JVRkZFUjogMC4xMjUsXG4gIFNMQVNIX0RVUkFUSU9OOiAwLjEzNSxcbiAgU0xBU0hfQ09PTERPV046IDAuMTksXG4gIFJFU1BBV05fREVMQVk6IDAuNDQsXG4gIFBMQVlFUl9XOiAxOCxcbiAgUExBWUVSX0g6IDM4LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBSdW50aW1lUGxhdGZvcm0ge1xuICBkZWY6IFBsYXRmb3JtRGVmO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbiAgLyoqIEZvciBjcnVtYmxlOiAwID0gaW50YWN0LCAxID0gc2hha2luZywgMiA9IGZhbGxpbmcgKi9cbiAgY3J1bWJsZVN0YXRlOiAwIHwgMSB8IDI7XG4gIGNydW1ibGVUaW1lcjogbnVtYmVyO1xuICBmYWxsVnk6IG51bWJlcjtcbiAgLyoqIEZvciB2YW5pc2hfYmVhdCAvIHZhbmlzaF9hcHByb2FjaCB2aXN1YWwgYWxwaGEgMC4uMSAqL1xuICBhbHBoYTogbnVtYmVyO1xuICB2YW5pc2hUcmlnZ2VyZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUnVudGltZVNwaWtlIHtcbiAgZGVmOiBTcGlrZURlZjtcbiAgdHJpZ2dlcmVkOiBib29sZWFuO1xuICAvKiogMCA9IGhpZGRlbiBmbHVzaCwgMSA9IGZ1bGx5IGV4dGVuZGVkICovXG4gIGV4dGVuZDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJ1bnRpbWVTYXcge1xuICBkZWY6IFNhd0RlZjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGFuZ2xlOiBudW1iZXI7XG4gIHByb2dyZXNzOiBudW1iZXI7XG4gIGRpcjogMSB8IC0xO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJ1bnRpbWVDcnVzaGVyIHtcbiAgZGVmOiBDcnVzaGVyRGVmO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIHRyaWdnZXJlZDogYm9vbGVhbjtcbiAgZGVsYXlUaW1lcjogbnVtYmVyO1xuICBwcm9ncmVzczogbnVtYmVyOyAvLyAwLi4xXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUnVudGltZUV4aXQge1xuICBkZWY6IEV4aXREZWY7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB3OiBudW1iZXI7XG4gIGg6IG51bWJlcjtcbiAgZmFrZVRyaWdnZXJlZDogYm9vbGVhbjtcbiAgbW92ZVByb2dyZXNzOiBudW1iZXI7IC8vIDAuLjFcbiAgZ2xpdGNoVGltZXI6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBvbkp1bXA6ICgpID0+IHZvaWQ7XG4gIG9uV2FsbEp1bXA6ICgpID0+IHZvaWQ7XG4gIG9uU2xhc2g6ICgpID0+IHZvaWQ7XG4gIG9uUG9nbzogKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB2b2lkO1xuICBvbkRlYXRoOiAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVHJhcDogKCkgPT4gdm9pZDtcbiAgb25DcnVtYmxlOiAoKSA9PiB2b2lkO1xuICBvblN0YWdlQ2xlYXI6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBTdGFnZVNpbXVsYXRpb24ge1xuICBwdWJsaWMgc3RhZ2U6IFN0YWdlRGVmO1xuICBwdWJsaWMgcGxheWVyOiBQbGF5ZXJTdGF0ZTtcbiAgcHVibGljIHBsYXRmb3JtczogUnVudGltZVBsYXRmb3JtW10gPSBbXTtcbiAgcHVibGljIHNwaWtlczogUnVudGltZVNwaWtlW10gPSBbXTtcbiAgcHVibGljIHNhd3M6IFJ1bnRpbWVTYXdbXSA9IFtdO1xuICBwdWJsaWMgY3J1c2hlcnM6IFJ1bnRpbWVDcnVzaGVyW10gPSBbXTtcbiAgcHVibGljIGV4aXQhOiBSdW50aW1lRXhpdDtcblxuICBwdWJsaWMgc2hhcmRzOiBTaGFyZFtdID0gW107XG4gIHB1YmxpYyBzcGFya3M6IFNwYXJrW10gPSBbXTtcbiAgcHVibGljIHJpbmdzOiBTaG9ja1JpbmdbXSA9IFtdO1xuXG4gIHB1YmxpYyBlbGFwc2VkID0gMDtcbiAgcHVibGljIGhpdFN0b3AgPSAwO1xuICBwdWJsaWMgc2hha2VUaW1lciA9IDA7XG4gIHB1YmxpYyBzaGFrZUludGVuc2l0eSA9IDA7XG4gIHB1YmxpYyBzdGFnZUNsZWFyZWQgPSBmYWxzZTtcbiAgcHVibGljIGRlYXRoc0luU3RhZ2UgPSAwO1xuXG4gIHByaXZhdGUgZXZlbnRzOiBTaW1FdmVudHM7XG5cbiAgY29uc3RydWN0b3Ioc3RhZ2U6IFN0YWdlRGVmLCBldmVudHM6IFNpbUV2ZW50cykge1xuICAgIHRoaXMuc3RhZ2UgPSBzdGFnZTtcbiAgICB0aGlzLmV2ZW50cyA9IGV2ZW50cztcbiAgICB0aGlzLnBsYXllciA9IHRoaXMuY3JlYXRlUGxheWVyKHN0YWdlLnNwYXduLngsIHN0YWdlLnNwYXduLnkpO1xuICAgIHRoaXMucmVzZXRTdGFnZShmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBsYXllcih4OiBudW1iZXIsIHk6IG51bWJlcik6IFBsYXllclN0YXRlIHtcbiAgICBjb25zdCBzY2FyZiA9IEFycmF5LmZyb20oeyBsZW5ndGg6IDUgfSwgKCkgPT4gKHsgeDogeCArIDksIHk6IHkgKyAxNCB9KSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgdzogUEhZU0lDUy5QTEFZRVJfVyxcbiAgICAgIGg6IFBIWVNJQ1MuUExBWUVSX0gsXG4gICAgICB2eDogMCxcbiAgICAgIHZ5OiAwLFxuICAgICAgZmFjaW5nOiAxLFxuICAgICAgb25Hcm91bmQ6IGZhbHNlLFxuICAgICAgb25XYWxsOiAwLFxuICAgICAgY295b3RlVGltZXI6IDAsXG4gICAgICBqdW1wQnVmZmVyVGltZXI6IDAsXG4gICAgICB3YWxsSnVtcExvY2tUaW1lcjogMCxcbiAgICAgIHNsYXNoVGltZXI6IDAsXG4gICAgICBzbGFzaENvb2xkb3duOiAwLFxuICAgICAgc2xhc2hEaWRQb2dvOiBmYWxzZSxcbiAgICAgIGFsaXZlOiB0cnVlLFxuICAgICAgcmVzcGF3blRpbWVyOiAwLFxuICAgICAgcnVuQ3ljbGU6IDAsXG4gICAgICBzcXVhc2hYOiAxLFxuICAgICAgc3F1YXNoWTogMSxcbiAgICAgIHNjYXJmLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgcmVzZXRTdGFnZShrZWVwU2hhcmRzID0gdHJ1ZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhZ2VDbGVhcmVkID0gZmFsc2U7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLnBsYXllciA9IHRoaXMuY3JlYXRlUGxheWVyKHRoaXMuc3RhZ2Uuc3Bhd24ueCwgdGhpcy5zdGFnZS5zcGF3bi55KTtcblxuICAgIHRoaXMucGxhdGZvcm1zID0gdGhpcy5zdGFnZS5wbGF0Zm9ybXMubWFwKChkZWYpID0+ICh7XG4gICAgICBkZWYsXG4gICAgICB4OiBkZWYueCxcbiAgICAgIHk6IGRlZi55LFxuICAgICAgdzogZGVmLncsXG4gICAgICBoOiBkZWYuaCxcbiAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICAgIGNydW1ibGVTdGF0ZTogMCxcbiAgICAgIGNydW1ibGVUaW1lcjogMCxcbiAgICAgIGZhbGxWeTogMCxcbiAgICAgIGFscGhhOiAxLFxuICAgICAgdmFuaXNoVHJpZ2dlcmVkOiBmYWxzZSxcbiAgICB9KSk7XG5cbiAgICB0aGlzLnNwaWtlcyA9IHRoaXMuc3RhZ2Uuc3Bpa2VzLm1hcCgoZGVmKSA9PiAoe1xuICAgICAgZGVmLFxuICAgICAgdHJpZ2dlcmVkOiAhZGVmLnBvcHVwLFxuICAgICAgZXh0ZW5kOiBkZWYucG9wdXAgPyAwIDogMSxcbiAgICB9KSk7XG5cbiAgICB0aGlzLnNhd3MgPSB0aGlzLnN0YWdlLnNhd3MubWFwKChkZWYpID0+IHtcbiAgICAgIGNvbnN0IHAgPSBkZWYucGhhc2UgPz8gMDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGRlZixcbiAgICAgICAgeDogZGVmLngxICsgKGRlZi54MiAtIGRlZi54MSkgKiBwLFxuICAgICAgICB5OiBkZWYueTEgKyAoZGVmLnkyIC0gZGVmLnkxKSAqIHAsXG4gICAgICAgIGFuZ2xlOiAwLFxuICAgICAgICBwcm9ncmVzczogcCxcbiAgICAgICAgZGlyOiAxLFxuICAgICAgfTtcbiAgICB9KTtcblxuICAgIHRoaXMuY3J1c2hlcnMgPSB0aGlzLnN0YWdlLmNydXNoZXJzLm1hcCgoZGVmKSA9PiAoe1xuICAgICAgZGVmLFxuICAgICAgeDogZGVmLngsXG4gICAgICB5OiBkZWYueSxcbiAgICAgIHc6IGRlZi53LFxuICAgICAgaDogZGVmLmgsXG4gICAgICB0cmlnZ2VyZWQ6IGZhbHNlLFxuICAgICAgZGVsYXlUaW1lcjogZGVmLmRlbGF5ID8/IDAsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICB9KSk7XG5cbiAgICB0aGlzLmV4aXQgPSB7XG4gICAgICBkZWY6IHRoaXMuc3RhZ2UuZXhpdCxcbiAgICAgIHg6IHRoaXMuc3RhZ2UuZXhpdC54LFxuICAgICAgeTogdGhpcy5zdGFnZS5leGl0LnksXG4gICAgICB3OiB0aGlzLnN0YWdlLmV4aXQudyxcbiAgICAgIGg6IHRoaXMuc3RhZ2UuZXhpdC5oLFxuICAgICAgZmFrZVRyaWdnZXJlZDogZmFsc2UsXG4gICAgICBtb3ZlUHJvZ3Jlc3M6IDAsXG4gICAgICBnbGl0Y2hUaW1lcjogMCxcbiAgICB9O1xuXG4gICAgaWYgKCFrZWVwU2hhcmRzKSB7XG4gICAgICB0aGlzLnNoYXJkcyA9IFtdO1xuICAgICAgdGhpcy5zcGFya3MgPSBbXTtcbiAgICAgIHRoaXMucmluZ3MgPSBbXTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdDogbnVtYmVyLCBpbnB1dDogSW5wdXRTdGF0ZSwgZGVtb01vZGUgPSBmYWxzZSk6IHZvaWQge1xuICAgIC8vIENsYW1wIGR0IGFuZCB1cGRhdGUgaGl0LXN0b3AgLyBzaGFrZVxuICAgIGNvbnN0IHNhZmVEdCA9IE1hdGgubWluKE1hdGgubWF4KGR0LCAwKSwgMC4wNSk7XG4gICAgaWYgKHRoaXMuc2hha2VUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc2hha2VUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc2hha2VUaW1lciAtIHNhZmVEdCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHBhcnRpY2xlcyBldmVuIGR1cmluZyBoaXQtc3RvcFxuICAgIHRoaXMudXBkYXRlRWZmZWN0cyhzYWZlRHQpO1xuXG4gICAgaWYgKHRoaXMuaGl0U3RvcCA+IDApIHtcbiAgICAgIHRoaXMuaGl0U3RvcCA9IE1hdGgubWF4KDAsIHRoaXMuaGl0U3RvcCAtIHNhZmVEdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbGFwc2VkICs9IHNhZmVEdDtcblxuICAgIC8vIFVwZGF0ZSBzYXdzIGV2ZW4gaW4gZGVtby90aXRsZSBtb2RlIHNvIHdvcmxkIGZlZWxzIGFsaXZlXG4gICAgdGhpcy51cGRhdGVTYXdzKHNhZmVEdCk7XG4gICAgdGhpcy51cGRhdGVQbGF0Zm9ybXMoc2FmZUR0LCBkZW1vTW9kZSk7XG5cbiAgICBpZiAoZGVtb01vZGUpIHtcbiAgICAgIC8vIEdlbnRsZSBicmVhdGhpbmcgaWRsZSBpbiB0aXRsZSBzY3JlZW5cbiAgICAgIHRoaXMucGxheWVyLnJ1bkN5Y2xlICs9IHNhZmVEdCAqIDIuMjtcbiAgICAgIHRoaXMudXBkYXRlU2NhcmYoc2FmZUR0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGFnZUNsZWFyZWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG5cbiAgICBpZiAoIXAuYWxpdmUpIHtcbiAgICAgIHAucmVzcGF3blRpbWVyIC09IHNhZmVEdDtcbiAgICAgIGlmIChwLnJlc3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucmVzZXRTdGFnZSh0cnVlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUNydXNoZXJzKHNhZmVEdCk7XG4gICAgdGhpcy51cGRhdGVTcGlrZXMoc2FmZUR0KTtcbiAgICB0aGlzLnVwZGF0ZUV4aXQoc2FmZUR0KTtcblxuICAgIC8vIC0tLSBQbGF5ZXIgVGltZXJzIC0tLVxuICAgIGlmIChwLmNveW90ZVRpbWVyID4gMCkgcC5jb3lvdGVUaW1lciA9IE1hdGgubWF4KDAsIHAuY295b3RlVGltZXIgLSBzYWZlRHQpO1xuICAgIGlmIChwLmp1bXBCdWZmZXJUaW1lciA+IDApIHAuanVtcEJ1ZmZlclRpbWVyID0gTWF0aC5tYXgoMCwgcC5qdW1wQnVmZmVyVGltZXIgLSBzYWZlRHQpO1xuICAgIGlmIChwLndhbGxKdW1wTG9ja1RpbWVyID4gMCkgcC53YWxsSnVtcExvY2tUaW1lciA9IE1hdGgubWF4KDAsIHAud2FsbEp1bXBMb2NrVGltZXIgLSBzYWZlRHQpO1xuICAgIGlmIChwLnNsYXNoQ29vbGRvd24gPiAwKSBwLnNsYXNoQ29vbGRvd24gPSBNYXRoLm1heCgwLCBwLnNsYXNoQ29vbGRvd24gLSBzYWZlRHQpO1xuICAgIGlmIChwLnNsYXNoVGltZXIgPiAwKSB7XG4gICAgICBwLnNsYXNoVGltZXIgPSBNYXRoLm1heCgwLCBwLnNsYXNoVGltZXIgLSBzYWZlRHQpO1xuICAgIH1cblxuICAgIC8vIFNtb290aCBzcXVhc2ggJiBzdHJldGNoIHJlY292ZXJ5XG4gICAgcC5zcXVhc2hYICs9ICgxIC0gcC5zcXVhc2hYKSAqIE1hdGgubWluKDEsIHNhZmVEdCAqIDE4KTtcbiAgICBwLnNxdWFzaFkgKz0gKDEgLSBwLnNxdWFzaFkpICogTWF0aC5taW4oMSwgc2FmZUR0ICogMTgpO1xuXG4gICAgLy8gLS0tIERvd253YXJkIEFpci1TbGFzaCAvIFBvZ28gSW5wdXQgLS0tXG4gICAgLy8gVHJpZ2dlciBvbiBkZWRpY2F0ZWQgc2xhc2gga2V5IChaL0ovWC9DbGljaykgd2hpbGUgYWlyYm9ybmUsIE9SIERvd24gKyBKdW1wIHdoaWxlIGFpcmJvcm5lXG4gICAgY29uc3Qgd2FudHNTbGFzaCA9XG4gICAgICAhcC5vbkdyb3VuZCAmJlxuICAgICAgcC5zbGFzaENvb2xkb3duIDw9IDAgJiZcbiAgICAgIChpbnB1dC5zbGFzaFByZXNzZWQgfHwgKGlucHV0LmRvd24gJiYgaW5wdXQuanVtcFByZXNzZWQpKTtcblxuICAgIGlmICh3YW50c1NsYXNoKSB7XG4gICAgICBwLnNsYXNoVGltZXIgPSBQSFlTSUNTLlNMQVNIX0RVUkFUSU9OO1xuICAgICAgcC5zbGFzaENvb2xkb3duID0gUEhZU0lDUy5TTEFTSF9DT09MRE9XTjtcbiAgICAgIHAuc2xhc2hEaWRQb2dvID0gZmFsc2U7XG4gICAgICB0aGlzLmV2ZW50cy5vblNsYXNoKCk7XG4gICAgfVxuXG4gICAgLy8gSnVtcCBidWZmZXIgKGRvbid0IGJ1ZmZlciBhIHJlZ3VsYXIganVtcCBpZiBwbGF5ZXIgaW50ZW50aW9uYWxseSBkaWQgRG93bitKdW1wIHBvZ28gaW4gbWlkLWFpcilcbiAgICBpZiAoaW5wdXQuanVtcFByZXNzZWQgJiYgIShpbnB1dC5kb3duICYmICFwLm9uR3JvdW5kKSkge1xuICAgICAgcC5qdW1wQnVmZmVyVGltZXIgPSBQSFlTSUNTLkpVTVBfQlVGRkVSO1xuICAgIH1cblxuICAgIC8vIC0tLSBIb3Jpem9udGFsIEFjY2VsZXJhdGlvbiAtLS1cbiAgICBjb25zdCBtb3ZlRGlyID0gKGlucHV0LnJpZ2h0ID8gMSA6IDApIC0gKGlucHV0LmxlZnQgPyAxIDogMCk7XG4gICAgaWYgKHAud2FsbEp1bXBMb2NrVGltZXIgPD0gMCkge1xuICAgICAgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgICAgcC5mYWNpbmcgPSBtb3ZlRGlyIGFzIDEgfCAtMTtcbiAgICAgICAgY29uc3QgYWNjZWwgPSBwLm9uR3JvdW5kID8gUEhZU0lDUy5HUk9VTkRfQUNDRUwgOiBQSFlTSUNTLkFJUl9BQ0NFTDtcbiAgICAgICAgcC52eCArPSBtb3ZlRGlyICogYWNjZWwgKiBzYWZlRHQ7XG4gICAgICAgIGlmIChNYXRoLmFicyhwLnZ4KSA+IFBIWVNJQ1MuTU9WRV9TUEVFRCkge1xuICAgICAgICAgIHAudnggPSBNYXRoLnNpZ24ocC52eCkgKiBQSFlTSUNTLk1PVkVfU1BFRUQ7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRlY2VsID0gcC5vbkdyb3VuZCA/IFBIWVNJQ1MuR1JPVU5EX0RFQ0VMIDogUEhZU0lDUy5BSVJfREVDRUw7XG4gICAgICAgIGlmIChNYXRoLmFicyhwLnZ4KSA8PSBkZWNlbCAqIHNhZmVEdCkge1xuICAgICAgICAgIHAudnggPSAwO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHAudnggLT0gTWF0aC5zaWduKHAudngpICogZGVjZWwgKiBzYWZlRHQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAtLS0gSnVtcCAmIFdhbGwtSnVtcCAtLS1cbiAgICBpZiAocC5qdW1wQnVmZmVyVGltZXIgPiAwKSB7XG4gICAgICBpZiAocC5jb3lvdGVUaW1lciA+IDApIHtcbiAgICAgICAgLy8gR3JvdW5kIC8gY295b3RlIGp1bXBcbiAgICAgICAgcC52eSA9IFBIWVNJQ1MuSlVNUF9WRUw7XG4gICAgICAgIHAub25Hcm91bmQgPSBmYWxzZTtcbiAgICAgICAgcC5jb3lvdGVUaW1lciA9IDA7XG4gICAgICAgIHAuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgcC5zcXVhc2hYID0gMC43ODtcbiAgICAgICAgcC5zcXVhc2hZID0gMS4yNjtcbiAgICAgICAgdGhpcy5zcGF3bkR1c3QocC54ICsgcC53ICogMC41LCBwLnkgKyBwLmgsIDUpO1xuICAgICAgICB0aGlzLmV2ZW50cy5vbkp1bXAoKTtcbiAgICAgIH0gZWxzZSBpZiAocC5vbldhbGwgIT09IDApIHtcbiAgICAgICAgLy8gQ3Jpc3Agd2FsbC1qdW1wIGF3YXkgZnJvbSB3YWxsXG4gICAgICAgIHAudnggPSAtcC5vbldhbGwgKiBQSFlTSUNTLldBTExfSlVNUF9WWDtcbiAgICAgICAgcC52eSA9IFBIWVNJQ1MuV0FMTF9KVU1QX1ZZO1xuICAgICAgICBwLmZhY2luZyA9ICgtcC5vbldhbGwpIGFzIDEgfCAtMTtcbiAgICAgICAgcC53YWxsSnVtcExvY2tUaW1lciA9IFBIWVNJQ1MuV0FMTF9KVU1QX0xPQ0s7XG4gICAgICAgIHAuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgcC5zcXVhc2hYID0gMC43NjtcbiAgICAgICAgcC5zcXVhc2hZID0gMS4yNDtcbiAgICAgICAgY29uc3Qgd3ggPSBwLm9uV2FsbCA9PT0gMSA/IHAueCArIHAudyA6IHAueDtcbiAgICAgICAgdGhpcy5zcGF3bkR1c3Qod3gsIHAueSArIHAuaCAqIDAuNSwgNik7XG4gICAgICAgIHRoaXMuZXZlbnRzLm9uV2FsbEp1bXAoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWYXJpYWJsZSBqdW1wIGhlaWdodCBjdXQgb24gcmVsZWFzZVxuICAgIGlmICghaW5wdXQuanVtcEhlbGQgJiYgcC52eSA8IC0xODAgJiYgcC53YWxsSnVtcExvY2tUaW1lciA8PSAwICYmICFwLnNsYXNoRGlkUG9nbykge1xuICAgICAgcC52eSAqPSBNYXRoLnBvdyhQSFlTSUNTLkpVTVBfQ1VUX01VTFQsIHNhZmVEdCAqIDE4KTtcbiAgICB9XG5cbiAgICAvLyAtLS0gR3Jhdml0eSAmIFdhbGwgU2xpZGUgLS0tXG4gICAgY29uc3QgcHJlc3NpbmdJbnRvV2FsbCA9XG4gICAgICAhcC5vbkdyb3VuZCAmJlxuICAgICAgKChwLm9uV2FsbCA9PT0gLTEgJiYgaW5wdXQubGVmdCkgfHwgKHAub25XYWxsID09PSAxICYmIGlucHV0LnJpZ2h0KSk7XG5cbiAgICBwLnZ5ICs9IFBIWVNJQ1MuR1JBVklUWSAqIHNhZmVEdDtcbiAgICBjb25zdCBtYXhGYWxsID0gcHJlc3NpbmdJbnRvV2FsbCAmJiBwLnZ5ID4gMCA/IFBIWVNJQ1MuV0FMTF9TTElERV9TUEVFRCA6IFBIWVNJQ1MuTUFYX0ZBTEw7XG4gICAgaWYgKHAudnkgPiBtYXhGYWxsKSB7XG4gICAgICBwLnZ5ID0gbWF4RmFsbDtcbiAgICB9XG5cbiAgICBpZiAocHJlc3NpbmdJbnRvV2FsbCAmJiBwLnZ5ID4gMzAgJiYgTWF0aC5yYW5kb20oKSA8IHNhZmVEdCAqIDE4KSB7XG4gICAgICBjb25zdCB3eCA9IHAub25XYWxsID09PSAxID8gcC54ICsgcC53IDogcC54O1xuICAgICAgdGhpcy5zcGFya3MucHVzaCh7XG4gICAgICAgIHg6IHd4LFxuICAgICAgICB5OiBwLnkgKyBwLmggKiAwLjM1ICsgTWF0aC5yYW5kb20oKSAqIDE0LFxuICAgICAgICB2eDogLXAub25XYWxsICogKDE4ICsgTWF0aC5yYW5kb20oKSAqIDI2KSxcbiAgICAgICAgdnk6IC0xNSAtIE1hdGgucmFuZG9tKCkgKiAzNSxcbiAgICAgICAgc2l6ZTogMi41LFxuICAgICAgICBjb2xvcjogMHgxNDE0MTYsXG4gICAgICAgIGxpZmU6IDAuMTgsXG4gICAgICAgIG1heExpZmU6IDAuMTgsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAtLS0gTW92ZSAmIFJlc29sdmUgQ29sbGlzaW9ucyAtLS1cbiAgICBjb25zdCB3YXNPbkdyb3VuZCA9IHAub25Hcm91bmQ7XG4gICAgY29uc3Qgc29saWRzID0gdGhpcy5nZXRBY3RpdmVTb2xpZFJlY3RzKCk7XG5cbiAgICAvLyBIb3Jpem9udGFsIHN0ZXBcbiAgICBwLnggKz0gcC52eCAqIHNhZmVEdDtcbiAgICBwLm9uV2FsbCA9IDA7XG4gICAgZm9yIChjb25zdCBzIG9mIHNvbGlkcykge1xuICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKHAueCwgcC55LCBwLncsIHAuaCwgcy54LCBzLnksIHMudywgcy5oKSkge1xuICAgICAgICBpZiAocC52eCA+IDApIHtcbiAgICAgICAgICBwLnggPSBzLnggLSBwLnc7XG4gICAgICAgICAgcC52eCA9IDA7XG4gICAgICAgICAgcC5vbldhbGwgPSAxO1xuICAgICAgICB9IGVsc2UgaWYgKHAudnggPCAwKSB7XG4gICAgICAgICAgcC54ID0gcy54ICsgcy53O1xuICAgICAgICAgIHAudnggPSAwO1xuICAgICAgICAgIHAub25XYWxsID0gLTE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbHNvIHByb2JlIDJweCBsZWZ0L3JpZ2h0IGZvciByZXNwb25zaXZlIHdhbGwtc2xpZGUgLyB3YWxsLWp1bXAgZm9yZ2l2ZW5lc3NcbiAgICBpZiAocC5vbldhbGwgPT09IDAgJiYgIXAub25Hcm91bmQpIHtcbiAgICAgIGZvciAoY29uc3QgcyBvZiBzb2xpZHMpIHtcbiAgICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKHAueCArIDIuNSwgcC55ICsgNCwgcC53LCBwLmggLSA4LCBzLngsIHMueSwgcy53LCBzLmgpKSB7XG4gICAgICAgICAgcC5vbldhbGwgPSAxO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnJlY3RzT3ZlcmxhcChwLnggLSAyLjUsIHAueSArIDQsIHAudywgcC5oIC0gOCwgcy54LCBzLnksIHMudywgcy5oKSkge1xuICAgICAgICAgIHAub25XYWxsID0gLTE7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWZXJ0aWNhbCBzdGVwXG4gICAgcC55ICs9IHAudnkgKiBzYWZlRHQ7XG4gICAgcC5vbkdyb3VuZCA9IGZhbHNlO1xuICAgIGxldCBsYW5kZWRQbGF0Zm9ybTogUnVudGltZVBsYXRmb3JtIHwgbnVsbCA9IG51bGw7XG5cbiAgICBmb3IgKGNvbnN0IHMgb2Ygc29saWRzKSB7XG4gICAgICBpZiAodGhpcy5yZWN0c092ZXJsYXAocC54LCBwLnksIHAudywgcC5oLCBzLngsIHMueSwgcy53LCBzLmgpKSB7XG4gICAgICAgIGlmIChwLnZ5ID49IDApIHtcbiAgICAgICAgICBwLnkgPSBzLnkgLSBwLmg7XG4gICAgICAgICAgaWYgKCF3YXNPbkdyb3VuZCAmJiBwLnZ5ID4gMjIwKSB7XG4gICAgICAgICAgICBwLnNxdWFzaFggPSAxLjI0O1xuICAgICAgICAgICAgcC5zcXVhc2hZID0gMC43ODtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25EdXN0KHAueCArIHAudyAqIDAuNSwgcC55ICsgcC5oLCA1KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcC52eSA9IDA7XG4gICAgICAgICAgcC5vbkdyb3VuZCA9IHRydWU7XG4gICAgICAgICAgcC5zbGFzaERpZFBvZ28gPSBmYWxzZTtcbiAgICAgICAgICBpZiAocy5wbGF0KSBsYW5kZWRQbGF0Zm9ybSA9IHMucGxhdDtcbiAgICAgICAgfSBlbHNlIGlmIChwLnZ5IDwgMCkge1xuICAgICAgICAgIHAueSA9IHMueSArIHMuaDtcbiAgICAgICAgICBwLnZ5ID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChwLm9uR3JvdW5kKSB7XG4gICAgICBwLmNveW90ZVRpbWVyID0gUEhZU0lDUy5DT1lPVEVfVElNRTtcbiAgICAgIGlmIChNYXRoLmFicyhwLnZ4KSA+IDIwKSB7XG4gICAgICAgIHAucnVuQ3ljbGUgKz0gc2FmZUR0ICogKE1hdGguYWJzKHAudngpIC8gMjgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcC5ydW5DeWNsZSArPSBzYWZlRHQgKiAyO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgZmFsc2UgZmxvb3IgY3J1bWJsZSBpbW1lZGlhdGVseSB1cG9uIGxhbmRpbmchXG4gICAgaWYgKGxhbmRlZFBsYXRmb3JtICYmIGxhbmRlZFBsYXRmb3JtLmRlZi5raW5kID09PSAnY3J1bWJsZScgJiYgbGFuZGVkUGxhdGZvcm0uY3J1bWJsZVN0YXRlID09PSAwKSB7XG4gICAgICBsYW5kZWRQbGF0Zm9ybS5jcnVtYmxlU3RhdGUgPSAxO1xuICAgICAgbGFuZGVkUGxhdGZvcm0uY3J1bWJsZVRpbWVyID0gbGFuZGVkUGxhdGZvcm0uZGVmLmNydW1ibGVEZWxheSA/PyAwLjA2O1xuICAgICAgdGhpcy5ldmVudHMub25DcnVtYmxlKCk7XG4gICAgfVxuXG4gICAgLy8gLS0tIERvd253YXJkIFNsYXNoIFBvZ28gQ2hlY2sgKEJFRk9SRSBsZXRoYWwgaGF6YXJkIGNoZWNrIHNvIHdlbGwtdGltZWQgcG9nb3MgQUxXQVlTIHdpbiEpIC0tLVxuICAgIGlmIChwLnNsYXNoVGltZXIgPiAwICYmICFwLnNsYXNoRGlkUG9nbykge1xuICAgICAgdGhpcy5jaGVja1BvZ29IaXQoKTtcbiAgICB9XG5cbiAgICAvLyAtLS0gQ2hlY2sgQ3J1c2hlZCBieSBDcnVzaGVyIC0tLVxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNydXNoZXJzKSB7XG4gICAgICBpZiAodGhpcy5yZWN0c092ZXJsYXAocC54ICsgMywgcC55ICsgMywgcC53IC0gNiwgcC5oIC0gNiwgYy54LCBjLnksIGMudywgYy5oKSkge1xuICAgICAgICB0aGlzLmtpbGxQbGF5ZXIoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIC0tLSBDaGVjayBMZXRoYWwgU3Bpa2VzICYgU2F3cyAtLS1cbiAgICBpZiAodGhpcy5jaGVja0hhemFyZHMoKSkge1xuICAgICAgdGhpcy5raWxsUGxheWVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gLS0tIENoZWNrIFBpdCBGYWxsIC0tLVxuICAgIGlmIChwLnkgPiB0aGlzLnN0YWdlLndvcmxkSGVpZ2h0ICsgNTUpIHtcbiAgICAgIHRoaXMua2lsbFBsYXllcigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIC0tLSBDaGVjayBFeGl0IERvb3IgLS0tXG4gICAgaWYgKFxuICAgICAgdGhpcy5yZWN0c092ZXJsYXAocC54LCBwLnksIHAudywgcC5oLCB0aGlzLmV4aXQueCArIDQsIHRoaXMuZXhpdC55ICsgNCwgdGhpcy5leGl0LncgLSA4LCB0aGlzLmV4aXQuaCAtIDQpICYmXG4gICAgICAoIXRoaXMuZXhpdC5kZWYuZmFrZW91dCB8fCB0aGlzLmV4aXQubW92ZVByb2dyZXNzID49IDAuODUpXG4gICAgKSB7XG4gICAgICB0aGlzLnN0YWdlQ2xlYXJlZCA9IHRydWU7XG4gICAgICB0aGlzLmV2ZW50cy5vblN0YWdlQ2xlYXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVNjYXJmKHNhZmVEdCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrUG9nb0hpdCgpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgLy8gR2VuZXJvdXMgY3Jlc2NlbnQgaGl0Ym94IGJlbG93IHBsYXllcidzIGZlZXRcbiAgICBjb25zdCBzbGFzaEJveDogUmVjdCA9IHtcbiAgICAgIHg6IHAueCAtIDE0LFxuICAgICAgeTogcC55ICsgcC5oIC0gNixcbiAgICAgIHc6IHAudyArIDI4LFxuICAgICAgaDogMzQsXG4gICAgfTtcblxuICAgIC8vIDEuIENoZWNrIHBvZ28gYWdhaW5zdCBleHRlbmRlZCBzcGlrZXNcbiAgICBmb3IgKGNvbnN0IHNwIG9mIHRoaXMuc3Bpa2VzKSB7XG4gICAgICBpZiAoc3AuZXh0ZW5kIDwgMC4zNSkgY29udGludWU7XG4gICAgICBjb25zdCByID0gdGhpcy5nZXRTcGlrZVJlY3Qoc3ApO1xuICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKHNsYXNoQm94LngsIHNsYXNoQm94LnksIHNsYXNoQm94LncsIHNsYXNoQm94LmgsIHIueCwgci55LCByLncsIHIuaCkpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyUG9nbyhwLnggKyBwLncgKiAwLjUsIHIueSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBDaGVjayBwb2dvIGFnYWluc3QgbW92aW5nIHNhd2JsYWRlc1xuICAgIGZvciAoY29uc3Qgc2F3IG9mIHRoaXMuc2F3cykge1xuICAgICAgaWYgKHRoaXMuY2lyY2xlUmVjdE92ZXJsYXAoc2F3LngsIHNhdy55LCBzYXcuZGVmLnJhZGl1cyArIDcsIHNsYXNoQm94KSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJQb2dvKHAueCArIHAudyAqIDAuNSwgc2F3LnkgLSBzYXcuZGVmLnJhZGl1cyAqIDAuNik7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJQb2dvKGhpdFg6IG51bWJlciwgaGl0WTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIHAudnkgPSBQSFlTSUNTLlBPR09fVkVMO1xuICAgIHAuc2xhc2hEaWRQb2dvID0gdHJ1ZTtcbiAgICBwLnNsYXNoQ29vbGRvd24gPSAwLjE0O1xuICAgIHAuc3F1YXNoWCA9IDAuNzQ7XG4gICAgcC5zcXVhc2hZID0gMS4zO1xuICAgIHRoaXMuaGl0U3RvcCA9IDAuMDMyO1xuICAgIHRoaXMuc2hha2VUaW1lciA9IDAuMDk7XG4gICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IDQ7XG5cbiAgICB0aGlzLnJpbmdzLnB1c2goe1xuICAgICAgeDogaGl0WCxcbiAgICAgIHk6IGhpdFksXG4gICAgICByYWRpdXM6IDYsXG4gICAgICBtYXhSYWRpdXM6IDM0LFxuICAgICAgY29sb3I6IDB4ZTU5ODE5LFxuICAgICAgbGlmZTogMC4xOCxcbiAgICAgIG1heExpZmU6IDAuMTgsXG4gICAgfSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IC1NYXRoLlBJICogMC4xIC0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAwLjg7XG4gICAgICBjb25zdCBzcGQgPSAxMjAgKyBNYXRoLnJhbmRvbSgpICogMjIwO1xuICAgICAgdGhpcy5zcGFya3MucHVzaCh7XG4gICAgICAgIHg6IGhpdFgsXG4gICAgICAgIHk6IGhpdFksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgc2l6ZTogMyArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICAgIGNvbG9yOiBpICUgMiA9PT0gMCA/IDB4ZTU5ODE5IDogMHhmZmZmZmYsXG4gICAgICAgIGxpZmU6IDAuMjIgKyBNYXRoLnJhbmRvbSgpICogMC4xLFxuICAgICAgICBtYXhMaWZlOiAwLjMyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25Qb2dvKGhpdFgsIGhpdFkpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0hhemFyZHMoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIC8vIEZvcmdpdmluZyBpbm5lciBodXJ0Ym94IHNvIG5lYXItbWlzc2VzIGZlZWwgZmFpclxuICAgIGNvbnN0IGh4ID0gcC54ICsgMztcbiAgICBjb25zdCBoeSA9IHAueSArIDQ7XG4gICAgY29uc3QgaHcgPSBwLncgLSA2O1xuICAgIGNvbnN0IGhoID0gcC5oIC0gNztcblxuICAgIGZvciAoY29uc3Qgc3Agb2YgdGhpcy5zcGlrZXMpIHtcbiAgICAgIGlmIChzcC5leHRlbmQgPCAwLjQ1KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLmdldFNwaWtlUmVjdChzcCk7XG4gICAgICAvLyBUcmltIHNwaWtlIHRpcCBzbGlnaHRseSBmb3IgZmFpciBwcmVjaXNpb24gZmVlbFxuICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKGh4LCBoeSwgaHcsIGhoLCByLnggKyAzLCByLnkgKyA0LCBNYXRoLm1heCg0LCByLncgLSA2KSwgTWF0aC5tYXgoNCwgci5oIC0gNCkpKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3Qgc2F3IG9mIHRoaXMuc2F3cykge1xuICAgICAgaWYgKHRoaXMuY2lyY2xlUmVjdE92ZXJsYXAoc2F3LngsIHNhdy55LCBzYXcuZGVmLnJhZGl1cyAtIDQsIHsgeDogaHgsIHk6IGh5LCB3OiBodywgaDogaGggfSkpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGtpbGxQbGF5ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGlmICghcC5hbGl2ZSkgcmV0dXJuO1xuICAgIHAuYWxpdmUgPSBmYWxzZTtcbiAgICBwLnJlc3Bhd25UaW1lciA9IFBIWVNJQ1MuUkVTUEFXTl9ERUxBWTtcbiAgICB0aGlzLmRlYXRoc0luU3RhZ2UgKz0gMTtcbiAgICB0aGlzLmhpdFN0b3AgPSAwLjA0NTtcbiAgICB0aGlzLnNoYWtlVGltZXIgPSAwLjIyO1xuICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSA5O1xuXG4gICAgY29uc3QgY3ggPSBwLnggKyBwLncgKiAwLjU7XG4gICAgY29uc3QgY3kgPSBwLnkgKyBwLmggKiAwLjU7XG5cbiAgICAvLyBDcmltc29uIGltcGFjdCByaW5nXG4gICAgdGhpcy5yaW5ncy5wdXNoKHtcbiAgICAgIHg6IGN4LFxuICAgICAgeTogY3ksXG4gICAgICByYWRpdXM6IDgsXG4gICAgICBtYXhSYWRpdXM6IDU2LFxuICAgICAgY29sb3I6IDB4ZDkyNjM4LFxuICAgICAgbGlmZTogMC4yOCxcbiAgICAgIG1heExpZmU6IDAuMjgsXG4gICAgfSk7XG5cbiAgICAvLyBTaGF0dGVyIHN0aWNrLWZpZ3VyZSBpbnRvIDIwIGJvdW5jaW5nIGdlb21ldHJpYyBmcmFnbWVudHMhXG4gICAgLy8gMS4gSGVhZCByaW5nIHNoYXJkXG4gICAgdGhpcy5zaGFyZHMucHVzaCh7XG4gICAgICB4OiBjeCxcbiAgICAgIHk6IHAueSArIDYsXG4gICAgICB2eDogcC52eCAqIDAuMzUgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxODAsXG4gICAgICB2eTogLTI0MCAtIE1hdGgucmFuZG9tKCkgKiAxNDAsXG4gICAgICByb3Q6IDAsXG4gICAgICB2cm90OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNCxcbiAgICAgIHNpemU6IDYsXG4gICAgICBraW5kOiAnaGVhZCcsXG4gICAgICBjb2xvcjogMHgxNDE0MTYsXG4gICAgICBsaWZlOiAxLjUsXG4gICAgICBtYXhMaWZlOiAxLjUsXG4gICAgfSk7XG5cbiAgICAvLyAyLiBMaW1iIGxpbmVzICYgZ2VvbWV0cmljIHNoYXJkc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTk7IGkrKykge1xuICAgICAgY29uc3QgYW5nID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3Qgc3BkID0gMTEwICsgTWF0aC5yYW5kb20oKSAqIDI5MDtcbiAgICAgIGNvbnN0IGlzQ3JpbXNvbiA9IGkgJSA0ID09PSAwO1xuICAgICAgdGhpcy5zaGFyZHMucHVzaCh7XG4gICAgICAgIHg6IGN4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTAsXG4gICAgICAgIHk6IGN5ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjAsXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkICsgcC52eCAqIDAuMjUsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmcpICogc3BkIC0gMTQwLFxuICAgICAgICByb3Q6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgdnJvdDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTgsXG4gICAgICAgIHNpemU6IDQgKyBNYXRoLnJhbmRvbSgpICogNixcbiAgICAgICAga2luZDogaSA8IDYgPyAnbGluZScgOiAndHJpJyxcbiAgICAgICAgY29sb3I6IGlzQ3JpbXNvbiA/IDB4ZDkyNjM4IDogMHgxNDE0MTYsXG4gICAgICAgIGxpZmU6IDEuMiArIE1hdGgucmFuZG9tKCkgKiAwLjUsXG4gICAgICAgIG1heExpZmU6IDEuNyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuZXZlbnRzLm9uRGVhdGgoY3gsIGN5KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxhdGZvcm1zKGR0OiBudW1iZXIsIGRlbW9Nb2RlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGNvbnN0IHBjeCA9IHAueCArIHAudyAqIDAuNTtcbiAgICBjb25zdCBwY3kgPSBwLnkgKyBwLmggKiAwLjU7XG5cbiAgICBmb3IgKGNvbnN0IHBsYXQgb2YgdGhpcy5wbGF0Zm9ybXMpIHtcbiAgICAgIGlmIChwbGF0LmRlZi5raW5kID09PSAnY3J1bWJsZScpIHtcbiAgICAgICAgaWYgKHBsYXQuY3J1bWJsZVN0YXRlID09PSAxKSB7XG4gICAgICAgICAgcGxhdC5jcnVtYmxlVGltZXIgLT0gZHQ7XG4gICAgICAgICAgaWYgKHBsYXQuY3J1bWJsZVRpbWVyIDw9IDApIHtcbiAgICAgICAgICAgIHBsYXQuY3J1bWJsZVN0YXRlID0gMjtcbiAgICAgICAgICAgIHBsYXQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICBwbGF0LmZhbGxWeSA9IDgwO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChwbGF0LmNydW1ibGVTdGF0ZSA9PT0gMikge1xuICAgICAgICAgIHBsYXQuZmFsbFZ5ICs9IFBIWVNJQ1MuR1JBVklUWSAqIDAuOSAqIGR0O1xuICAgICAgICAgIHBsYXQueSArPSBwbGF0LmZhbGxWeSAqIGR0O1xuICAgICAgICAgIHBsYXQuYWxwaGEgPSBNYXRoLm1heCgwLCBwbGF0LmFscGhhIC0gZHQgKiAyLjIpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHBsYXQuZGVmLmtpbmQgPT09ICd2YW5pc2hfYmVhdCcpIHtcbiAgICAgICAgY29uc3QgY3ljbGUgPSBwbGF0LmRlZi5jeWNsZVNlYyA/PyAyLjQ7XG4gICAgICAgIGNvbnN0IHBoYXNlID0gKHRoaXMuZWxhcHNlZCArIChwbGF0LmRlZi5waGFzZVNlYyA/PyAwKSkgJSBjeWNsZTtcbiAgICAgICAgY29uc3QgaXNTb2xpZCA9IHBoYXNlIDwgY3ljbGUgKiAwLjU0O1xuICAgICAgICBwbGF0LmFjdGl2ZSA9IGlzU29saWQ7XG4gICAgICAgIHBsYXQuYWxwaGEgPSBpc1NvbGlkID8gMSA6IDAuMTY7XG4gICAgICB9IGVsc2UgaWYgKHBsYXQuZGVmLmtpbmQgPT09ICd2YW5pc2hfYXBwcm9hY2gnICYmICFkZW1vTW9kZSkge1xuICAgICAgICBpZiAoIXBsYXQudmFuaXNoVHJpZ2dlcmVkKSB7XG4gICAgICAgICAgY29uc3QgY3ggPSBwbGF0LnggKyBwbGF0LncgKiAwLjU7XG4gICAgICAgICAgY29uc3QgY3kgPSBwbGF0LnkgKyBwbGF0LmggKiAwLjU7XG4gICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QocGN4IC0gY3gsIHBjeSAtIGN5KTtcbiAgICAgICAgICBpZiAoZGlzdCA8IChwbGF0LmRlZi50cmlnZ2VyRGlzdCA/PyA5NSkpIHtcbiAgICAgICAgICAgIHBsYXQudmFuaXNoVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHBsYXQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLmV2ZW50cy5vblRyYXAoKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25EdXN0KGN4LCBjeSwgOCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHBsYXQuYWxwaGEgPSBNYXRoLm1heCgwLCBwbGF0LmFscGhhIC0gZHQgKiA3KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU3Bpa2VzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnNwaWtlcykge1xuICAgICAgaWYgKCFzcC50cmlnZ2VyZWQgJiYgc3AuZGVmLnBvcHVwICYmIHNwLmRlZi50cmlnZ2VyWm9uZSkge1xuICAgICAgICBjb25zdCB0eiA9IHNwLmRlZi50cmlnZ2VyWm9uZTtcbiAgICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKHAueCwgcC55LCBwLncsIHAuaCwgdHoueCwgdHoueSwgdHoudywgdHouaCkpIHtcbiAgICAgICAgICBzcC50cmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuZXZlbnRzLm9uVHJhcCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoc3AudHJpZ2dlcmVkICYmIHNwLmV4dGVuZCA8IDEpIHtcbiAgICAgICAgc3AuZXh0ZW5kID0gTWF0aC5taW4oMSwgc3AuZXh0ZW5kICsgZHQgKiAxNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTYXdzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHNhdyBvZiB0aGlzLnNhd3MpIHtcbiAgICAgIHNhdy5hbmdsZSArPSBkdCAqIDExO1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3Qoc2F3LmRlZi54MiAtIHNhdy5kZWYueDEsIHNhdy5kZWYueTIgLSBzYXcuZGVmLnkxKTtcbiAgICAgIGlmIChkaXN0ID4gMSkge1xuICAgICAgICBzYXcucHJvZ3Jlc3MgKz0gKHNhdy5kZWYuc3BlZWQgLyBkaXN0KSAqIHNhdy5kaXIgKiBkdDtcbiAgICAgICAgaWYgKHNhdy5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgc2F3LnByb2dyZXNzID0gMTtcbiAgICAgICAgICBzYXcuZGlyID0gLTE7XG4gICAgICAgIH0gZWxzZSBpZiAoc2F3LnByb2dyZXNzIDw9IDApIHtcbiAgICAgICAgICBzYXcucHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgIHNhdy5kaXIgPSAxO1xuICAgICAgICB9XG4gICAgICAgIHNhdy54ID0gc2F3LmRlZi54MSArIChzYXcuZGVmLngyIC0gc2F3LmRlZi54MSkgKiBzYXcucHJvZ3Jlc3M7XG4gICAgICAgIHNhdy55ID0gc2F3LmRlZi55MSArIChzYXcuZGVmLnkyIC0gc2F3LmRlZi55MSkgKiBzYXcucHJvZ3Jlc3M7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDcnVzaGVycyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMucGxheWVyO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNydXNoZXJzKSB7XG4gICAgICBpZiAoIWMudHJpZ2dlcmVkKSB7XG4gICAgICAgIGNvbnN0IHR6ID0gYy5kZWYudHJpZ2dlclpvbmU7XG4gICAgICAgIGlmICh0aGlzLnJlY3RzT3ZlcmxhcChwLngsIHAueSwgcC53LCBwLmgsIHR6LngsIHR6LnksIHR6LncsIHR6LmgpKSB7XG4gICAgICAgICAgYy50cmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuZXZlbnRzLm9uVHJhcCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoYy50cmlnZ2VyZWQgJiYgYy5wcm9ncmVzcyA8IDEpIHtcbiAgICAgICAgaWYgKGMuZGVsYXlUaW1lciA+IDApIHtcbiAgICAgICAgICBjLmRlbGF5VGltZXIgLT0gZHQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgdG90YWxEaXN0ID0gTWF0aC5oeXBvdChjLmRlZi5keCwgYy5kZWYuZHkpO1xuICAgICAgICAgIGlmICh0b3RhbERpc3QgPiAwKSB7XG4gICAgICAgICAgICBjLnByb2dyZXNzID0gTWF0aC5taW4oMSwgYy5wcm9ncmVzcyArIChjLmRlZi5zcGVlZCAvIHRvdGFsRGlzdCkgKiBkdCk7XG4gICAgICAgICAgICBjLnggPSBjLmRlZi54ICsgYy5kZWYuZHggKiBjLnByb2dyZXNzO1xuICAgICAgICAgICAgYy55ID0gYy5kZWYueSArIGMuZGVmLmR5ICogYy5wcm9ncmVzcztcbiAgICAgICAgICAgIGlmIChjLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICAgICAgdGhpcy5zaGFrZVRpbWVyID0gTWF0aC5tYXgodGhpcy5zaGFrZVRpbWVyLCAwLjE0KTtcbiAgICAgICAgICAgICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IE1hdGgubWF4KHRoaXMuc2hha2VJbnRlbnNpdHksIDUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRXhpdChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZXggPSB0aGlzLmV4aXQ7XG4gICAgY29uc3QgZmsgPSBleC5kZWYuZmFrZW91dDtcbiAgICBpZiAoIWZrKSByZXR1cm47XG5cbiAgICBjb25zdCBwID0gdGhpcy5wbGF5ZXI7XG4gICAgaWYgKCFleC5mYWtlVHJpZ2dlcmVkKSB7XG4gICAgICBjb25zdCB0eiA9IGZrLnRyaWdnZXJab25lO1xuICAgICAgaWYgKHRoaXMucmVjdHNPdmVybGFwKHAueCwgcC55LCBwLncsIHAuaCwgdHoueCwgdHoueSwgdHoudywgdHouaCkpIHtcbiAgICAgICAgZXguZmFrZVRyaWdnZXJlZCA9IHRydWU7XG4gICAgICAgIGV4LmdsaXRjaFRpbWVyID0gMC4yNTtcbiAgICAgICAgdGhpcy5ldmVudHMub25UcmFwKCk7XG4gICAgICAgIHRoaXMuc2hha2VUaW1lciA9IE1hdGgubWF4KHRoaXMuc2hha2VUaW1lciwgMC4xNik7XG4gICAgICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCh0aGlzLnNoYWtlSW50ZW5zaXR5LCA1KTtcblxuICAgICAgICBpZiAoZmsuY29sbGFwc2VQbGF0Zm9ybUlkcykge1xuICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgZmsuY29sbGFwc2VQbGF0Zm9ybUlkcykge1xuICAgICAgICAgICAgY29uc3QgcGxhdCA9IHRoaXMucGxhdGZvcm1zLmZpbmQoKHBsKSA9PiBwbC5kZWYuaWQgPT09IGlkKTtcbiAgICAgICAgICAgIGlmIChwbGF0ICYmIHBsYXQuY3J1bWJsZVN0YXRlID09PSAwKSB7XG4gICAgICAgICAgICAgIHBsYXQuY3J1bWJsZVN0YXRlID0gMTtcbiAgICAgICAgICAgICAgcGxhdC5jcnVtYmxlVGltZXIgPSAwLjIyO1xuICAgICAgICAgICAgICB0aGlzLmV2ZW50cy5vbkNydW1ibGUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGZrLnRyaWdnZXJTcGlrZUlkcykge1xuICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgZmsudHJpZ2dlclNwaWtlSWRzKSB7XG4gICAgICAgICAgICBjb25zdCBzcCA9IHRoaXMuc3Bpa2VzLmZpbmQoKHMpID0+IHMuZGVmLmlkID09PSBpZCk7XG4gICAgICAgICAgICBpZiAoc3ApIHNwLnRyaWdnZXJlZCA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChleC5tb3ZlUHJvZ3Jlc3MgPCAxKSB7XG4gICAgICBleC5nbGl0Y2hUaW1lciA9IE1hdGgubWF4KDAsIGV4LmdsaXRjaFRpbWVyIC0gZHQpO1xuICAgICAgZXgubW92ZVByb2dyZXNzID0gTWF0aC5taW4oMSwgZXgubW92ZVByb2dyZXNzICsgZHQgKiAzLjgpO1xuICAgICAgY29uc3QgdCA9IDEgLSBNYXRoLnBvdygxIC0gZXgubW92ZVByb2dyZXNzLCAzKTsgLy8gZWFzZU91dEN1YmljXG4gICAgICBleC54ID0gZXguZGVmLnggKyAoZmsubW92ZVRvWCAtIGV4LmRlZi54KSAqIHQ7XG4gICAgICBleC55ID0gZXguZGVmLnkgKyAoZmsubW92ZVRvWSAtIGV4LmRlZi55KSAqIHQ7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFZmZlY3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzb2xpZHMgPSB0aGlzLmdldEFjdGl2ZVNvbGlkUmVjdHMoKTtcblxuICAgIC8vIEJvdW5jaW5nIGdlb21ldHJpYyBkZWF0aCBzaGFyZHNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zaGFyZHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHNoID0gdGhpcy5zaGFyZHNbaV07XG4gICAgICBzaC5saWZlIC09IGR0O1xuICAgICAgaWYgKHNoLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnNoYXJkcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgc2gudnkgKz0gUEhZU0lDUy5HUkFWSVRZICogMC43MiAqIGR0O1xuICAgICAgY29uc3QgbnggPSBzaC54ICsgc2gudnggKiBkdDtcbiAgICAgIGNvbnN0IG55ID0gc2gueSArIHNoLnZ5ICogZHQ7XG5cbiAgICAgIGxldCBib3VuY2VkID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IHMgb2Ygc29saWRzKSB7XG4gICAgICAgIGlmIChueCA+PSBzLnggJiYgbnggPD0gcy54ICsgcy53ICYmIG55ID49IHMueSAmJiBueSA8PSBzLnkgKyBzLmgpIHtcbiAgICAgICAgICBpZiAoc2gueSA8IHMueSAmJiBzaC52eSA+IDApIHtcbiAgICAgICAgICAgIHNoLnkgPSBzLnkgLSAxO1xuICAgICAgICAgICAgc2gudnkgPSAtc2gudnkgKiAwLjUyO1xuICAgICAgICAgICAgc2gudnggKj0gMC43ODtcbiAgICAgICAgICAgIHNoLnZyb3QgKj0gMC43NTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc2gudnggPSAtc2gudnggKiAwLjU1O1xuICAgICAgICAgIH1cbiAgICAgICAgICBib3VuY2VkID0gdHJ1ZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCFib3VuY2VkKSB7XG4gICAgICAgIHNoLnggPSBueDtcbiAgICAgICAgc2gueSA9IG55O1xuICAgICAgfVxuICAgICAgc2gucm90ICs9IHNoLnZyb3QgKiBkdDtcbiAgICB9XG5cbiAgICAvLyBTcGFya3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zcGFya3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5zcGFya3NbaV07XG4gICAgICBzcC5saWZlIC09IGR0O1xuICAgICAgaWYgKHNwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXJrcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgc3AueCArPSBzcC52eCAqIGR0O1xuICAgICAgc3AueSArPSBzcC52eSAqIGR0O1xuICAgICAgc3AudnkgKz0gNDIwICogZHQ7XG4gICAgfVxuXG4gICAgLy8gU2hvY2sgcmluZ3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5yaW5ncy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgciA9IHRoaXMucmluZ3NbaV07XG4gICAgICByLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAoci5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5yaW5ncy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgcCA9IDEgLSByLmxpZmUgLyByLm1heExpZmU7XG4gICAgICByLnJhZGl1cyA9IHIubWF4UmFkaXVzICogKDEgLSBNYXRoLnBvdygxIC0gcCwgMikpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2NhcmYoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLnBsYXllcjtcbiAgICBjb25zdCBhbmNob3JYID0gcC54ICsgcC53ICogMC41IC0gcC5mYWNpbmcgKiAyO1xuICAgIGNvbnN0IGFuY2hvclkgPSBwLnkgKyAxMztcbiAgICBwLnNjYXJmWzBdLnggPSBhbmNob3JYO1xuICAgIHAuc2NhcmZbMF0ueSA9IGFuY2hvclk7XG5cbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHAuc2NhcmYubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHByZXYgPSBwLnNjYXJmW2kgLSAxXTtcbiAgICAgIGNvbnN0IGN1ciA9IHAuc2NhcmZbaV07XG4gICAgICBjb25zdCB0YXJnZXRYID0gcHJldi54IC0gcC5mYWNpbmcgKiA1LjU7XG4gICAgICBjb25zdCB0YXJnZXRZID0gcHJldi55ICsgMS41ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMTIgKyBpICogMS4xKSAqIDEuMjtcbiAgICAgIGN1ci54ICs9ICh0YXJnZXRYIC0gY3VyLngpICogTWF0aC5taW4oMSwgZHQgKiAyMik7XG4gICAgICBjdXIueSArPSAodGFyZ2V0WSAtIGN1ci55KSAqIE1hdGgubWluKDEsIGR0ICogMjIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25EdXN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICB0aGlzLnNwYXJrcy5wdXNoKHtcbiAgICAgICAgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEwLFxuICAgICAgICB5LFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTEwLFxuICAgICAgICB2eTogLTMwIC0gTWF0aC5yYW5kb20oKSAqIDc1LFxuICAgICAgICBzaXplOiAyLjUgKyBNYXRoLnJhbmRvbSgpICogMixcbiAgICAgICAgY29sb3I6IDB4MzgzODNkLFxuICAgICAgICBsaWZlOiAwLjIgKyBNYXRoLnJhbmRvbSgpICogMC4xMixcbiAgICAgICAgbWF4TGlmZTogMC4zMixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRTcGlrZVJlY3Qoc3A6IFJ1bnRpbWVTcGlrZSk6IFJlY3Qge1xuICAgIGNvbnN0IGQgPSBzcC5kZWY7XG4gICAgaWYgKGQuZGlyID09PSAndXAnKSB7XG4gICAgICBjb25zdCBoID0gZC5oICogc3AuZXh0ZW5kO1xuICAgICAgcmV0dXJuIHsgeDogZC54LCB5OiBkLnkgKyAoZC5oIC0gaCksIHc6IGQudywgaCB9O1xuICAgIH1cbiAgICBpZiAoZC5kaXIgPT09ICdkb3duJykge1xuICAgICAgcmV0dXJuIHsgeDogZC54LCB5OiBkLnksIHc6IGQudywgaDogZC5oICogc3AuZXh0ZW5kIH07XG4gICAgfVxuICAgIGlmIChkLmRpciA9PT0gJ2xlZnQnKSB7XG4gICAgICBjb25zdCB3ID0gZC53ICogc3AuZXh0ZW5kO1xuICAgICAgcmV0dXJuIHsgeDogZC54ICsgKGQudyAtIHcpLCB5OiBkLnksIHcsIGg6IGQuaCB9O1xuICAgIH1cbiAgICByZXR1cm4geyB4OiBkLngsIHk6IGQueSwgdzogZC53ICogc3AuZXh0ZW5kLCBoOiBkLmggfTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0QWN0aXZlU29saWRSZWN0cygpOiBBcnJheTxSZWN0ICYgeyBwbGF0PzogUnVudGltZVBsYXRmb3JtIH0+IHtcbiAgICBjb25zdCByZXM6IEFycmF5PFJlY3QgJiB7IHBsYXQ/OiBSdW50aW1lUGxhdGZvcm0gfT4gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHBsIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocGwuYWN0aXZlKSB7XG4gICAgICAgIHJlcy5wdXNoKHsgeDogcGwueCwgeTogcGwueSwgdzogcGwudywgaDogcGwuaCwgcGxhdDogcGwgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNydXNoZXJzKSB7XG4gICAgICByZXMucHVzaCh7IHg6IGMueCwgeTogYy55LCB3OiBjLncsIGg6IGMuaCB9KTtcbiAgICB9XG4gICAgcmV0dXJuIHJlcztcbiAgfVxuXG4gIHByaXZhdGUgcmVjdHNPdmVybGFwKFxuICAgIGF4OiBudW1iZXIsXG4gICAgYXk6IG51bWJlcixcbiAgICBhdzogbnVtYmVyLFxuICAgIGFoOiBudW1iZXIsXG4gICAgYng6IG51bWJlcixcbiAgICBieTogbnVtYmVyLFxuICAgIGJ3OiBudW1iZXIsXG4gICAgYmg6IG51bWJlclxuICApOiBib29sZWFuIHtcbiAgICByZXR1cm4gYXggPCBieCArIGJ3ICYmIGF4ICsgYXcgPiBieCAmJiBheSA8IGJ5ICsgYmggJiYgYXkgKyBhaCA+IGJ5O1xuICB9XG5cbiAgcHJpdmF0ZSBjaXJjbGVSZWN0T3ZlcmxhcChjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIsIHJlY3Q6IFJlY3QpOiBib29sZWFuIHtcbiAgICBjb25zdCBjbG9zZXN0WCA9IE1hdGgubWF4KHJlY3QueCwgTWF0aC5taW4oY3gsIHJlY3QueCArIHJlY3QudykpO1xuICAgIGNvbnN0IGNsb3Nlc3RZID0gTWF0aC5tYXgocmVjdC55LCBNYXRoLm1pbihjeSwgcmVjdC55ICsgcmVjdC5oKSk7XG4gICAgY29uc3QgZHggPSBjeCAtIGNsb3Nlc3RYO1xuICAgIGNvbnN0IGR5ID0gY3kgLSBjbG9zZXN0WTtcbiAgICByZXR1cm4gZHggKiBkeCArIGR5ICogZHkgPD0gciAqIHI7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQSFlTSUNTLCB0eXBlIFN0YWdlU2ltdWxhdGlvbiB9IGZyb20gJy4vcGh5c2ljcyc7XG5cbi8vIFN0YXJrIE1vbm9jaHJvbWF0aWMgUGFsZXR0ZSArIFNoYXJwIENyaW1zb24vQW1iZXIgQWNjZW50c1xuZXhwb3J0IGNvbnN0IFBBTEVUVEUgPSB7XG4gIEJHOiAweGVmZWNlNixcbiAgR1JJRDogMHhkZmRiZDIsXG4gIEdSSURfQk9MRDogMHhkMmNkYzIsXG4gIElOSzogMHgxNDE0MTYsXG4gIElOS19JTk5FUjogMHgyNjI2MmIsXG4gIENSSU1TT046IDB4ZDkyNjM4LFxuICBDUklNU09OX0RBUks6IDB4OTkxNjI0LFxuICBBTUJFUjogMHhlNTk4MTksXG4gIEFNQkVSX0dMT1c6IDB4ZjdjNTUyLFxuICBXSElURTogMHhmZmZmZmYsXG59O1xuXG5leHBvcnQgY2xhc3MgR2F1bnRsZXRSZW5kZXJlciB7XG4gIHByaXZhdGUgYmdHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3b3JsZEdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaGludFRleHRzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG4gIHByaXZhdGUgc2NlbmU6IFBoYXNlci5TY2VuZTtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogUGhhc2VyLlNjZW5lKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMuYmdHZnggPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLndvcmxkR2Z4ID0gc2NlbmUuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMuZnhHZnggPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMCk7XG4gIH1cblxuICBwdWJsaWMgcmVidWlsZFN0YXRpY0hpbnRzKHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMuaGludFRleHRzKSB0LmRlc3Ryb3koKTtcbiAgICB0aGlzLmhpbnRUZXh0cyA9IFtdO1xuXG4gICAgaWYgKHNpbS5zdGFnZS5oaW50cykge1xuICAgICAgZm9yIChjb25zdCBoIG9mIHNpbS5zdGFnZS5oaW50cykge1xuICAgICAgICBjb25zdCB0eHQgPSB0aGlzLnNjZW5lLmFkZFxuICAgICAgICAgIC50ZXh0KGgueCwgaC55LCBoLnRleHQsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgICAgY29sb3I6ICcjNUI1ODUwJyxcbiAgICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAgIC5zZXREZXB0aCgyKTtcbiAgICAgICAgdGhpcy5oaW50VGV4dHMucHVzaCh0eHQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERyYXcgY2xlYW4gbWluaW1hbGlzdCBhcmNoaXRlY3R1cmFsIGdyaWQgb25jZSBwZXIgc3RhZ2VcbiAgICB0aGlzLmJnR2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgVyA9IHNpbS5zdGFnZS53b3JsZFdpZHRoO1xuICAgIGNvbnN0IEggPSBzaW0uc3RhZ2Uud29ybGRIZWlnaHQ7XG4gICAgdGhpcy5iZ0dmeC5maWxsU3R5bGUoUEFMRVRURS5CRywgMSk7XG4gICAgdGhpcy5iZ0dmeC5maWxsUmVjdCgtMzAwLCAtMzAwLCBXICsgNjAwLCBIICsgNjAwKTtcblxuICAgIC8vIFN1YnRsZSBnZW9tZXRyaWMgZHJhZnRpbmcgZ3JpZFxuICAgIHRoaXMuYmdHZngubGluZVN0eWxlKDEsIFBBTEVUVEUuR1JJRCwgMC43NSk7XG4gICAgY29uc3Qgc3RlcCA9IDQwO1xuICAgIGZvciAobGV0IHggPSAwOyB4IDw9IFc7IHggKz0gc3RlcCkge1xuICAgICAgdGhpcy5iZ0dmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuYmdHZngubW92ZVRvKHgsIDApO1xuICAgICAgdGhpcy5iZ0dmeC5saW5lVG8oeCwgSCk7XG4gICAgICB0aGlzLmJnR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gICAgZm9yIChsZXQgeSA9IDA7IHkgPD0gSDsgeSArPSBzdGVwKSB7XG4gICAgICB0aGlzLmJnR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5iZ0dmeC5tb3ZlVG8oMCwgeSk7XG4gICAgICB0aGlzLmJnR2Z4LmxpbmVUbyhXLCB5KTtcbiAgICAgIHRoaXMuYmdHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIEJvbGQgYXJjaGl0ZWN0dXJhbCBmcmFtaW5nIHBpbGxhcnMgZXZlcnkgMzIwcHhcbiAgICB0aGlzLmJnR2Z4LmxpbmVTdHlsZSgxLjUsIFBBTEVUVEUuR1JJRF9CT0xELCAwLjkpO1xuICAgIGZvciAobGV0IHggPSAwOyB4IDw9IFc7IHggKz0gMzIwKSB7XG4gICAgICB0aGlzLmJnR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5iZ0dmeC5tb3ZlVG8oeCwgMCk7XG4gICAgICB0aGlzLmJnR2Z4LmxpbmVUbyh4LCBIKTtcbiAgICAgIHRoaXMuYmdHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc2ltOiBTdGFnZVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy53b3JsZEdmeDtcbiAgICBjb25zdCBmeCA9IHRoaXMuZnhHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGZ4LmNsZWFyKCk7XG5cbiAgICB0aGlzLmRyYXdTYXdUcmFja3MoZywgc2ltKTtcbiAgICB0aGlzLmRyYXdFeGl0KGcsIHNpbSk7XG4gICAgdGhpcy5kcmF3UGxhdGZvcm1zKGcsIHNpbSk7XG4gICAgdGhpcy5kcmF3Q3J1c2hlcnMoZywgc2ltKTtcbiAgICB0aGlzLmRyYXdTcGlrZXMoZywgc2ltKTtcbiAgICB0aGlzLmRyYXdTYXdzKGcsIHNpbSk7XG5cbiAgICBpZiAoc2ltLnBsYXllci5hbGl2ZSkge1xuICAgICAgdGhpcy5kcmF3U3RpY2tGaWd1cmUoZywgZngsIHNpbSk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3RWZmZWN0cyhmeCwgc2ltKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Nhd1RyYWNrcyhnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzYXcgb2Ygc2ltLnNhd3MpIHtcbiAgICAgIGNvbnN0IHsgeDEsIHkxLCB4MiwgeTIgfSA9IHNhdy5kZWY7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdCh4MiAtIHgxLCB5MiAtIHkxKTtcbiAgICAgIGlmIChkaXN0IDwgMikgY29udGludWU7XG5cbiAgICAgIGcubGluZVN0eWxlKDIsIFBBTEVUVEUuSU5LLCAwLjI4KTtcbiAgICAgIGNvbnN0IGRhc2ggPSA4O1xuICAgICAgY29uc3QgY291bnQgPSBNYXRoLmZsb29yKGRpc3QgLyAoZGFzaCAqIDIpKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IGNvdW50OyBpKyspIHtcbiAgICAgICAgY29uc3QgdDAgPSAoaSAqIGRhc2ggKiAyKSAvIGRpc3Q7XG4gICAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGkgKiBkYXNoICogMiArIGRhc2gpIC8gZGlzdCk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHgxICsgKHgyIC0geDEpICogdDAsIHkxICsgKHkyIC0geTEpICogdDApO1xuICAgICAgICBnLmxpbmVUbyh4MSArICh4MiAtIHgxKSAqIHQxLCB5MSArICh5MiAtIHkxKSAqIHQxKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgICAvLyBUcmFjayBlbmQtY2Fwc1xuICAgICAgZy5maWxsU3R5bGUoUEFMRVRURS5JTkssIDAuNDUpO1xuICAgICAgZy5maWxsQ2lyY2xlKHgxLCB5MSwgNCk7XG4gICAgICBnLmZpbGxDaXJjbGUoeDIsIHkyLCA0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQbGF0Zm9ybXMoZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCBzaW06IFN0YWdlU2ltdWxhdGlvbik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcGwgb2Ygc2ltLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHBsLmFscGhhIDw9IDAuMDIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBzaGFrZVggPSBwbC5jcnVtYmxlU3RhdGUgPT09IDEgPyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0IDogMDtcbiAgICAgIGNvbnN0IHNoYWtlWSA9IHBsLmNydW1ibGVTdGF0ZSA9PT0gMSA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDIgOiAwO1xuICAgICAgY29uc3QgeCA9IHBsLnggKyBzaGFrZVg7XG4gICAgICBjb25zdCB5ID0gcGwueSArIHNoYWtlWTtcblxuICAgICAgaWYgKHBsLmRlZi5raW5kID09PSAndmFuaXNoX2JlYXQnICYmICFwbC5hY3RpdmUpIHtcbiAgICAgICAgLy8gUGhhc2VkLW91dCBnaG9zdCBvdXRsaW5lXG4gICAgICAgIGcubGluZVN0eWxlKDIsIFBBTEVUVEUuSU5LLCAwLjM1KTtcbiAgICAgICAgZy5zdHJva2VSZWN0KHggKyAxLCB5ICsgMSwgcGwudyAtIDIsIHBsLmggLSAyKTtcbiAgICAgICAgLy8gSW5uZXIgZGlhZ29uYWwgY3Jvc3NcbiAgICAgICAgZy5saW5lU3R5bGUoMSwgUEFMRVRURS5JTkssIDAuMTgpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyh4ICsgNCwgeSArIDQpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgcGwudyAtIDQsIHkgKyBwbC5oIC0gNCk7XG4gICAgICAgIGcubW92ZVRvKHggKyBwbC53IC0gNCwgeSArIDQpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgNCwgeSArIHBsLmggLSA0KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBTb2xpZCBpbmstYmxhY2sgYmxvY2tcbiAgICAgIGcuZmlsbFN0eWxlKFBBTEVUVEUuSU5LLCBwbC5hbHBoYSk7XG4gICAgICBnLmZpbGxSZWN0KHgsIHksIHBsLncsIHBsLmgpO1xuXG4gICAgICAvLyBTdWJ0bGUgYXJjaGl0ZWN0dXJhbCBpbm5lciBoaWdobGlnaHQgbGluZVxuICAgICAgaWYgKHBsLncgPiAxNiAmJiBwbC5oID4gMTYpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoMS41LCBQQUxFVFRFLklOS19JTk5FUiwgcGwuYWxwaGEpO1xuICAgICAgICBnLnN0cm9rZVJlY3QoeCArIDMsIHkgKyAzLCBwbC53IC0gNiwgcGwuaCAtIDYpO1xuICAgICAgfVxuXG4gICAgICAvLyBCZWF0IHBsYXRmb3JtIHRlbGVncmFwaCBwdWxzZSB3aGVuIGFib3V0IHRvIHZhbmlzaFxuICAgICAgaWYgKHBsLmRlZi5raW5kID09PSAndmFuaXNoX2JlYXQnICYmIHBsLmFjdGl2ZSkge1xuICAgICAgICBjb25zdCBjeWNsZSA9IHBsLmRlZi5jeWNsZVNlYyA/PyAyLjQ7XG4gICAgICAgIGNvbnN0IHBoYXNlID0gKHNpbS5lbGFwc2VkICsgKHBsLmRlZi5waGFzZVNlYyA/PyAwKSkgJSBjeWNsZTtcbiAgICAgICAgY29uc3QgcmVtYWluaW5nID0gY3ljbGUgKiAwLjU0IC0gcGhhc2U7XG4gICAgICAgIGlmIChyZW1haW5pbmcgPCAwLjM1KSB7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMiwgUEFMRVRURS5BTUJFUiwgMC44NSk7XG4gICAgICAgICAgZy5zdHJva2VSZWN0KHggKyAxLCB5ICsgMSwgcGwudyAtIDIsIHBsLmggLSAyKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDcmFjayBsaW5lcyBvbiB0cmlnZ2VyZWQgY3J1bWJsZSBmbG9vclxuICAgICAgaWYgKHBsLmNydW1ibGVTdGF0ZSA+PSAxKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDIsIFBBTEVUVEUuQkcsIHBsLmFscGhhKTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oeCArIHBsLncgKiAwLjMsIHkpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgcGwudyAqIDAuNDIsIHkgKyBNYXRoLm1pbihwbC5oLCAyNCkpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgcGwudyAqIDAuMjgsIHkgKyBNYXRoLm1pbihwbC5oLCA0NikpO1xuICAgICAgICBnLm1vdmVUbyh4ICsgcGwudyAqIDAuNzIsIHkpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgcGwudyAqIDAuNjIsIHkgKyBNYXRoLm1pbihwbC5oLCAyOCkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDcnVzaGVycyhnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjIG9mIHNpbS5jcnVzaGVycykge1xuICAgICAgZy5maWxsU3R5bGUoUEFMRVRURS5JTkssIDEpO1xuICAgICAgZy5maWxsUmVjdChjLngsIGMueSwgYy53LCBjLmgpO1xuXG4gICAgICAvLyBDcmltc29uIGhhemFyZCBib3JkZXIgKyB0ZWV0aCBvbiB0aGUgY3J1c2hpbmcgZmFjZVxuICAgICAgZy5saW5lU3R5bGUoMi41LCBQQUxFVFRFLkNSSU1TT04sIDEpO1xuICAgICAgZy5zdHJva2VSZWN0KGMueCArIDEsIGMueSArIDEsIGMudyAtIDIsIGMuaCAtIDIpO1xuXG4gICAgICBnLmZpbGxTdHlsZShQQUxFVFRFLkNSSU1TT04sIDEpO1xuICAgICAgaWYgKGMuZGVmLmR5ID4gMCkge1xuICAgICAgICAvLyBCb3R0b20gY3J1c2hpbmcgdGVldGhcbiAgICAgICAgY29uc3QgdG9vdGhXID0gMTY7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5mbG9vcihjLncgLyB0b290aFcpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCB0eCA9IGMueCArIGkgKiB0b290aFc7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUodHgsIGMueSArIGMuaCwgdHggKyB0b290aFcsIGMueSArIGMuaCwgdHggKyB0b290aFcgKiAwLjUsIGMueSArIGMuaCArIDcpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuZGVmLmR4IDwgMCkge1xuICAgICAgICAvLyBMZWZ0IGNydXNoaW5nIGZhY2UgdGVldGhcbiAgICAgICAgY29uc3QgdG9vdGhIID0gMTY7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5mbG9vcihjLmggLyB0b290aEgpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCB0eSA9IGMueSArIGkgKiB0b290aEg7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUoYy54LCB0eSwgYy54LCB0eSArIHRvb3RoSCwgYy54IC0gNywgdHkgKyB0b290aEggKiAwLjUpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuZGVmLmR4ID4gMCkge1xuICAgICAgICAvLyBSaWdodCBjcnVzaGluZyBmYWNlIHRlZXRoXG4gICAgICAgIGNvbnN0IHRvb3RoSCA9IDE2O1xuICAgICAgICBjb25zdCBjb3VudCA9IE1hdGguZmxvb3IoYy5oIC8gdG9vdGhIKTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgdHkgPSBjLnkgKyBpICogdG9vdGhIO1xuICAgICAgICAgIGcuZmlsbFRyaWFuZ2xlKGMueCArIGMudywgdHksIGMueCArIGMudywgdHkgKyB0b290aEgsIGMueCArIGMudyArIDcsIHR5ICsgdG9vdGhIICogMC41KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NwaWtlcyhnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzcCBvZiBzaW0uc3Bpa2VzKSB7XG4gICAgICBjb25zdCBkID0gc3AuZGVmO1xuICAgICAgaWYgKHNwLmV4dGVuZCA8PSAwLjAyKSB7XG4gICAgICAgIC8vIEhhaXJsaW5lIGRlY2VwdGl2ZSBzZWFtIGZvciBoaWRkZW4gcG9wLXVwIHNwaWtlc1xuICAgICAgICBnLmZpbGxTdHlsZShQQUxFVFRFLkNSSU1TT04sIDAuMzIpO1xuICAgICAgICBpZiAoZC5kaXIgPT09ICd1cCcpIGcuZmlsbFJlY3QoZC54ICsgMiwgZC55ICsgZC5oIC0gMiwgZC53IC0gNCwgMik7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCByID0gc2ltLmdldFNwaWtlUmVjdChzcCk7XG4gICAgICBnLmZpbGxTdHlsZShQQUxFVFRFLkNSSU1TT04sIDEpO1xuICAgICAgZy5saW5lU3R5bGUoMS41LCBQQUxFVFRFLklOSywgMSk7XG5cbiAgICAgIGlmIChkLmRpciA9PT0gJ3VwJykge1xuICAgICAgICBjb25zdCB0b290aFcgPSAxNjtcbiAgICAgICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHIudyAvIHRvb3RoVykpO1xuICAgICAgICBjb25zdCBhY3R1YWxXID0gci53IC8gY291bnQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHR4ID0gci54ICsgaSAqIGFjdHVhbFc7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUodHgsIHIueSArIHIuaCwgdHggKyBhY3R1YWxXLCByLnkgKyByLmgsIHR4ICsgYWN0dWFsVyAqIDAuNSwgci55KTtcbiAgICAgICAgICBnLnN0cm9rZVRyaWFuZ2xlKHR4LCByLnkgKyByLmgsIHR4ICsgYWN0dWFsVywgci55ICsgci5oLCB0eCArIGFjdHVhbFcgKiAwLjUsIHIueSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZC5kaXIgPT09ICdsZWZ0Jykge1xuICAgICAgICBjb25zdCB0b290aEggPSAxNjtcbiAgICAgICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHIuaCAvIHRvb3RoSCkpO1xuICAgICAgICBjb25zdCBhY3R1YWxIID0gci5oIC8gY291bnQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHR5ID0gci55ICsgaSAqIGFjdHVhbEg7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUoci54ICsgci53LCB0eSwgci54ICsgci53LCB0eSArIGFjdHVhbEgsIHIueCwgdHkgKyBhY3R1YWxIICogMC41KTtcbiAgICAgICAgICBnLnN0cm9rZVRyaWFuZ2xlKHIueCArIHIudywgdHksIHIueCArIHIudywgdHkgKyBhY3R1YWxILCByLngsIHR5ICsgYWN0dWFsSCAqIDAuNSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZC5kaXIgPT09ICdyaWdodCcpIHtcbiAgICAgICAgY29uc3QgdG9vdGhIID0gMTY7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChyLmggLyB0b290aEgpKTtcbiAgICAgICAgY29uc3QgYWN0dWFsSCA9IHIuaCAvIGNvdW50O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCB0eSA9IHIueSArIGkgKiBhY3R1YWxIO1xuICAgICAgICAgIGcuZmlsbFRyaWFuZ2xlKHIueCwgdHksIHIueCwgdHkgKyBhY3R1YWxILCByLnggKyByLncsIHR5ICsgYWN0dWFsSCAqIDAuNSk7XG4gICAgICAgICAgZy5zdHJva2VUcmlhbmdsZShyLngsIHR5LCByLngsIHR5ICsgYWN0dWFsSCwgci54ICsgci53LCB0eSArIGFjdHVhbEggKiAwLjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2F3cyhnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzYXcgb2Ygc2ltLnNhd3MpIHtcbiAgICAgIGNvbnN0IHIgPSBzYXcuZGVmLnJhZGl1cztcbiAgICAgIGNvbnN0IHRlZXRoID0gMTA7XG5cbiAgICAgIC8vIFNhdyB0ZWV0aCBwb2x5Z29uXG4gICAgICBnLmZpbGxTdHlsZShQQUxFVFRFLkNSSU1TT04sIDEpO1xuICAgICAgZy5saW5lU3R5bGUoMiwgUEFMRVRURS5JTkssIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGVldGggKiAyOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IHNhdy5hbmdsZSArIChpICogTWF0aC5QSSkgLyB0ZWV0aDtcbiAgICAgICAgY29uc3QgcmFkID0gaSAlIDIgPT09IDAgPyByIDogciAqIDAuNjg7XG4gICAgICAgIGNvbnN0IHB4ID0gc2F3LnggKyBNYXRoLmNvcyhhKSAqIHJhZDtcbiAgICAgICAgY29uc3QgcHkgPSBzYXcueSArIE1hdGguc2luKGEpICogcmFkO1xuICAgICAgICBpZiAoaSA9PT0gMCkgZy5tb3ZlVG8ocHgsIHB5KTtcbiAgICAgICAgZWxzZSBnLmxpbmVUbyhweCwgcHkpO1xuICAgICAgfVxuICAgICAgZy5jbG9zZVBhdGgoKTtcbiAgICAgIGcuZmlsbFBhdGgoKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBJbm5lciBkYXJrIGh1YlxuICAgICAgZy5maWxsU3R5bGUoUEFMRVRURS5JTkssIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHNhdy54LCBzYXcueSwgciAqIDAuMzQpO1xuICAgICAgZy5maWxsU3R5bGUoUEFMRVRURS5CRywgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoc2F3LngsIHNhdy55LCByICogMC4xNCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RXhpdChnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHNpbTogU3RhZ2VTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgY29uc3QgZXggPSBzaW0uZXhpdDtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHNpbS5lbGFwc2VkICogNS4yKTtcbiAgICBjb25zdCBhY2NlbnQgPSBleC5nbGl0Y2hUaW1lciA+IDAgPyBQQUxFVFRFLkNSSU1TT04gOiBQQUxFVFRFLkFNQkVSO1xuXG4gICAgLy8gT3V0ZXIgYXJjaGl0ZWN0dXJhbCBkb29yIGZyYW1lXG4gICAgZy5maWxsU3R5bGUoUEFMRVRURS5JTkssIDEpO1xuICAgIGcuZmlsbFJlY3QoZXgueCAtIDQsIGV4LnkgLSA0LCBleC53ICsgOCwgZXguaCArIDQpO1xuXG4gICAgLy8gR2xvd2luZyBhbWJlciBwb3J0YWwgaW50ZXJpb3JcbiAgICBnLmZpbGxTdHlsZShhY2NlbnQsIDAuMjUgKyBwdWxzZSAqIDAuMik7XG4gICAgZy5maWxsUmVjdChleC54LCBleC55LCBleC53LCBleC5oKTtcblxuICAgIC8vIENvbmNlbnRyaWMgZ2VvbWV0cmljIHBvcnRhbCBmcmFtZXNcbiAgICBnLmxpbmVTdHlsZSgyLjUsIGFjY2VudCwgMSk7XG4gICAgZy5zdHJva2VSZWN0KGV4LnggKyAyLCBleC55ICsgMiwgZXgudyAtIDQsIGV4LmggLSA0KTtcbiAgICBnLmxpbmVTdHlsZSgxLjUsIFBBTEVUVEUuQU1CRVJfR0xPVywgMC44NSk7XG4gICAgZy5zdHJva2VSZWN0KGV4LnggKyA4LCBleC55ICsgOCwgZXgudyAtIDE2LCBleC5oIC0gMTQpO1xuXG4gICAgLy8gRGlhbW9uZCBiZWFjb24gYWJvdmUgZXhpdFxuICAgIGNvbnN0IGJ4ID0gZXgueCArIGV4LncgKiAwLjU7XG4gICAgY29uc3QgYnkgPSBleC55IC0gMTYgLSBwdWxzZSAqIDQ7XG4gICAgZy5maWxsU3R5bGUoYWNjZW50LCAxKTtcbiAgICBnLmZpbGxUcmlhbmdsZShieCwgYnkgLSA2LCBieCArIDYsIGJ5LCBieCwgYnkgKyA2KTtcbiAgICBnLmZpbGxUcmlhbmdsZShieCwgYnkgLSA2LCBieCAtIDYsIGJ5LCBieCwgYnkgKyA2KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N0aWNrRmlndXJlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHNpbTogU3RhZ2VTaW11bGF0aW9uXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHAgPSBzaW0ucGxheWVyO1xuICAgIGNvbnN0IGN4ID0gcC54ICsgcC53ICogMC41O1xuICAgIGNvbnN0IGZvb3RZID0gcC55ICsgcC5oO1xuXG4gICAgLy8gRmxvd2luZyBjcmltc29uIG1pbmltYWxpc3Qgc2NhcmYgdHJhaWxcbiAgICBpZiAocC5zY2FyZi5sZW5ndGggPiAxKSB7XG4gICAgICBnLmxpbmVTdHlsZSgzLjIsIFBBTEVUVEUuQ1JJTVNPTiwgMC45Mik7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocC5zY2FyZlswXS54LCBwLnNjYXJmWzBdLnkpO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBwLnNjYXJmLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGcubGluZVRvKHAuc2NhcmZbaV0ueCwgcC5zY2FyZltpXS55KTtcbiAgICAgIH1cbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIGNvbnN0IHN4ID0gcC5zcXVhc2hYO1xuICAgIGNvbnN0IHN5ID0gcC5zcXVhc2hZO1xuICAgIGNvbnN0IGxlYW4gPSBwLm9uR3JvdW5kID8gKHAudnggLyBQSFlTSUNTLk1PVkVfU1BFRUQpICogNC41IDogcC5mYWNpbmcgKiAyLjU7XG5cbiAgICBjb25zdCBoaXBYID0gY3g7XG4gICAgY29uc3QgaGlwWSA9IGZvb3RZIC0gMTQgKiBzeTtcbiAgICBjb25zdCBzaG91bGRlclggPSBjeCArIGxlYW47XG4gICAgY29uc3Qgc2hvdWxkZXJZID0gZm9vdFkgLSAyNiAqIHN5O1xuICAgIGNvbnN0IGhlYWRYID0gc2hvdWxkZXJYICsgbGVhbiAqIDAuMzU7XG4gICAgY29uc3QgaGVhZFkgPSBzaG91bGRlclkgLSA3LjUgKiBzeTtcblxuICAgIGcubGluZVN0eWxlKDMuMiwgUEFMRVRURS5JTkssIDEpO1xuXG4gICAgLy8gVG9yc29cbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKGhpcFgsIGhpcFkpO1xuICAgIGcubGluZVRvKHNob3VsZGVyWCwgc2hvdWxkZXJZKTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIEhlYWQgKGNyaXNwIHNvbGlkIGluayBjaXJjbGUpXG4gICAgZy5maWxsU3R5bGUoUEFMRVRURS5JTkssIDEpO1xuICAgIGcuZmlsbENpcmNsZShoZWFkWCwgaGVhZFksIDUuNiAqICgoc3ggKyBzeSkgKiAwLjUpKTtcblxuICAgIC8vIExlZ3NcbiAgICBpZiAoIXAub25Hcm91bmQgJiYgcC5vbldhbGwgIT09IDApIHtcbiAgICAgIC8vIFdhbGwtc2xpZGUgYnJhY2VkIHBvc2VcbiAgICAgIGNvbnN0IHdhbGxEaXIgPSBwLm9uV2FsbDtcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgaGlwWCwgaGlwWSwgaGlwWCArIHdhbGxEaXIgKiA2LCBoaXBZICsgNiwgaGlwWCArIHdhbGxEaXIgKiA5LCBmb290WSAtIDIpO1xuICAgICAgdGhpcy5kcmF3TGltYihnLCBoaXBYLCBoaXBZLCBoaXBYIC0gd2FsbERpciAqIDQsIGhpcFkgKyA3LCBoaXBYIC0gd2FsbERpciAqIDIsIGZvb3RZKTtcbiAgICAgIC8vIEFybXM6IG9uZSBicmFjZWQgb24gd2FsbCwgb25lIG91dCBmb3IgYmFsYW5jZVxuICAgICAgdGhpcy5kcmF3TGltYihnLCBzaG91bGRlclgsIHNob3VsZGVyWSwgc2hvdWxkZXJYICsgd2FsbERpciAqIDgsIHNob3VsZGVyWSAtIDMsIHNob3VsZGVyWCArIHdhbGxEaXIgKiA5LCBzaG91bGRlclkgLSA3KTtcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgc2hvdWxkZXJYLCBzaG91bGRlclksIHNob3VsZGVyWCAtIHdhbGxEaXIgKiA3LCBzaG91bGRlclkgKyA0LCBzaG91bGRlclggLSB3YWxsRGlyICogMTAsIHNob3VsZGVyWSArIDkpO1xuICAgIH0gZWxzZSBpZiAoIXAub25Hcm91bmQpIHtcbiAgICAgIC8vIEFpcmJvcm5lIGp1bXAgLyBmYWxsIHR1Y2tcbiAgICAgIGNvbnN0IHR1Y2sgPSBwLnZ5IDwgMCA/IC00IDogMztcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgaGlwWCwgaGlwWSwgaGlwWCArIHAuZmFjaW5nICogNSwgaGlwWSArIDYgKyB0dWNrICogMC40LCBoaXBYICsgcC5mYWNpbmcgKiAyLCBmb290WSAtIDIgKyB0dWNrICogMC41KTtcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgaGlwWCwgaGlwWSwgaGlwWCAtIHAuZmFjaW5nICogNSwgaGlwWSArIDcsIGhpcFggLSBwLmZhY2luZyAqIDcsIGZvb3RZIC0gMSk7XG4gICAgICAvLyBBcm1zIHJhaXNlZCBzbGlnaHRseSBvciBzbGFzaGluZyBkb3duXG4gICAgICBpZiAocC5zbGFzaFRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLmRyYXdMaW1iKGcsIHNob3VsZGVyWCwgc2hvdWxkZXJZLCBzaG91bGRlclggKyBwLmZhY2luZyAqIDUsIHNob3VsZGVyWSArIDEwLCBzaG91bGRlclgsIHNob3VsZGVyWSArIDE4KTtcbiAgICAgICAgdGhpcy5kcmF3TGltYihnLCBzaG91bGRlclgsIHNob3VsZGVyWSwgc2hvdWxkZXJYIC0gcC5mYWNpbmcgKiA3LCBzaG91bGRlclkgLSAzLCBzaG91bGRlclggLSBwLmZhY2luZyAqIDEwLCBzaG91bGRlclkgKyAyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZHJhd0xpbWIoZywgc2hvdWxkZXJYLCBzaG91bGRlclksIHNob3VsZGVyWCArIHAuZmFjaW5nICogNywgc2hvdWxkZXJZIC0gNCwgc2hvdWxkZXJYICsgcC5mYWNpbmcgKiAxMCwgc2hvdWxkZXJZIC0gOCk7XG4gICAgICAgIHRoaXMuZHJhd0xpbWIoZywgc2hvdWxkZXJYLCBzaG91bGRlclksIHNob3VsZGVyWCAtIHAuZmFjaW5nICogNywgc2hvdWxkZXJZIC0gMiwgc2hvdWxkZXJYIC0gcC5mYWNpbmcgKiA5LCBzaG91bGRlclkgKyA0KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKE1hdGguYWJzKHAudngpID4gMjUpIHtcbiAgICAgIC8vIER5bmFtaWMgcnVubmluZyBzdHJpZGVcbiAgICAgIGNvbnN0IHBoYXNlID0gcC5ydW5DeWNsZTtcbiAgICAgIGNvbnN0IHMxID0gTWF0aC5zaW4ocGhhc2UpO1xuICAgICAgY29uc3QgczIgPSBNYXRoLnNpbihwaGFzZSArIE1hdGguUEkpO1xuICAgICAgdGhpcy5kcmF3TGltYihnLCBoaXBYLCBoaXBZLCBoaXBYICsgczEgKiA3LCBoaXBZICsgNywgaGlwWCArIHMxICogMTAsIGZvb3RZKTtcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgaGlwWCwgaGlwWSwgaGlwWCArIHMyICogNywgaGlwWSArIDcsIGhpcFggKyBzMiAqIDEwLCBmb290WSk7XG4gICAgICAvLyBPcHBvc2l0ZSBhcm0gc3dpbmdcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgc2hvdWxkZXJYLCBzaG91bGRlclksIHNob3VsZGVyWCArIHMyICogNywgc2hvdWxkZXJZICsgNSwgc2hvdWxkZXJYICsgczIgKiAxMCwgc2hvdWxkZXJZICsgMTApO1xuICAgICAgdGhpcy5kcmF3TGltYihnLCBzaG91bGRlclgsIHNob3VsZGVyWSwgc2hvdWxkZXJYICsgczEgKiA3LCBzaG91bGRlclkgKyA1LCBzaG91bGRlclggKyBzMSAqIDEwLCBzaG91bGRlclkgKyAxMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENyaXNwIGlkbGUgc3RhbmNlIHdpdGggc3VidGxlIGJyZWF0aFxuICAgICAgY29uc3QgYnJlYXRoID0gTWF0aC5zaW4ocC5ydW5DeWNsZSkgKiAxLjE7XG4gICAgICB0aGlzLmRyYXdMaW1iKGcsIGhpcFgsIGhpcFksIGhpcFggLSA0LCBoaXBZICsgNywgaGlwWCAtIDUsIGZvb3RZKTtcbiAgICAgIHRoaXMuZHJhd0xpbWIoZywgaGlwWCwgaGlwWSwgaGlwWCArIDQsIGhpcFkgKyA3LCBoaXBYICsgNSwgZm9vdFkpO1xuICAgICAgdGhpcy5kcmF3TGltYihnLCBzaG91bGRlclgsIHNob3VsZGVyWSArIGJyZWF0aCwgc2hvdWxkZXJYIC0gNiwgc2hvdWxkZXJZICsgNiwgc2hvdWxkZXJYIC0gNywgc2hvdWxkZXJZICsgMTIpO1xuICAgICAgdGhpcy5kcmF3TGltYihnLCBzaG91bGRlclgsIHNob3VsZGVyWSArIGJyZWF0aCwgc2hvdWxkZXJYICsgNiwgc2hvdWxkZXJZICsgNiwgc2hvdWxkZXJYICsgNywgc2hvdWxkZXJZICsgMTIpO1xuICAgIH1cblxuICAgIC8vIC0tLSBEb3dud2FyZCBDcmVzY2VudCBBaXItU2xhc2ggQXJjIC0tLVxuICAgIGlmIChwLnNsYXNoVGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBwcm9ncmVzcyA9IDEgLSBwLnNsYXNoVGltZXIgLyBQSFlTSUNTLlNMQVNIX0RVUkFUSU9OO1xuICAgICAgY29uc3QgYWxwaGEgPSBNYXRoLm1heCgwLCAxIC0gcHJvZ3Jlc3MgKiAwLjcpO1xuICAgICAgY29uc3QgYXJjWCA9IGN4O1xuICAgICAgY29uc3QgYXJjWSA9IGZvb3RZICsgNDtcbiAgICAgIGNvbnN0IHJhZCA9IDI0O1xuXG4gICAgICAvLyBPdXRlciByYXpvciBjcmVzY2VudCAoYW1iZXIgKyBjcmlzcCB3aGl0ZSBjb3JlKVxuICAgICAgZngubGluZVN0eWxlKDYsIFBBTEVUVEUuQU1CRVIsIGFscGhhICogMC45KTtcbiAgICAgIGZ4LmJlZ2luUGF0aCgpO1xuICAgICAgZnguYXJjKGFyY1gsIGFyY1kgLSA2LCByYWQsIE1hdGguUEkgKiAwLjE0LCBNYXRoLlBJICogMC44NiwgZmFsc2UpO1xuICAgICAgZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBmeC5saW5lU3R5bGUoMi41LCBQQUxFVFRFLldISVRFLCBhbHBoYSk7XG4gICAgICBmeC5iZWdpblBhdGgoKTtcbiAgICAgIGZ4LmFyYyhhcmNYLCBhcmNZIC0gNiwgcmFkIC0gMiwgTWF0aC5QSSAqIDAuMTgsIE1hdGguUEkgKiAwLjgyLCBmYWxzZSk7XG4gICAgICBmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TGltYihcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgeDA6IG51bWJlcixcbiAgICB5MDogbnVtYmVyLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4MCwgeTApO1xuICAgIGcubGluZVRvKHgxLCB5MSk7XG4gICAgZy5saW5lVG8oeDIsIHkyKTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0VmZmVjdHMoZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgc2ltOiBTdGFnZVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICAvLyBTaG9ja3dhdmUgcmluZ3NcbiAgICBmb3IgKGNvbnN0IHIgb2Ygc2ltLnJpbmdzKSB7XG4gICAgICBjb25zdCBhID0gTWF0aC5tYXgoMCwgci5saWZlIC8gci5tYXhMaWZlKTtcbiAgICAgIGZ4LmxpbmVTdHlsZSgzLjUgKiBhICsgMSwgci5jb2xvciwgYSk7XG4gICAgICBmeC5zdHJva2VDaXJjbGUoci54LCByLnksIHIucmFkaXVzKTtcbiAgICB9XG5cbiAgICAvLyBTcGFya3NcbiAgICBmb3IgKGNvbnN0IHNwIG9mIHNpbS5zcGFya3MpIHtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLm1heCgwLCBzcC5saWZlIC8gc3AubWF4TGlmZSk7XG4gICAgICBmeC5maWxsU3R5bGUoc3AuY29sb3IsIGEpO1xuICAgICAgZnguZmlsbFJlY3Qoc3AueCAtIHNwLnNpemUgKiAwLjUsIHNwLnkgLSBzcC5zaXplICogMC41LCBzcC5zaXplLCBzcC5zaXplKTtcbiAgICB9XG5cbiAgICAvLyBCb3VuY2luZyBnZW9tZXRyaWMgZGVhdGggc2hhcmRzXG4gICAgZm9yIChjb25zdCBzaCBvZiBzaW0uc2hhcmRzKSB7XG4gICAgICBjb25zdCBhID0gTWF0aC5taW4oMSwgKHNoLmxpZmUgLyBzaC5tYXhMaWZlKSAqIDEuNCk7XG4gICAgICBpZiAoc2gua2luZCA9PT0gJ2hlYWQnKSB7XG4gICAgICAgIGZ4LmZpbGxTdHlsZShzaC5jb2xvciwgYSk7XG4gICAgICAgIGZ4LmZpbGxDaXJjbGUoc2gueCwgc2gueSwgc2guc2l6ZSAqIDAuODUpO1xuICAgICAgfSBlbHNlIGlmIChzaC5raW5kID09PSAnbGluZScpIHtcbiAgICAgICAgY29uc3QgZHggPSBNYXRoLmNvcyhzaC5yb3QpICogc2guc2l6ZTtcbiAgICAgICAgY29uc3QgZHkgPSBNYXRoLnNpbihzaC5yb3QpICogc2guc2l6ZTtcbiAgICAgICAgZngubGluZVN0eWxlKDIuOCwgc2guY29sb3IsIGEpO1xuICAgICAgICBmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgZngubW92ZVRvKHNoLnggLSBkeCwgc2gueSAtIGR5KTtcbiAgICAgICAgZngubGluZVRvKHNoLnggKyBkeCwgc2gueSArIGR5KTtcbiAgICAgICAgZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgciA9IHNoLnNpemU7XG4gICAgICAgIGNvbnN0IHgxID0gc2gueCArIE1hdGguY29zKHNoLnJvdCkgKiByO1xuICAgICAgICBjb25zdCB5MSA9IHNoLnkgKyBNYXRoLnNpbihzaC5yb3QpICogcjtcbiAgICAgICAgY29uc3QgeDIgPSBzaC54ICsgTWF0aC5jb3Moc2gucm90ICsgMi4xKSAqIHI7XG4gICAgICAgIGNvbnN0IHkyID0gc2gueSArIE1hdGguc2luKHNoLnJvdCArIDIuMSkgKiByO1xuICAgICAgICBjb25zdCB4MyA9IHNoLnggKyBNYXRoLmNvcyhzaC5yb3QgKyA0LjIpICogcjtcbiAgICAgICAgY29uc3QgeTMgPSBzaC55ICsgTWF0aC5zaW4oc2gucm90ICsgNC4yKSAqIHI7XG4gICAgICAgIGZ4LmZpbGxTdHlsZShzaC5jb2xvciwgYSk7XG4gICAgICAgIGZ4LmZpbGxUcmlhbmdsZSh4MSwgeTEsIHgyLCB5MiwgeDMsIHkzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGVzdHJveSgpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5oaW50VGV4dHMpIHQuZGVzdHJveSgpO1xuICAgIHRoaXMuaGludFRleHRzID0gW107XG4gICAgdGhpcy5iZ0dmeC5kZXN0cm95KCk7XG4gICAgdGhpcy53b3JsZEdmeC5kZXN0cm95KCk7XG4gICAgdGhpcy5meEdmeC5kZXN0cm95KCk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFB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LFNBQVMsTUFBTSxLQUFLO0FBQUEsUUFDMUQsT0FBTyxHQUFHLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxPQUFPLEtBQUs7QUFBQSxRQUM1RCxJQUFJLEdBQUcsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLElBQUksS0FBSztBQUFBLFFBQ3RELE1BQU0sR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsTUFBTSxLQUFLO0FBQUEsUUFDMUQsR0FBRyxHQUFHLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxHQUFHLEtBQUs7QUFBQSxRQUNwRCxHQUFHLEdBQUcsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEdBQUcsS0FBSztBQUFBLFFBQ3BELEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsR0FBRyxLQUFLO0FBQUEsUUFDcEQsR0FBRyxHQUFHLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxHQUFHLEtBQUs7QUFBQSxRQUNwRCxPQUFPLEdBQUcsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLE9BQU8sS0FBSztBQUFBLFFBQzVELEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsR0FBRyxLQUFLO0FBQUEsUUFDcEQsR0FBRyxHQUFHLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxHQUFHLEtBQUs7QUFBQSxRQUNwRCxHQUFHLEdBQUcsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEdBQUcsS0FBSztBQUFBLFFBQ3BELE9BQU8sR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsT0FBTyxLQUFLO0FBQUEsUUFDNUQsR0FBRyxHQUFHLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxHQUFHLEtBQUs7QUFBQSxRQUNwRCxHQUFHLEdBQUcsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEdBQUcsS0FBSztBQUFBLE1BQ3REO0FBR0Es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T0FBTyxLQUFLLEdBQUcsYUFBYSxNQUFPO0FBQUEsVUFDbkMsT0FBTztBQUFBLFVBQ1AsWUFBWSxJQUFJLGNBQWM7QUFBQSxVQUM5QixZQUFZO0FBQUEsVUFDWixXQUFXLElBQUksS0FBSyxNQUFNLFFBQVE7QUFBQSxVQUNsQyxRQUFRLElBQUksZUFBZTtBQUFBLFVBQzNCLFlBQVksSUFBSSxnQkFBZ0I7QUFBQSxVQUNoQyxRQUFRO0FBQUEsWUFDTixHQUFHLEdBQUcsS0FBSztBQUFBLFlBQ1gsR0FBRyxHQUFHLEtBQUs7QUFBQSxZQUNYLElBQUksR0FBRyxNQUFNO0FBQUEsWUFDYixJQUFJLEdBQUcsTUFBTTtBQUFBLFlBQ2IsVUFBVSxHQUFHLFlBQVk7QUFBQSxZQUN6QixRQUFRLEdBQUcsVUFBVTtBQUFBLFlBQ3JCLE9BQU8sR0FBRyxTQUFTO0FBQUEsWUFDbkIsV0FBVyxHQUFHLGNBQWMsS0FBSztBQUFBLFVBQ25DO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIscUJBQWEsVUFBVSxPQUFPO0FBQUEsTUFDaEM7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFlBQWEsYUFBWSxTQUFTO0FBQUEsTUFDeEM7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFlBQWEsYUFBWSxTQUFTO0FBQUEsTUFDeEM7QUFBQSxNQUNBLFVBQVUsT0FBZTtBQUN2QixxQkFBYSxVQUFVLEtBQUs7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsY0FBYztBQUNaLHFCQUFhLFlBQVksQ0FBQztBQUFBLE1BQzVCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
