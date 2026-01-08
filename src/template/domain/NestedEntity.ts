import type { NestedEntity } from "../../types/Entity";

export function generateNestedEntity(entity: NestedEntity): string {
    const { name: entityName } = entity;
    const entityIdType = `${entityName}Id`;
    const newEntityName = `New${entityName}`;

    return `
    export type ${entityIdType} = string | number;

    export interface ${entityName} {
        id: ${entityIdType};
        ${entity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(';\n        ')}
    }

    export interface ${newEntityName} {
        ${entity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(';\n        ')}
    }
    `
}