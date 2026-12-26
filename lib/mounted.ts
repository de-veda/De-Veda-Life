"use client";

import { useSyncExternalStore } from "react";

const none = () => () => {};
/** False on the server and first paint, true after: for things saved in the browser. */
export const useMounted = () => useSyncExternalStore(none, () => true, () => false);
