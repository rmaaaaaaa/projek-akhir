"use client";

interface FilterCheckboxProps {
  id: string;
  label: string;
  count?: number;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function FilterCheckbox({
  id,
  label,
  count,
  checked = false,
  onChange,
}: FilterCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-center justify-between py-1.5 cursor-pointer group"
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          className="w-4 h-4 border-gray-300 rounded text-black focus:ring-black focus:ring-offset-0"
        />
        <span className="text-sm text-gray-700 group-hover:text-black transition-colors">
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400">{count}</span>
      )}
    </label>
  );
}
