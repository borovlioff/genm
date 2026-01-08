import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  sizeInput?: 'sm' | 'md' | 'lg';
}

const SizesStyles = {
  sm: 'px-2 py-1 text-sm',
  md: 'px-3 py-2 text-md',
  lg: 'px-4 py-2 text-lg',
}

const Style = clsx(
    "block w-full border rounded-md",
)

export const MaterialInput: React.FC<InputProps> = ({ label, className, sizeInput = 'md', ...props }) => {
  return (
    <div className="relative">
    <label className="absolute -top-2 left-2 text-xs bg-white text-gray-500 rounded-xl px-0.5">
      {label}
    </label>
      <input type={props.type || 'text'} className={clsx(Style,SizesStyles[sizeInput],className)}  {...props} />
  </div>
  );
};
    
export default MaterialInput;