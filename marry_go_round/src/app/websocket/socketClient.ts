import { io } from 'socket.io-client';

export const REALTIME_URL = import.meta.env.VITE_REALTIME_URL ?? 'http://localhost:4001';

export function createRealtimeSocket() {
  return io(REALTIME_URL, {
    autoConnect: true,
  });
}
