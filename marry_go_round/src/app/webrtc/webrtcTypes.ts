export interface WebRtcSignalPayload {
  roomId: string;
  pairId: string;
  targetUserId: string;
  senderUserId: string;
  payload: RTCSessionDescriptionInit | RTCIceCandidateInit;
}

export type WebRtcStatus =
  | 'idle'
  | 'requesting-media'
  | 'connecting'
  | 'connected'
  | 'disconnected'
  | 'error';
