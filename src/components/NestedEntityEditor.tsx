import { EntityEditor, type EntityEditorProps } from "./EntityEditor";
import { RelationType, type NestedEntity } from "../types/Entity";
import { useState } from "react";
import ButtonRemove from "../shared/ui/Button/ButtonRemove";
import Button from "../shared/ui/Button/Button";
import { Select } from "../shared/ui/Select/Select";


type NestedEntityProps = EntityEditorProps<NestedEntity> & {
  className?: string;
  onRemoveEntity: () => void;
  onUpdateRelationType: ( relationType: RelationType) => void;
}

export const NestedEntityBlock: React.FC<NestedEntityProps> = (props) => {
  const { 
    entity,
    onUpdateName,
    onRemoveEntity, 
    availableTypes, 
    onAddAttribute,
    onUpdateAttribute, 
    onRemoveAttribute, 
    onUpdateRelationType, 
    className 
  } = props;
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  }

  const handleRelationTypeChange = (value: string) => {
    onUpdateRelationType(value as RelationType);
  }

  if (isOpen) {
    return (
      <div className="mb-2">
        <Button onClick={handleToggle} icon="▼" text={entity.name} size="sm" className="bg-blue-500 text-white"/>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex gap-4 mb-2">
        <Button onClick={handleToggle} icon="▶" text={entity.name} size="sm" className="bg-gray-200 "/>
        <ButtonRemove onClick={onRemoveEntity} />
      </div>
      <EntityEditor
        entity={entity}
        availableTypes={availableTypes}
        onAddAttribute={onAddAttribute}
        onRemoveAttribute={onRemoveAttribute}
        onUpdateAttribute={onUpdateAttribute}
        onUpdateName={onUpdateName}
        >
        <>
          <Select label="Type relation" value={entity.relationType} onChange={handleRelationTypeChange} options={RelationType} />
        </>
      </EntityEditor>
    </div>
  )
}