import clsx from 'clsx';
import React from 'react';

interface CheckboxTextProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  icon?: React.ReactNode | string;
  onChange: (checked: boolean) => void;
  checkedStyle?: string;
  uncheckedStyle?: string;
}

const CheckboxTextStyles = clsx(
  'flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-colors duration-300',
)

const CheckedStyles = {
    checked:'bg-blue-500 text-white',
    unchecked:'bg-gray-100 hover:bg-gray-200'
  }

export const CheckboxText: React.FC<CheckboxTextProps> = (props) => {  
  const { label, icon, onChange, checkedStyle=CheckedStyles.checked, uncheckedStyle=CheckedStyles.unchecked, className, checked, title } = props;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  }

  return (
    <label title={title}
      className={clsx(CheckboxTextStyles, className , checked ? checkedStyle : uncheckedStyle)}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        onClick={(e) => e.stopPropagation()}
        className="hidden"
      />
      <span className="select-none">
        {icon && <span className="text-sm">{icon}</span>}
        {label && <span className="text-sm">{label}</span>}
        
      </span>
    </label>
  );
};