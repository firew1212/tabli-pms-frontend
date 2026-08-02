import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Input({
  label,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1">

      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <input
        {...props}
        className="
          w-full
          rounded-lg
          border
          border-slate-300
          bg-white
          px-3
          py-2
          outline-none
          focus:border-blue-500
        "
      />

    </div>
  );
}