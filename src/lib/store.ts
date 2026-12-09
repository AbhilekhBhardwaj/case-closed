"use client";

import { useCallback, useSyncExternalStore } from "react";
import { initialState, reducer, sanitize, type Action, type GameState } from "./game";

const KEY = "case-closed:save:v1";

let state: GameState = initialState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = sanitize(JSON.parse(raw)) ?? initialState;
  } catch {
    state = initialState;
  }
}

function persist() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked — the game keeps working in memory */
  }
}

export function dispatch(action: Action) {
  load();
  const next = reducer(state, action);
  if (next === state) return;
  state = next;
  persist();
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => initialState;

/** Game state. Server and first client render use the pristine state; React then swaps in the save. */
export function useGame(): GameState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const noopSubscribe = () => () => {};
/** False during SSR/hydration, true afterwards — used for the loading screen. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function useDispatch() {
  return useCallback((a: Action) => dispatch(a), []);
}

export function hasSavedProgress(s: GameState) {
  return s.started;
}
