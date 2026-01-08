import { memo } from 'react';
import type { Entity , NestedEntity } from '../types/Entity';
import { ButtonAdd } from '../shared/ui/Button/ButtonAdd';
import { EntityAttributeEditor } from './EntityAttributeEditor';
import Input from '../shared/ui/Input/Input';
import type { Attribute } from '../types/Attribute';

export type EntityType = Entity | NestedEntity;

export interface EntityEditorProps<T extends EntityType> {
  entity: T;
  availableTypes: string[];
  onAddAttribute: (attribute: Attribute) => void;
  onUpdateAttribute: (attrIndex: number, updates: Partial<Attribute>) => void;
  onRemoveAttribute: (attrIndex: number) => void;
  onUpdateName: (name: string) => void;
  children?: React.ReactNode;
}

export const EntityEditor = memo(
  <T extends EntityType>({
    entity,
    availableTypes,
    onAddAttribute,
    onRemoveAttribute,
    onUpdateAttribute,
    onUpdateName,
    children,
  }: EntityEditorProps<T>) => {

    const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
      onUpdateName(e.target.value);
    }

    const handleAddAttribute = () => {
      onAddAttribute({ name: `field${entity.attributes.length + 1}`, type: "string" });
    }

    return (
      <div className="p-2.5 rounded-md mb-3">
        <div className="grid grid-cols-[3fr_1fr] gap-4 mb-2">
          <Input
            label="Entity name"
            value={entity.name}
            onChange={handleChangeName}
            className="w-full"
            sizeInput="sm"
          />
        </div>
        <div className="text-sm text-gray-600 mb-4">Attributes</div>
        {entity.attributes.map((attr, ai) => (
          <EntityAttributeEditor
            key={ai}
            attribute={attr}
            availableTypes={availableTypes}
            onRemoveAttribute={() => onRemoveAttribute(ai)}
            onChangeAttribute={(attr)=> onUpdateAttribute(ai, attr)}
          />
        ))}
        {children}
        <ButtonAdd
          text="Add Attribute"
          onClick={handleAddAttribute}
          className="mt-2"
        />
      </div>
    );
  }
);