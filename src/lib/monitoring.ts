import { supabase } from "@/integrations/supabase/client";

const FINGERPRINT_KEY = "ct_client_fingerprint";
const DEDUPE_WINDOW_MS = 5000;
const recentlySent = new Map<string, number>();

let initialized = false;

type CaptureOptions = {
  level?: "error" | "warning" | "info";
  context?: Record<string, unknown>;
};

function getClientFingerprint() {
  if (typeof window === "undefined") return "server";

  const existing = window.localStorage.getItem(FINGERPRINT_KEY);
  if (existing) return existing;

  const generated = crypto.randomUUID();
  window.localStorage.setItem(FINGERPRINT_KEY, generated);
  return generated;
}

function shouldSend(message: string, level: string) {
  const key = `${level}:${message}`;
  const now = Date.now();
  const lastSent = recentlySent.get(key);

  if (lastSent && now - lastSent < DEDUPE_WINDOW_MS) {
    return false;
  }

  recentlySent.set(key, now);
  return true;
}

function normalizeError(error: unknown) {
  if (error instanceof Error) {
    return { message: error.message, stack: error.stack };
  }

  if (typeof error === "string") {
    return { message: error, stack: undefined };
  }

  try {
    return { message: JSON.stringify(error), stack: undefined };
  } catch {
    return { message: "Unknown client error", stack: undefined };
  }
}

export async function captureClientError(error: unknown, options: CaptureOptions = {}) {
  const monitoringEnabled = import.meta.env.VITE_ENABLE_CLIENT_ERROR_MONITORING !== "false";
  if (!monitoringEnabled) return;

  const { message, stack } = normalizeError(error);
  const level = options.level ?? "error";

  if (!shouldSend(message, level)) return;

  try {
    await supabase.functions.invoke("log-client-error", {
      headers: {
        "x-client-fingerprint": getClientFingerprint(),
      },
      body: {
        message,
        stack,
        level,
        path: typeof window !== "undefined" ? window.location.pathname : undefined,
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
        context: options.context ?? {},
      },
    });
  } catch {
    // Never throw from monitoring hooks.
  }
}

export function initClientMonitoring() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  window.addEventListener("error", (event) => {
    void captureClientError(event.error ?? event.message, {
      level: "error",
      context: {
        type: "window.error",
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
      },
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    void captureClientError(event.reason, {
      level: "error",
      context: {
        type: "window.unhandledrejection",
      },
    });
  });
}
