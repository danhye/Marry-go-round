export function AuthNotice({ message }: { message: string | null }) {
  if (!message) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.1)] px-4 py-3 text-sm text-[#fecaca]">
      {message}
    </div>
  );
}
