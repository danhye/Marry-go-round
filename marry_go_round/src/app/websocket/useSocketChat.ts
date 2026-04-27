import { useCallback, useEffect, useRef, useState } from 'react';
import type { Socket } from 'socket.io-client';
import { createRealtimeSocket } from './socketClient';

export interface RealtimeChatMessage {
  id: string;
  sequence: number;
  scope: 'ROOM' | 'PAIR' | 'SYSTEM';
  content: string;
  senderUserId: string;
  createdAt: string;
  pairId?: string;
  isSystem?: boolean;
}

interface RoomChatPayload {
  scope?: 'ROOM';
  content: string;
  senderUserId?: string;
  createdAt?: string;
}

interface PairChatPayload {
  pairId: string;
  content: string;
  senderUserId?: string;
  createdAt?: string;
}

interface SystemMessagePayload {
  type?: string;
  content: string;
  createdAt?: string;
}

type MessageDraft = Omit<RealtimeChatMessage, 'id' | 'sequence'>;

function sortMessages(messages: RealtimeChatMessage[]) {
  return [...messages].sort((a, b) => {
    const timeDiff = Date.parse(a.createdAt) - Date.parse(b.createdAt);
    return timeDiff === 0 ? a.sequence - b.sequence : timeDiff;
  });
}

function buildMessage(message: MessageDraft, sequence: number) {
  return {
    ...message,
    id: `${message.scope}:${message.pairId ?? 'room'}:${message.createdAt}:${sequence}`,
    sequence,
  };
}

function useRoomSocket(roomId?: string, userId?: string) {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!roomId) {
      return;
    }

    const socket = createRealtimeSocket();
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('room:join', { roomId, userId });
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      socket.emit('room:leave', { roomId });
      socket.disconnect();
      socketRef.current = null;
    };
  }, [roomId, userId]);

  return {
    socketRef,
    isConnected,
  };
}

function useOrderedMessages() {
  const sequenceRef = useRef(0);
  const [messages, setMessages] = useState<RealtimeChatMessage[]>([]);

  const addMessage = useCallback((message: MessageDraft) => {
    const sequence = sequenceRef.current;
    sequenceRef.current += 1;

    setMessages((current) =>
      sortMessages([
        ...current,
        buildMessage(message, sequence),
      ]),
    );
  }, []);

  return {
    messages,
    addMessage,
  };
}

export function useRoomChat(roomId?: string, userId?: string) {
  const { socketRef, isConnected } = useRoomSocket(roomId, userId);
  const { messages, addMessage } = useOrderedMessages();

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) {
      return;
    }

    socket.on('chat:message', (payload: RoomChatPayload) => {
      addMessage({
        scope: 'ROOM',
        content: payload.content,
        senderUserId: payload.senderUserId ?? 'anonymous',
        createdAt: payload.createdAt ?? new Date().toISOString(),
      });
    });

    socket.on('system:message', (payload: SystemMessagePayload) => {
      addMessage({
        scope: 'SYSTEM',
        content: payload.content,
        senderUserId: 'system',
        createdAt: payload.createdAt ?? new Date().toISOString(),
        isSystem: true,
      });
    });

    return () => {
      socket.off('chat:message');
      socket.off('system:message');
    };
  }, [addMessage, socketRef]);

  const sendRoomMessage = useCallback(
    (message: string) => {
      if (!roomId || !socketRef.current) {
        return false;
      }

      socketRef.current.emit('chat:send', { roomId, message });
      return true;
    },
    [roomId],
  );

  return {
    messages,
    isConnected,
    sendRoomMessage,
  };
}

export function usePairChat(roomId?: string, pairId?: string, userId?: string) {
  const { socketRef, isConnected } = useRoomSocket(roomId, userId);
  const { messages, addMessage } = useOrderedMessages();

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket || !pairId) {
      return;
    }

    socket.on('chat:pair-message', (payload: PairChatPayload) => {
      if (payload.pairId !== pairId) {
        return;
      }

      addMessage({
        scope: 'PAIR',
        pairId: payload.pairId,
        content: payload.content,
        senderUserId: payload.senderUserId ?? 'anonymous',
        createdAt: payload.createdAt ?? new Date().toISOString(),
      });
    });

    return () => {
      socket.off('chat:pair-message');
    };
  }, [addMessage, pairId, socketRef]);

  const sendPairMessage = useCallback(
    (message: string) => {
      if (!roomId || !pairId || !socketRef.current) {
        return false;
      }

      socketRef.current.emit('chat:pair-send', { roomId, pairId, message });
      return true;
    },
    [pairId, roomId],
  );

  return {
    messages,
    isConnected,
    sendPairMessage,
  };
}
