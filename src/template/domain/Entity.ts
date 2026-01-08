import type { Entity, NestedEntity } from "../../types/Entity";


export function generateEntity(mainEntity: Entity, NestedEntities: NestedEntity[]): string {
    const { name: entityName } = mainEntity;
    const entityIdType = `${entityName}Id`;
    const newEntityName = `New${entityName}`;
    const nestedEntities = NestedEntities.map(e => `import { ${e.name} } from "./${e.name}";`);

    return `
    ${nestedEntities.join('\n')}
    export type ${entityIdType} = string | number;

    export interface ${entityName} {
        id: ${entityIdType};
        ${mainEntity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(';\n        ')}
    }

    export interface ${newEntityName} {
        ${mainEntity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(';\n        ')}
    }
    `
}