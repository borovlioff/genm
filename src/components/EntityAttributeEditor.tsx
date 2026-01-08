import ButtonRemove from "../shared/ui/Button/ButtonRemove";
import Input from "../shared/ui/Input/Input";
import type { Attribute } from "../types/Attribute";
import { ControlContraints } from "./ControlContraints";



interface EntityAttributeEditorProps {
  attribute: Attribute;
  availableTypes: string[];
  onRemoveAttribute: () => void;
  onChangeAttribute: (updatedAttr: Attribute) => void;
}

export const EntityAttributeEditor: React.FC<EntityAttributeEditorProps> = ({ attribute, availableTypes, onChangeAttribute, onRemoveAttribute }) => (
  
  <div className="pb-4">
    <div  className="flex mb-4 align-middle gap-1">
    <Input label="Name attribute" value={attribute.name} onChange={(e) => onChangeAttribute({ ...attribute, name: e.target.value })} className="w-full" sizeInput="sm" />
    <select
      value={attribute.type}
      onChange={(e) => onChangeAttribute({ ...attribute, type: e.target.value })}
      className="px-2 py-1 border rounded"
    >
      {availableTypes.map((t) => (
        <option key={t} value={t}>
          {t}
        </option>
      ))}
    </select>
    <ButtonRemove onClick={onRemoveAttribute} />
    </div>
    <ControlContraints attr={attribute} onChange={(updates) => onChangeAttribute({ ...attribute, ...updates })} />

  </div>
);

export default EntityAttributeEditor;