import { memo } from 'react';
import { CheckboxText } from './CheckboxText';

interface CheckboxTextListProps {
  title: string;
  items: Record<string, boolean>;
  onChange: (key: string, value: boolean) => void;
}

export const CheckboxTextList = memo(({ title, items, onChange }: CheckboxTextListProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <h3 className="w-full text-lg font-medium">{title}</h3>
      {Object.keys(items).map((key) => (
        <CheckboxText
          key={key}
          label={key}
          checked={items[key]}
          onChange={(checked) => onChange(key, checked)}
        />
      ))}
    </div>
  );
});
