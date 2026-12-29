// eslint-disable-next-line local/no-comments -- cross-boundary gotcha
// contact.contract.test.ts imports worker/src, whose Cloudflare ambient globals are absent from the frontend type program; the worker package's own type-check validates their real shapes, so this stubs only the surface the worker touches.
declare global {
  interface D1PreparedStatement {
    bind(...values: unknown[]): D1PreparedStatement;
    run(): Promise<unknown>;
    first<T = unknown>(column?: string): Promise<T | null>;
    all<T = unknown>(): Promise<{ results: T[] }>;
  }

  interface D1Database {
    prepare(query: string): D1PreparedStatement;
  }

  interface ExecutionContext {
    waitUntil(promise: Promise<unknown>): void;
    passThroughOnException(): void;
  }
}

export {};
