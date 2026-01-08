import { EntityEditor } from "./EntityEditor";
import type { Entity } from "../types/Entity";
import type { Attribute } from "../types/Attribute";

interface MainEntitySectionProps  {
  entity: Entity;
  availableTypes: string[]; 
  updateMainEntityName: (name: string) => void;
  addMainEntityAttribute: (attribute: Attribute) => void;
  removeMainEntityAttribute: (attrIndex: number) => void;
  updateMainEntityAttribute: (attrIndex: number, updates: Partial<Attribute>) => void;
}

export const MainEntitySection: React.FC<MainEntitySectionProps> = ({
  entity,
  availableTypes,
  updateMainEntityAttribute,
  updateMainEntityName,
  addMainEntityAttribute,
  removeMainEntityAttribute,
}) => {



  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Main entity</h2>
      <EntityEditor
        entity={entity}
        availableTypes={availableTypes}
        onAddAttribute={addMainEntityAttribute}
        onRemoveAttribute={removeMainEntityAttribute}
        onUpdateAttribute={updateMainEntityAttribute}
        onUpdateName={updateMainEntityName}
      />
    </section>
  );
};

export default MainEntitySection;