
import React from 'react';
import type { Attribute } from '../types/Attribute';
import { CheckboxText } from '../shared/ui/Checkbox/CheckboxText';
import Input from '../shared/ui/Input/Input';


interface ControlConstraintsProps {
  attr: Attribute;
  onChange: (updates: Partial<Attribute>) => void;
}

export const ControlContraints: React.FC<ControlConstraintsProps> = ({ attr, onChange }) => {
  const isString = attr.type === 'string' || (attr.type.endsWith('[]') && attr.type !== 'boolean[]');
  const isNumber = ['number', 'number[]'].includes(attr.type);

  return (
    <div className="flex flex-wrap gap-1">
      <CheckboxText title="Required" label="🛑" checked={!!attr.required} onChange={(checked) => onChange({ required: checked })} checkedStyle="opacity-100" uncheckedStyle="opacity-50"/>
      <CheckboxText title="Unique" label="🔑" checked={!!attr.unique} onChange={(checked) => onChange({ unique: checked })} checkedStyle="opacity-100" uncheckedStyle="opacity-50"/>
      <CheckboxText title="Index" label="📈" checked={!!attr.index} onChange={(checked) => onChange({ index: checked })} checkedStyle="opacity-100" uncheckedStyle="opacity-50"/>
      {isString && (
        <>
          <Input label="minLen" value={attr.minLength ?? ''} onChange={(e) => onChange({ minLength: e.target.value ? Number(e.target.value) : undefined })} className="max-w-16 text-xs px-1 border rounded" sizeInput='sm'/>
          <Input label="maxLen" value={attr.maxLength ?? ''} onChange={(e) => onChange({ maxLength: e.target.value ? Number(e.target.value) : undefined })} className="max-w-16 text-xs px-1 border rounded" sizeInput='sm'/>
          <Input label="regex" value={attr.pattern ?? ''} onChange={(e) => onChange({ pattern: e.target.value || undefined })} className="max-w-20 text-xs px-1 border rounded" sizeInput='sm'/>
        </>
      )}

      {isNumber && (
        <>
          <Input type="number" label="min" value={attr.min ?? ''} onChange={(e) => onChange({ min: e.target.value ? Number(e.target.value) : undefined })} className="max-w-16 text-xs px-1 border rounded" sizeInput='sm'/>
          <Input type="number" label="max" value={attr.max ?? ''} onChange={(e) => onChange({ max: e.target.value ? Number(e.target.value) : undefined })} className="max-w-16 text-xs px-1 border rounded" sizeInput='sm'/>
        </>
      )}
    </div>
  );
};