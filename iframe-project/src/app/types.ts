export type BroadcastMessage =
  | {
      type: "REQUEST_STATE";
      senderId: string;
    }
  | {
      type: "INIT_RESPONSE";
      senderId: string;
      seq: number;
      state: Record<string, unknown>;
    }
  | {
      type: "STATE_UPDATE";
      senderId: string;
      seq: number;
      state: Record<string, unknown>;
    };
