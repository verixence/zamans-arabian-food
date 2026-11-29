import { emptyState } from "./_seed.js";

let impl = null;

function memoryImpl() {
  const data = structuredClone(emptyState);
  return {
    kind: "memory",
    async read(key) {
      return structuredClone(data[key]);
    },
    async write(key, value) {
      data[key] = structuredClone(value);
      return value;
    },
    async update(key, mutator) {
      const next = await mutator(structuredClone(data[key]));
      data[key] = structuredClone(next);
      return structuredClone(next);
    },
    async reset() {
      for (const k of Object.keys(emptyState)) data[k] = structuredClone(emptyState[k]);
    },
  };
}

async function blobImpl() {
  const prefix = process.env.ZAMANS_BLOB_PREFIX;
  if (!prefix) throw new Error("NO_DATABASE");
  const { put, get, BlobNotFoundError } = await import("@vercel/blob");

  const putOpts = {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  };

  function pathname(key) {
    return `${String(prefix).replace(/\/$/, "")}/${key}.json`;
  }

  async function readJson(key) {
    let result;
    try {
      result = await get(pathname(key), { access: "private", useCache: false });
    } catch (err) {
      if (err && (err instanceof BlobNotFoundError || err.name === "BlobNotFoundError" || err.status === 404)) {
        return structuredClone(emptyState[key]);
      }
      throw err;
    }
    if (!result || result.statusCode !== 200 || !result.stream) return structuredClone(emptyState[key]);
    const text = await new Response(result.stream).text();
    if (!text) return structuredClone(emptyState[key]);
    return JSON.parse(text);
  }

  async function writeJson(key, value) {
    await put(pathname(key), JSON.stringify(value), putOpts);
  }

  return {
    kind: "blob",
    async read(key) {
      return readJson(key);
    },
    async write(key, value) {
      await writeJson(key, value);
      return value;
    },
    async update(key, mutator) {
      let lastErr;
      for (let i = 0; i < 4; i += 1) {
        const current = await readJson(key);
        const next = await mutator(current);
        try {
          await writeJson(key, next);
          return next;
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr || new Error("WRITE_FAILED");
    },
  };
}

export function getStore() {
  if (impl) return impl;
  if (process.env.ZAMANS_MEMORY_DB === "1") {
    impl = memoryImpl();
    return impl;
  }
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.ZAMANS_BLOB_PREFIX) {
    // Lazy: first call may be async setup. Use a thenable wrapper? Better create sync after caching promise.
    throw new Error("USE_GET_STORE_ASYNC");
  }
  throw new Error("NO_DATABASE");
}

let blobPromise = null;
export async function readyStore() {
  if (impl) return impl;
  if (process.env.ZAMANS_MEMORY_DB === "1") {
    impl = memoryImpl();
    return impl;
  }
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.ZAMANS_BLOB_PREFIX) {
    if (!blobPromise) blobPromise = blobImpl();
    impl = await blobPromise;
    return impl;
  }
  throw new Error("NO_DATABASE");
}

export function resetStoreForTests() {
  impl = null;
  blobPromise = null;
}
