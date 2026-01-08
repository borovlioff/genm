import type { IIMPORTS } from "../../utils/IMPORTS";
import { template } from "../../utils/template";

interface generateInMemoryAdapterParams {
    entity: IIMPORTS['Entity'];
    entityRepositoryPort: IIMPORTS['EntityRepositoryPort'];
    idGenerator: IIMPORTS['IDGenerate'];
}

export function generateInMemoryAdapter(prop:generateInMemoryAdapterParams): string {
    const {  module :{ EntityName, EntityIDName, NewEntityName }, path: EntityRepositoryPath } = prop.entity;
    const { module: idGenerator , path: IDGeneratePath } = prop.idGenerator;
    const { module: { EntityGetAllParamsName }, path: EntityRepositoryPortPath } = prop.entityRepositoryPort;
    const nameLowerCase = EntityName.toLowerCase();

    return template(
        `import type { ${EntityName}, ${EntityIDName} from "${EntityRepositoryPath}";`,
        `import { ${idGenerator} } from "${IDGeneratePath}";`,
        `import type { ${EntityGetAllParamsName} } from "${EntityRepositoryPortPath}";\n`,

        `export class InMemory${EntityName}Repository {`,
        `    private storage: Map<${EntityIDName}, ${EntityName}> = new Map();\n`,

        `async getAll(params: ${EntityGetAllParamsName}): Promise<${EntityName}[]> {`,
        `    return Array.from(this.storage.values()).slice(params.offset, params.offset + params.limit);`,
        `}\n`,

        `async getById(id: ${EntityIDName}): Promise<${EntityName} | null> {`,
        `    const item = this.storage.get(id);`,
        `    return item || null;`,
        `}\n`,

        `async add(${nameLowerCase}: ${NewEntityName}): Promise<${EntityName}> {`,
        `    let id;`,
        `    `,
        `    id = IdGenerator.generate();`,
        `    const newItem = { id, ...${nameLowerCase} };`,
        `    this.storage.set(id, newItem);`,
        `    return newItem;`,
        `}\n`,

        `async update(${nameLowerCase}: ${EntityName}): Promise<${EntityName} | null> {`,
        `    if (!this.storage.has(${nameLowerCase}.id)) return null;`,
        `    this.storage.set(${nameLowerCase}.id, ${nameLowerCase});`,
        `    return ${nameLowerCase};`,
        `}\n`,
        
        `async delete(id: ${EntityIDName}): Promise<boolean> {`,
        `    return this.storage.delete(id);`,
        `}`,
        `}`,
    )
    
}