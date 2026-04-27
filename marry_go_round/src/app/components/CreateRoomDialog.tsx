import { useState } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { createRoom } from '../lib/roomApi';
import type { RoomVisibility } from '../lib/roomApi';
import { AuthNotice } from './AuthNotice';
import { TextAreaField, TextField } from './AuthFormFields';

interface CreateRoomDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateRoomDialog({ isOpen, onClose }: CreateRoomDialogProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [capacity, setCapacity] = useState('8');
  const [roundDurationMin, setRoundDurationMin] = useState('3');
  const [visibility, setVisibility] = useState<RoomVisibility>('PUBLIC');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const room = await createRoom({
        title,
        description,
        capacity: Number(capacity),
        roundDurationSec: Number(roundDurationMin) * 60,
        visibility,
      });

      onClose();
      navigate(`/lobby/${room.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('createRoom.errorFallback'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label={t('createRoom.closeDialog')}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={isSubmitting ? undefined : onClose}
      />

      <div className="relative w-full max-w-xl rounded-t-2xl border border-[rgba(168,85,247,0.28)] bg-[rgba(10,10,18,0.98)] p-6 shadow-[0_0_50px_rgba(168,85,247,0.2)] backdrop-blur-2xl sm:rounded-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#06b6d4] bg-clip-text text-transparent">
              {t('createRoom.title')}
            </h2>
            <p className="mt-1 text-sm text-[#9ca3af]">{t('createRoom.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.7)] p-2 text-[#9ca3af] transition-all hover:border-[rgba(236,72,153,0.4)] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={t('createRoom.close')}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <AuthNotice message={error} />

          <TextField
            label={t('createRoom.roomTitleLabel')}
            name="title"
            value={title}
            placeholder={t('createRoom.roomTitlePlaceholder')}
            minLength={2}
            maxLength={80}
            required
            disabled={isSubmitting}
            onChange={(value) => {
              setError(null);
              setTitle(value);
            }}
          />

          <TextAreaField
            label={t('createRoom.descriptionLabel')}
            name="description"
            value={description}
            placeholder={t('createRoom.descriptionPlaceholder')}
            maxLength={240}
            disabled={isSubmitting}
            onChange={(value) => {
              setError(null);
              setDescription(value);
            }}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label={t('createRoom.capacityLabel')}
              name="capacity"
              type="number"
              value={capacity}
              placeholder="8"
              min={2}
              max={20}
              required
              disabled={isSubmitting}
              onChange={(value) => {
                setError(null);
                setCapacity(value);
              }}
            />

            <TextField
              label={t('createRoom.roundTimeLabel')}
              name="roundDurationMin"
              type="number"
              value={roundDurationMin}
              placeholder="3"
              min={1}
              max={15}
              required
              disabled={isSubmitting}
              onChange={(value) => {
                setError(null);
                setRoundDurationMin(value);
              }}
            />
          </div>

          <fieldset disabled={isSubmitting}>
            <legend className="mb-2 block text-sm font-medium text-[#d1d5db]">{t('createRoom.visibilityLabel')}</legend>
            <div className="grid grid-cols-2 gap-3">
              {(['PUBLIC', 'PRIVATE'] as RoomVisibility[]).map((option) => (
                <label
                  key={option}
                  className={`cursor-pointer rounded-xl border px-4 py-3 text-sm transition-all ${
                    visibility === option
                      ? 'border-[rgba(236,72,153,0.55)] bg-[rgba(236,72,153,0.14)] text-white shadow-[0_0_18px_rgba(236,72,153,0.16)]'
                      : 'border-[rgba(168,85,247,0.22)] bg-[rgba(10,10,15,0.72)] text-[#9ca3af] hover:border-[rgba(168,85,247,0.42)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="visibility"
                    value={option}
                    checked={visibility === option}
                    onChange={() => setVisibility(option)}
                    className="sr-only"
                  />
                  {option === 'PUBLIC' ? t('createRoom.public') : t('createRoom.private')}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 rounded-xl border border-[rgba(168,85,247,0.2)] bg-[rgba(20,20,30,0.72)] px-4 py-3 text-[#d1d5db] transition-all hover:border-[rgba(168,85,247,0.42)] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t('createRoom.cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-4 py-3 font-medium text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.65)] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isSubmitting ? t('createRoom.submitting') : t('createRoom.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
