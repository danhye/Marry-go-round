import { FileText } from 'lucide-react';

interface MemoAreaProps {
  value: string;
  onChange: (value: string) => void;
}

export function MemoArea({ value, onChange }: MemoAreaProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <FileText className="w-4 h-4 text-gray-400" />
        <label className="text-gray-300 text-sm">대화 메모</label>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="대화를 위한 메모를 작성해보세요"
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
        rows={3}
      />
    </div>
  );
}
