import { useEffect, useMemo, useRef, useState } from 'react';
import type { Socket } from 'socket.io-client';
import type { WebRtcSignalPayload, WebRtcStatus } from './webrtcTypes';
import { createRealtimeSocket } from '../websocket';
const ICE_SERVERS: RTCIceServer[] = [{ urls: 'stun:stun.l.google.com:19302' }];

interface UseWebRtcCallOptions {
  roomId?: string;
  userId?: string;
  pairId?: string;
  isMuted: boolean;
  isCameraOff: boolean;
}

function createPeerId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `peer-${Math.random().toString(36).slice(2)}`;
}

export function useWebRtcCall({ roomId, userId, pairId, isMuted, isCameraOff }: UseWebRtcCallOptions) {
  const senderUserId = useMemo(() => userId ?? createPeerId(), [userId]);
  const activePairId = pairId ?? roomId ?? 'room';
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<WebRtcStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState(false);

  const socketRef = useRef<Socket | null>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const makingOfferRef = useRef(false);
  const ignoreOfferRef = useRef(false);

  useEffect(() => {
    localStream?.getAudioTracks().forEach((track) => {
      track.enabled = !isMuted;
    });
  }, [isMuted, localStream]);

  useEffect(() => {
    localStream?.getVideoTracks().forEach((track) => {
      track.enabled = !isCameraOff;
    });
  }, [isCameraOff, localStream]);

  useEffect(() => {
    if (!roomId || typeof window === 'undefined') {
      return;
    }

    let isDisposed = false;

    async function start() {
      setStatus('requesting-media');
      setError(null);

      try {
        const media = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (isDisposed) {
          media.getTracks().forEach((track) => track.stop());
          return;
        }

        localStreamRef.current = media;
        setLocalStream(media);

        const remote = new MediaStream();
        remoteStreamRef.current = remote;
        setRemoteStream(remote);

        const peer = new RTCPeerConnection({ iceServers: ICE_SERVERS });
        peerRef.current = peer;
        media.getTracks().forEach((track) => peer.addTrack(track, media));

        const sendOffer = async () => {
          if (!socketRef.current || peer.signalingState !== 'stable') {
            return;
          }

          try {
            makingOfferRef.current = true;
            await peer.setLocalDescription();
            socketRef.current.emit('webrtc:offer', {
              roomId,
              pairId: activePairId,
              targetUserId: 'room',
              senderUserId,
              payload: peer.localDescription?.toJSON() as RTCSessionDescriptionInit,
            } satisfies WebRtcSignalPayload);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to create video offer');
          } finally {
            makingOfferRef.current = false;
          }
        };

        peer.ontrack = (event) => {
          event.streams[0]?.getTracks().forEach((track) => {
            if (!remote.getTracks().some((current) => current.id === track.id)) {
              remote.addTrack(track);
            }
          });
          setRemoteStream(new MediaStream(remote.getTracks()));
        };

        peer.onicecandidate = (event) => {
          if (!event.candidate || !socketRef.current) {
            return;
          }

          socketRef.current.emit('webrtc:ice-candidate', {
            roomId,
            pairId: activePairId,
            targetUserId: 'room',
            senderUserId,
            payload: event.candidate.toJSON(),
          } satisfies WebRtcSignalPayload);
        };

        peer.onconnectionstatechange = () => {
          if (peer.connectionState === 'connected') {
            setStatus('connected');
          } else if (peer.connectionState === 'failed') {
            setStatus('error');
            setError('Video connection failed. Rejoin the room to try again.');
          } else if (peer.connectionState === 'disconnected' || peer.connectionState === 'closed') {
            setStatus('disconnected');
          } else {
            setStatus('connecting');
          }
        };

        peer.onnegotiationneeded = async () => {
          await sendOffer();
        };

        const socket = createRealtimeSocket();
        socketRef.current = socket;

        socket.on('connect', () => {
          setIsSocketConnected(true);
          setStatus((current) => (current === 'requesting-media' ? 'connecting' : current));
          socket.emit('room:join', { roomId, userId: senderUserId });
          void sendOffer();
        });

        socket.on('disconnect', () => {
          setIsSocketConnected(false);
          setStatus('disconnected');
        });

        socket.on('webrtc:offer', async (payload: WebRtcSignalPayload) => {
          if (payload.roomId !== roomId || payload.senderUserId === senderUserId) {
            return;
          }

          const offerCollision = makingOfferRef.current || peer.signalingState !== 'stable';
          const polite = senderUserId > payload.senderUserId;
          ignoreOfferRef.current = !polite && offerCollision;

          if (ignoreOfferRef.current) {
            return;
          }

          try {
            await peer.setRemoteDescription(payload.payload as RTCSessionDescriptionInit);
            await peer.setLocalDescription();
            socket.emit('webrtc:answer', {
              roomId,
              pairId: payload.pairId,
              targetUserId: payload.senderUserId,
              senderUserId,
              payload: peer.localDescription?.toJSON() as RTCSessionDescriptionInit,
            } satisfies WebRtcSignalPayload);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to answer video offer');
          }
        });

        socket.on('webrtc:answer', async (payload: WebRtcSignalPayload) => {
          if (
            payload.roomId !== roomId ||
            payload.senderUserId === senderUserId ||
            (payload.targetUserId !== 'room' && payload.targetUserId !== senderUserId)
          ) {
            return;
          }

          try {
            if (peer.signalingState !== 'stable') {
              await peer.setRemoteDescription(payload.payload as RTCSessionDescriptionInit);
            }
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to apply video answer');
          }
        });

        socket.on('webrtc:ice-candidate', async (payload: WebRtcSignalPayload) => {
          if (
            payload.roomId !== roomId ||
            payload.senderUserId === senderUserId ||
            (payload.targetUserId !== 'room' && payload.targetUserId !== senderUserId)
          ) {
            return;
          }

          try {
            await peer.addIceCandidate(payload.payload as RTCIceCandidateInit);
          } catch (err) {
            if (!ignoreOfferRef.current) {
              setError(err instanceof Error ? err.message : 'Unable to add remote video candidate');
            }
          }
        });
      } catch (err) {
        setStatus('error');
        setError(err instanceof Error ? err.message : 'Unable to access camera or microphone');
      }
    }

    void start();

    return () => {
      isDisposed = true;
      socketRef.current?.emit('room:leave', { roomId });
      socketRef.current?.disconnect();
      socketRef.current = null;
      peerRef.current?.close();
      peerRef.current = null;
      localStreamRef.current?.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
      remoteStreamRef.current = null;
    };
  }, [activePairId, roomId, senderUserId]);

  return {
    localStream,
    remoteStream,
    status,
    error,
    isSocketConnected,
  };
}
