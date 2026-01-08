
export interface IIMPORTS {
    Entity: {
        module: {
            EntityName: string;
            NewEntityName: string;
            EntityIDName: string;
        },
        path: string;
    }
    EntityUseCases: {
        module: {
            getAll: string;
            getById: string;
            add: string;
            update: string;
            delete: string;
        },
        path: string;
    }
    EntityRepositoryPort: {
        module: {
            EntityRepositoryName: string;
            EntityGetAllParamsName: string;
        },
        path: string;
    }
    APIPort: {
        module: string;
        path: string;
    }
    ConfigPort: {
        module: string;
        path: string;
    }
    LoggerPort: {
        module: string;
        path: string;
    }
    MessageBrokerPort: {
        module: string;
        path: string;
    }
    EntitySpec: {
        path: string
    }
    IDGenerate: {
        module: string;
        path: string,
    }
    EntityValidator: {
        module: string;
        path: string,
    }
    NestedEntities: {
        module: {
            Name: string;
            IDName: string;
        },
        path: string,
    }[]
}

export function IMPORTS(entityName: string, nestedEntitieName: string[]):IIMPORTS {


    const PATH = {
        domain: './domain',
        _utils: './utils',
        _migrations: './migrations',
        config: './config',
        adapeters: './adapters',
        entity: (name: string) => `${PATH.domain}/${name}.entity.ts`,
        usecases: (name: string) => `${PATH.domain}/${name}.usecases.ts`,
        spec: (name: string) => `${PATH.domain}/${name}.spec.ts`,
        port: (name: string) => `./port/${name}.ts`,
        repository: (name: string) => `${PATH.adapeters}/${name}.repository.ts`,
        api: (name: string) => `${PATH.adapeters}/${name}.api.ts`,
        utils: (name: string) => `${PATH._utils}/${name}.ts`,
        migration: (name: string) => `${PATH._migrations}/${name}.ts`,
    }


    const EntityName = entityName
    const EntityModules = {
        EntityName: EntityName,
        EntityIDName: `${EntityName}Id`,
        NewEntityName: `New${EntityName}`,
        EntityGetAllParamsName: `GetAll${EntityName}sParams`,
        EntityUseCasesName: {
            getAll: `${EntityName}GetAll`,
            getById: `${EntityName}GetById`,
            add: `${EntityName}Add`,
            update: `${EntityName}Update`,
            delete: `${EntityName}Delete`,
        },
    }


    return {
        Entity: {
            module: {
                EntityName,
                NewEntityName: `${EntityName}New`,
                EntityIDName: `${EntityName}Id`,
            }, path: PATH.entity(EntityModules.EntityName)
        },
        EntityUseCases: {
            module: {
                getAll: `${EntityName}GetAll`,
                getById: `${EntityName}GetById`,
                add: `${EntityName}Add`,
                update: `${EntityName}Update`,
                delete: `${EntityName}Delete`,
            }, path: PATH.usecases(EntityName)
        },
        EntityRepositoryPort: {
            module: {
                EntityRepositoryName: `${EntityName}Repository`,
                EntityGetAllParamsName: `${EntityName}GetAllParams`,
            }, path: PATH.repository(EntityName)
        },
        APIPort: { module: `Api.api`, path: PATH.port("Api") },
        ConfigPort: { module: `Config`, path: PATH.port("Config") },
        LoggerPort: { module: `Logger`, path: PATH.port("Logger") },
        MessageBrokerPort: { module: `MessageBroker`, path: PATH.port("MessageBroker") },
        EntitySpec: { path: PATH.spec(EntityName) },
        IDGenerate: { module: 'idGenerator', path: PATH.utils('idGenerator') },
        EntityValidator: { module: 'validate', path: PATH.utils('validate') },
        NestedEntities: nestedEntitieName.map(name => {
            return {
                module: { Name: name, IDName: `${name}Id` },
                path: PATH.entity(name)
            }
        }),
    }
}