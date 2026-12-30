"use client";
import { useSyncExternalStore } from "react";

const KEY = "after6:saved";
const EMPTY: string[] = [];
let saved: string[] | null = null;
let persisted = true;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v) => typeof v === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

const snapshot = () => (saved ??= read());

function write(next: string[]) {
  saved = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    persisted = true;
  } catch {
    persisted = false; // Private mode or blocked storage: keep it in memory for this tab.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    saved = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useSaved = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);
export const useIsPersisted = () => useSyncExternalStore(subscribe, () => persisted, () => true);

export const toggleSaved = (slug: string) =>
  write(snapshot().includes(slug) ? snapshot().filter((s) => s !== slug) : [...snapshot(), slug]);
export const saveAll = (slugs: string[]) => write([...new Set([...snapshot(), ...slugs])]);
export const clearSaved = () => write([]);

export const openSaved = () => (document.getElementById("saved") as HTMLDialogElement | null)?.showModal();
