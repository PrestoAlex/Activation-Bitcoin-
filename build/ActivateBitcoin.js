import * as __import0 from "ActivateBitcoin";
async function instantiate(module, imports = {}) {
  const __module0 = imports.ActivateBitcoin;
  const adaptedImports = {
    env: Object.assign(Object.create(globalThis), imports.env || {}, {
      abort(message, fileName, lineNumber, columnNumber) {
        // ~lib/builtins/abort(~lib/string/String | null?, ~lib/string/String | null?, u32?, u32?) => void
        message = __liftString(message >>> 0);
        fileName = __liftString(fileName >>> 0);
        lineNumber = lineNumber >>> 0;
        columnNumber = columnNumber >>> 0;
        (() => {
          // @external.js
          throw Error(`${message} in ${fileName}:${lineNumber}:${columnNumber}`);
        })();
      },
    }),
    ActivateBitcoin: Object.assign(Object.create(__module0), {
      storageGet(key) {
        // contracts/ActivateBitcoin/storageGet(u64) => u64
        key = BigInt.asUintN(64, key);
        return __module0.storageGet(key) || 0n;
      },
      storageSet(key, value) {
        // contracts/ActivateBitcoin/storageSet(u64, u64) => void
        key = BigInt.asUintN(64, key);
        value = BigInt.asUintN(64, value);
        __module0.storageSet(key, value);
      },
      log(msg) {
        // contracts/ActivateBitcoin/log(~lib/string/String) => void
        msg = __liftString(msg >>> 0);
        __module0.log(msg);
      },
    }),
  };
  const { exports } = await WebAssembly.instantiate(module, adaptedImports);
  const memory = exports.memory || imports.env.memory;
  const adaptedExports = Object.setPrototypeOf({
    instantiate() {
      // contracts/ActivateBitcoin/instantiate() => contracts/ActivateBitcoin/ActivateBitcoin
      return __liftInternref(exports.instantiate() >>> 0);
    },
    default: {
      // contracts/ActivateBitcoin/contract: contracts/ActivateBitcoin/ActivateBitcoin
      valueOf() { return this.value; },
      get value() {
        return __liftInternref(exports.default.value >>> 0);
      }
    },
  }, exports);
  function __liftString(pointer) {
    if (!pointer) return null;
    const
      end = pointer + new Uint32Array(memory.buffer)[pointer - 4 >>> 2] >>> 1,
      memoryU16 = new Uint16Array(memory.buffer);
    let
      start = pointer >>> 1,
      string = "";
    while (end - start > 1024) string += String.fromCharCode(...memoryU16.subarray(start, start += 1024));
    return string + String.fromCharCode(...memoryU16.subarray(start, end));
  }
  class Internref extends Number {}
  const registry = new FinalizationRegistry(__release);
  function __liftInternref(pointer) {
    if (!pointer) return null;
    const sentinel = new Internref(__retain(pointer));
    registry.register(sentinel, pointer);
    return sentinel;
  }
  const refcounts = new Map();
  function __retain(pointer) {
    if (pointer) {
      const refcount = refcounts.get(pointer);
      if (refcount) refcounts.set(pointer, refcount + 1);
      else refcounts.set(exports.__pin(pointer), 1);
    }
    return pointer;
  }
  function __release(pointer) {
    if (pointer) {
      const refcount = refcounts.get(pointer);
      if (refcount === 1) exports.__unpin(pointer), refcounts.delete(pointer);
      else if (refcount) refcounts.set(pointer, refcount - 1);
      else throw Error(`invalid refcount '${refcount}' for reference '${pointer}'`);
    }
  }
  return adaptedExports;
}
export const {
  memory,
  instantiate,
  default,
} = await (async url => instantiate(
  await (async () => {
    const isNodeOrBun = typeof process != "undefined" && process.versions != null && (process.versions.node != null || process.versions.bun != null);
    if (isNodeOrBun) { return globalThis.WebAssembly.compile(await (await import("node:fs/promises")).readFile(url)); }
    else { return await globalThis.WebAssembly.compileStreaming(globalThis.fetch(url)); }
  })(), {
    ActivateBitcoin: __maybeDefault(__import0),
  }
))(new URL("ActivateBitcoin.wasm", import.meta.url));
function __maybeDefault(module) {
  return typeof module.default === "object" && Object.keys(module).length == 1
    ? module.default
    : module;
}
