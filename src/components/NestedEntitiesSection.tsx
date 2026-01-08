import React from "react";
import type { NestedEntity, RelationType } from "../types/Entity";
import { NestedEntityBlock } from "./NestedEntityEditor";
import Button from "../shared/ui/Button/Button";
import type { Attribute } from "../types/Attribute";

interface NestedEntitiesSectionProps {
  nestedEntities: NestedEntity[];
  avilableTypes: string[];
  addNestedEntity: (entity: NestedEntity) => void;
  updateNestedEntityName: (entityIndex: number, name: string) => void;
  updateNestedEntitiesRelationType: (entityIndex: number, relationType: RelationType) => void;
  removeNestedEntity: (index: number) => void;
  addNestedEntityAttribute: (entityIndex: number, attribute: Attribute) => void;
  removeNestedEntityAttribute: (entityIndex: number, attrIndex: number) => void;
  updateNestedEntityAttribute: (entityIndex: number, attrIndex: number, updates: Partial<Attribute>) => void;
}

export const NestedEntitiesSection: React.FC<NestedEntitiesSectionProps> = ({
  nestedEntities,
  avilableTypes,
  addNestedEntity,
  updateNestedEntityName,
  updateNestedEntitiesRelationType,
  removeNestedEntity,
  addNestedEntityAttribute,
  removeNestedEntityAttribute,
  updateNestedEntityAttribute,  
}) => {
 
  const handleAddNestedEntity =()=>{
    addNestedEntity({ name: `Entity${nestedEntities.length + 1}`, attributes: [], relationType: "one-to-many" });
  }

  const handleUpdateNestedEntityName = (index: number, name: string) => {
    updateNestedEntityName(index, name);
  }

  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">
        Nested entities
      </h2>
      <Button
        onClick={handleAddNestedEntity}
        icon="➕"
        text="Add nested entity"
        className="mb-3 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition flex items-center gap-1"
      />
      {nestedEntities.map((nested, nIndex) => (
        <NestedEntityBlock
          key={nIndex}
          entity={nested}
          availableTypes={avilableTypes}
          className="bg-gray-100 p-2 rounded-md"
          onUpdateName={(name) => handleUpdateNestedEntityName(nIndex, name)}
          onUpdateRelationType={(relationType) => updateNestedEntitiesRelationType(nIndex, relationType)}
          onRemoveEntity={() => removeNestedEntity(nIndex)}
          onAddAttribute={() => addNestedEntityAttribute(nIndex, { name: `field${nested.attributes.length + 1}`, type: "string" })}
          onRemoveAttribute={(attrIndex) => removeNestedEntityAttribute(nIndex, attrIndex)}
          onUpdateAttribute={(attrIndex, updates) => updateNestedEntityAttribute(nIndex, attrIndex, updates)}
        />
      ))}
    </section>
  );
};

export default NestedEntitiesSection;