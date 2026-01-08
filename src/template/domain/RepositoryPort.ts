import type { Entity } from "../../types/Entity";

export function generatePorts(entity: Entity): string {
    const { name: entityName } = entity;
    const entityIdType = `${entityName}Id`;
    const newEntityName = `New${entityName}`;

    return `
    import { ${entityName}, ${newEntityName}, ${entityIdType} } from "./${entityName}.entity";

    export interface GetAll${entityName}sParams {
        limit: number;
        offset: number;
    }
    
     export interface ${entityName}Repository {
        getAll(params: GetAll${entityName}sParams): Promise<${entityName}[]>;
        getById(id: ${entityIdType}): Promise<${entityName} | null>;
        add(entity: ${newEntityName}): Promise<${entityName}>;
        update(entity: ${entityName}): Promise<${entityName} | null>;
        delete(id: ${entityIdType}): Promise<boolean>;
    }
`
}