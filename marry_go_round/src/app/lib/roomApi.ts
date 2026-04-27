import { i18n } from '../i18n';

export type RoomVisibility = 'PUBLIC' | 'PRIVATE';

export interface CreateRoomInput {
  title: string;
  description?: string;
  capacity: number;
  roundDurationSec: number;
  visibility: RoomVisibility;
}

export interface CreatedRoom {
  id: string;
  title: string;
  description: string | null;
  capacity: number;
  visibility: RoomVisibility;
  participantCount: number;
  roundDurationSec: number;
}

async function readError(response: Response, fallback: string) {
  try {
    const data = await response.clone().json();
    if (typeof data?.error === 'string') {
      return data.error;
    }
  } catch {
    // The old API can return non-JSON responses for browser form flows.
  }

  return fallback;
}

export async function createRoom(input: CreateRoomInput) {
  const body = new FormData();
  body.set('title', input.title);
  body.set('description', input.description ?? '');
  body.set('capacity', String(input.capacity));
  body.set('roundDurationSec', String(input.roundDurationSec));
  body.set('visibility', input.visibility);

  const response = await fetch('/api/rooms', {
    method: 'POST',
    body,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.status === 401) {
    throw new Error(i18n.t('errors.loginRequired'));
  }

  if (!response.ok) {
    throw new Error(await readError(response, i18n.t('errors.roomCreationFailed')));
  }

  return (await response.json()) as CreatedRoom;
}
