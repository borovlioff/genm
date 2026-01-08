import type { Entity } from "../../types/Entity";


export function generateUseCases(entity: Entity): string {
    const { name: entityName } = entity;
    const entityIdType = `${entityName}Id`;
    const newEntityName = `New${entityName}`;

    return `
    import { ${entityName}, ${newEntityName}, ${entityIdType} } from "./${entityName}";

    export class GetAll${entityName}s {
        constructor(private readonly repository: ${entityName}Repository) {}
        async execute(params: GetAll${entityName}sParams): Promise<${entityName}[]> {
            return this.repository.getAll(params);
        }
    }
    
     export class Get${entityName}ById {
        constructor(private readonly repository: ${entityName}Repository) {}
        async execute(id: ${entityIdType}): Promise<${entityName} | null> {
            return this.repository.getById(id);
        }
    }
     
      export class Add${entityName} {
        constructor(private readonly repository: ${entityName}Repository) {}
        async execute(newEntity: ${newEntityName}): Promise<${entityName}> {
            return this.repository.add(newEntity);
        }
    }
      
       export class Update${entityName} {
        constructor(private readonly repository: ${entityName}Repository) {}
        async execute(entity: ${entityName}): Promise<${entityName} | null> {
            const existing = await this.repository.getById(entity.id);
            if (!existing) return null;
            return this.repository.update(entity);
        }
    }
       
         export class Delete${entityName} {
        constructor(private readonly repository: ${entityName}Repository) {}
        async execute(id: ${entityIdType}): Promise<boolean> {
            return this.repository.delete(id);
        }
    }
`
}