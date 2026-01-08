
export interface SelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Record<string, string>;
}


const SelectStyles = 'flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-colors duration-300';

export const Select: React.FC<SelectProps> = ({ label, value, onChange, options }) => {
  return (
    <label className={SelectStyles}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="p-1 border rounded"
      >
        <option value="">{label}</option>
        {Object.keys(options).map((key) => (
          <option key={key} value={key}>
            {options[key]}
          </option>
        ))}
      </select>
    </label>
  );
};