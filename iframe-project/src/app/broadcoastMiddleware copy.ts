import {
  isAction,
  type Middleware,
  type MiddlewareAPI,
} from "@reduxjs/toolkit";
import { SYNC_ACTION_TYPE } from "./syncPolicy";
import { shallowDiff } from "../helpers/utils";
import type { BroadcastMessage } from "./types";

const MAX_PENDING_UPDATES = 100;

function isBroadcastMessage(value: unknown): value is BroadcastMessage {
  if (!value || typeof value !== "object") return false;

  const msg = value as Record<string, unknown>;

  return (
    typeof msg.type === "string" &&
    typeof msg.senderId === "string" &&
    (msg.type === "REQUEST_STATE" ||
      (typeof msg.seq === "number" &&
        msg.state !== null &&
        typeof msg.state === "object" &&
        (msg.type === "INIT_RESPONSE" || msg.type === "STATE_UPDATE")))
  );
}

export function createBroadcastMiddleware() {
  const channel = new BroadcastChannel("redux-sync");
  const instanceId = crypto.randomUUID();

  // --- Lifecycle flags ---
  // listenerRegistered: one-time setup guard (channel listener, request broadcast)
  // initialSyncDone: true once we have a valid initial state (via INIT_RESPONSE or fallback)
  let listenerRegistered = false;
  let initialSyncDone = false;
  let initFallbackTimer: ReturnType<typeof setTimeout> | null = null;

  // --- Sequence tracking ---
  let outgoingSeq = 0;
  const incomingSeqBySender = new Map<string, number>();

  // --- State diffing ---
  let prevBroadcastState: Record<string, unknown> | null = null;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  // --- Store reference ---
  let storeApi: MiddlewareAPI | null = null;

  // Updates received before initial sync completes are buffered here
  const pendingUpdates: Array<{
    senderId: string;
    seq: number;
    state: Record<string, unknown>;
  }> = [];

  // --- Sequence helpers ---

  function isStale(senderId: string, seq: number): boolean {
    return seq <= (incomingSeqBySender.get(senderId) ?? 0);
  }

  function markSeq(senderId: string, seq: number) {
    incomingSeqBySender.set(senderId, seq);
  }

  // --- State sync helpers ---

  function syncSnapshot() {
    if (!storeApi) return;
    prevBroadcastState = storeApi.getState() as Record<string, unknown>;
  }

  function applySyncedState(state: Record<string, unknown>) {
    if (!storeApi) return;
    storeApi.dispatch({ type: SYNC_ACTION_TYPE, payload: state });
    syncSnapshot();
  }

  function flushPendingUpdates() {
    if (!storeApi) return;

    for (const update of pendingUpdates) {
      if (isStale(update.senderId, update.seq)) continue;
      markSeq(update.senderId, update.seq);
      applySyncedState(update.state);
    }

    pendingUpdates.length = 0;
  }

  function scheduleBroadcast(getState: () => unknown) {
    if (debounceTimer !== null) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      debounceTimer = null;

      const nextState = getState() as Record<string, unknown>;
      const delta = shallowDiff(prevBroadcastState, nextState);

      if (delta === null) return;

      prevBroadcastState = nextState;
      channel.postMessage({
        type: "STATE_UPDATE",
        senderId: instanceId,
        seq: ++outgoingSeq,
        state: delta,
      } satisfies BroadcastMessage);
    }, 0);
  }

  // --- Message handlers ---

  function onRequestState() {
    if (!storeApi) return;

    channel.postMessage({
      type: "INIT_RESPONSE",
      senderId: instanceId,
      seq: ++outgoingSeq,
      state: storeApi.getState() as Record<string, unknown>,
    } satisfies BroadcastMessage);
  }

  function onInitResponse(
    msg: Extract<BroadcastMessage, { type: "INIT_RESPONSE" }>,
  ) {
    if (initialSyncDone || isStale(msg.senderId, msg.seq)) return;

    if (initFallbackTimer !== null) {
      clearTimeout(initFallbackTimer);
      initFallbackTimer = null;
    }

    markSeq(msg.senderId, msg.seq);
    initialSyncDone = true;
    applySyncedState(msg.state);
    flushPendingUpdates();
  }

  function onStateUpdate(
    msg: Extract<BroadcastMessage, { type: "STATE_UPDATE" }>,
  ) {
    if (initialSyncDone) {
      if (isStale(msg.senderId, msg.seq)) return;
      markSeq(msg.senderId, msg.seq);
      applySyncedState(msg.state);
      return;
    }

    // Buffer update until initial sync completes
    pendingUpdates.push({
      senderId: msg.senderId,
      seq: msg.seq,
      state: msg.state,
    });
    if (pendingUpdates.length > MAX_PENDING_UPDATES) pendingUpdates.shift();
  }

  function onMessage(event: MessageEvent) {
    const msg = event.data;

    if (!isBroadcastMessage(msg)) return;
    if (msg.senderId === instanceId) return;
    if (!storeApi) return;

    if (msg.type === "REQUEST_STATE") return onRequestState();
    if (msg.type === "INIT_RESPONSE") return onInitResponse(msg);
    if (msg.type === "STATE_UPDATE") return onStateUpdate(msg);
  }

  // --- Middleware ---

  const middleware: Middleware = (api) => {
    storeApi = api;

    if (!listenerRegistered) {
      listenerRegistered = true;
      syncSnapshot();
      channel.addEventListener("message", onMessage);
      channel.postMessage({
        type: "REQUEST_STATE",
        senderId: instanceId,
      } satisfies BroadcastMessage);

      initFallbackTimer = setTimeout(() => {
        initFallbackTimer = null;
        if (!initialSyncDone) {
          initialSyncDone = true;
          flushPendingUpdates();
        }
      }, 50);
    }

    return (next) => (action) => {
      const result = next(action);

      if (isAction(action) && action.type !== SYNC_ACTION_TYPE) {
        scheduleBroadcast(api.getState);
      }

      return result;
    };
  };

  // --- Cleanup ---

  function cleanup() {
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }

    if (initFallbackTimer !== null) {
      clearTimeout(initFallbackTimer);
      initFallbackTimer = null;
    }

    pendingUpdates.length = 0;
    channel.removeEventListener("message", onMessage);
    channel.close();
    initialSyncDone = false;
    listenerRegistered = false;
    prevBroadcastState = null;
    incomingSeqBySender.clear();
    outgoingSeq = 0;
    storeApi = null;
  }

  return { middleware, cleanup };
}
