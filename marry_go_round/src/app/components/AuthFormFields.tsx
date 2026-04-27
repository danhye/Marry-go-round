interface TextFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder: string;
  autoComplete?: string;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  required?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function TextField({
  label,
  name,
  type = 'text',
  value,
  placeholder,
  autoComplete,
  min,
  max,
  minLength,
  maxLength,
  required,
  disabled,
  onChange,
}: TextFieldProps) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-[#d1d5db] mb-2">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        min={min}
        max={max}
        minLength={minLength}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[rgba(168,85,247,0.22)] bg-[rgba(10,10,15,0.72)] px-4 py-3 text-[#f0f0f5] placeholder:text-[#6b7280] outline-none transition-all focus:border-[rgba(6,182,212,0.55)] focus:shadow-[0_0_18px_rgba(6,182,212,0.18)] disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}

interface TextAreaFieldProps {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  maxLength?: number;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function TextAreaField({
  label,
  name,
  value,
  placeholder,
  maxLength,
  disabled,
  onChange,
}: TextAreaFieldProps) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-[#d1d5db] mb-2">{label}</span>
      <textarea
        name={name}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        rows={3}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-none rounded-xl border border-[rgba(168,85,247,0.22)] bg-[rgba(10,10,15,0.72)] px-4 py-3 text-[#f0f0f5] placeholder:text-[#6b7280] outline-none transition-all focus:border-[rgba(6,182,212,0.55)] focus:shadow-[0_0_18px_rgba(6,182,212,0.18)] disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}
