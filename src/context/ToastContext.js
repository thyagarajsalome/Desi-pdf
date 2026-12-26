"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

// Module-level listener bridge so handlers outside React hooks or inside callbacks
// can trigger non-blocking notifications cleanly.
let externalPush = null;

export function showToast(type, message, duration = 4500) {
  if (externalPush) {
    externalPush({ type, message, duration });
  } else if (typeof window !== "undefined") {
    console.warn(`[Toast:${type}]`, message);
  }
}

export const toast = {
  success: (msg, duration) => showToast("success", msg, duration),
  error: (msg, duration) => showToast("error", msg, duration),
  warning: (msg, duration) => showToast("warning", msg, duration),
  info: (msg, duration) => showToast("info", msg, duration),
};

const STYLES = {
  success: {
    container:
      "bg-emerald-50 dark:bg-emerald-950/90 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100",
    icon: CheckCircle2,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    role: "status",
  },
  error: {
    container:
      "bg-red-50 dark:bg-red-950/90 border-red-200 dark:border-red-800 text-red-900 dark:text-red-100",
    icon: AlertCircle,
    iconClass: "text-red-600 dark:text-red-400",
    role: "alert",
  },
  warning: {
    container:
      "bg-amber-50 dark:bg-amber-950/90 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100",
    icon: AlertTriangle,
    iconClass: "text-amber-600 dark:text-amber-400",
    role: "alert",
  },
  info: {
    container:
      "bg-blue-50 dark:bg-blue-950/90 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100",
    icon: Info,
    iconClass: "text-blue-600 dark:text-blue-400",
    role: "status",
  },
};

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const dismiss = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    ({ type = "info", message, duration = 4500 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev.slice(-3), { id, type, message }]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
    },
    [dismiss]
  );

  useEffect(() => {
    externalPush = push;
    return () => {
      externalPush = null;
    };
  }, [push]);

  return (
    <ToastContext.Provider value={{ toast, push, dismiss }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-full sm:max-w-sm z-[100] flex flex-col gap-2.5 pointer-events-none"
      >
        {items.map((item) => {
          const style = STYLES[item.type] || STYLES.info;
          const Icon = style.icon;
          return (
            <div
              key={item.id}
              role={style.role}
              className={`pointer-events-auto toast-enter flex items-start gap-3 p-3.5 rounded-2xl border shadow-lg backdrop-blur-md text-sm font-medium ${style.container}`}
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${style.iconClass}`} aria-hidden="true" />
              <p className="flex-1 leading-snug">{item.message}</p>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="p-0.5 rounded-lg opacity-70 hover:opacity-100 transition shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { toast };
  }
  return ctx;
}
