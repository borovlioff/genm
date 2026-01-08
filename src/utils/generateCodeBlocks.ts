import { generateEntity, generateNestedEntity, generatePorts, generateUnitTest, generateUseCases } from "../template/domain";
import { idGenerator } from "../template/utils/IDGenerator";
import { generateInMemoryAdapter } from "../template/adapters/InMemory.repository";
import { generateValidator } from "../template/utils/EntityValidator";
import { generateExpressApi } from "../template/adapters/Express.api";
import type { Entity, NestedEntity } from "../types/Entity";
import type { CodeBlock } from "../types/CodeBlock";
import type { DatabaseAdapters, LoggerAdapters, MqAdapters, RestAPIAdapters, RpcAdapters } from "./adapters";
import { generateConfig } from "../template/config/generateConfig";
import { IMPORTS } from "../utils/IMPORTS";


interface generateCodeBlocksParams {
  mainEntity: Entity;
  nestedEntities: NestedEntity[];
  databaseAdapters: DatabaseAdapters;
  restAPIAdapters: RestAPIAdapters;
  rpcAdapters: RpcAdapters;
  mqAdapters: MqAdapters;
  loggerAdapters: LoggerAdapters;

}

export const generateCodeBlocks = (params: generateCodeBlocksParams): CodeBlock[] => {
  const { mainEntity, nestedEntities, databaseAdapters, restAPIAdapters, rpcAdapters, mqAdapters, loggerAdapters } = params;


const {
  Entity,
  EntityUseCases,
  EntityRepositoryPort,
  APIPort,
  ConfigPort,
  LoggerPort,
  MessageBrokerPort,
  EntitySpec,
  IDGenerate,
  EntityValidator,
  NestedEntities,
} = IMPORTS(mainEntity.name, nestedEntities.map(n => n.name));




  const blocks = [];

  blocks.push({
    title: `domain/${mainEntity.name}.entity.ts`,
    code: generateEntity(mainEntity, nestedEntities),
    ext: 'typescript'
  });

  blocks.push({
    title: `domain/${mainEntity.name}.usecases.ts`,
    code: generateUseCases(mainEntity),
    ext: 'typescript'
  });

  blocks.push({
    title: `domain/${mainEntity.name}Repository.ts`,
    code: generatePorts(mainEntity),
    ext: 'typescript'
  });

  blocks.push({
    title: `domain/${mainEntity.name}.test.ts`,
    code: generateUnitTest(mainEntity),
    ext: 'typescript'
  });

  nestedEntities.forEach(n => {
    blocks.push({
      title: `domain/entities/${n.name}.entity.ts`,
      code: generateNestedEntity(n),
      ext: 'typescript'
    })
  })

  blocks.push({
    title: "utils/idGenerator.ts",
    code: idGenerator(),
    ext: 'typescript'
  })

  blocks.push({
    title: "utils/validate.ts",
    code: generateValidator(mainEntity),
    ext: 'typescript'
  })

  blocks.push({
    title: "config/Config.ts",
    code: generateConfig(),
    ext: 'typescript'
  })


  if (databaseAdapters.InMemory) {
    blocks.push({
      title: `adapters/InMemory${mainEntity.name}.repository.ts`,
      code: generateInMemoryAdapter({ entity: Entity, entityRepositoryPort: EntityRepositoryPort, idGenerator: IDGenerate }),
      ext: 'typescript'
    })
  }

  // if (restAPIAdapters.express) {
  //   blocks.push({
  //     title: `adapters/Express.api.ts`,
  //     code: generateExpressApi({
  //       Entity: mainEntity, EntityName, EntityUseCasesName: {
  //         getAll: EntityUseCasesName.getAll,
  //         getById: EntityUseCasesName.getById,
  //         add: EntityUseCasesName.add,
  //         update: EntityUseCasesName.update,
  //         delete: EntityUseCasesName.delete
  //       }
  //     }),
  //     ext: 'typescript'
  //   })
  // }

  return blocks;
};
