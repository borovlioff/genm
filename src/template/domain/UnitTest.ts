import type { Entity } from "../../types/Entity";


export function generateUnitTest(entity: Entity): string {
    const { name: entityName } = entity;
    const entityIdType = `${entityName}Id`;
    const newEntityName = `New${entityName}`;

    return `
    import { ${entityName}, ${newEntityName}, ${entityIdType} } from './${entityName}.entity';
    import { GetAll${entityName}s, Get${entityName}ById, Add${entityName}, Update${entityName}, Delete${entityName} } from './${entityName}.usecases';
    import { describe, it, expect, beforeEach } from '@jest/globals';

    describe('${entityName} Use Cases', () => {
        let repository: jest.Mocked<${entityName}Repository>;
        let getAllUseCase: GetAll${entityName}s;
        let getByIdUseCase: Get${entityName}ById;
        let addUseCase: Add${entityName};
        let updateUseCase: Update${entityName};
        let deleteUseCase: Delete${entityName};

        const mockId: ${entityIdType} = '123e4567-e89b-12d3-a456-426614174000' as ${entityIdType};
        const mock${entityName}: ${entityName} = {
            id: mockId,
            ${entity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(',\n            ')}
        };    

        const mockNew${entityName}: ${newEntityName} = {
            ${entity.attributes.map(attr => attr.name + ': ' + (attr.type) + (attr.required ? '' : ' | null')).join(',\n            ')}
        };

        beforeEach(() => {
            repository = {
                getAll: jest.fn(),
                getById: jest.fn(),
                add: jest.fn(),
                update: jest.fn(),
                delete: jest.fn(),
            } as unknown as jest.Mocked<${entityName}Repository>;
            getAllUseCase = new GetAll${entityName}s(repository);
            getByIdUseCase = new Get${entityName}ById(repository);
            addUseCase = new Add${entityName}(repository);
            updateUseCase = new Update${entityName}(repository);
            deleteUseCase = new Delete${entityName}(repository);
        });

        describe('GetAll${entityName}s', () => {
            it('should return all ${entityName.toLowerCase()}s', async () => {
                const items = [mock${entityName}];
                repository.getAll.mockResolvedValue(items);
                const result = await getAllUseCase.execute({ limit: 10, offset: 0 });
                expect(result).toEqual(items);
                expect(repository.getAll).toHaveBeenCalledTimes(1);
            });
        });
    
         describe('Get${entityName}ById', () => {
            it('should return ${entityName.toLowerCase()} by id', async () => {
                repository.getById.mockResolvedValue(mock${entityName});
                const result = await getByIdUseCase.execute(mockId);
                expect(result).toEqual(mock${entityName});
                expect(repository.getById).toHaveBeenCalledWith(mockId);
            });
            it('should return null if ${entityName.toLowerCase()} not found', async () => {
                repository.getById.mockResolvedValue(null);
                const result = await getByIdUseCase.execute(mockId);
                expect(result).toBeNull();
            });
        });
     
          describe('Add${entityName}', () => {
            it('should add a new ${entityName.toLowerCase()}', async () => {
                repository.add.mockResolvedValue(mock${entityName});
                const result = await addUseCase.execute(mockNew${entityName});
                expect(result).toEqual(mock${entityName});
                expect(repository.add).toHaveBeenCalledWith(mockNew${entityName});
            });
        });
      
           describe('Update${entityName}', () => {
            it('should update existing ${entityName.toLowerCase()}', async () => {
                repository.getById.mockResolvedValue(mock${entityName});
                repository.update.mockResolvedValue(mock${entityName});
                const result = await updateUseCase.execute(mock${entityName});
                expect(result).toEqual(mock${entityName});
                expect(repository.update).toHaveBeenCalledWith(mock${entityName});
            });
            it('should return null if ${entityName.toLowerCase()} to update does not exist', async () => {
                repository.getById.mockResolvedValue(null);
                const result = await updateUseCase.execute(mock${entityName});
                expect(result).toBeNull();
                expect(repository.update).not.toHaveBeenCalled();
            });
        });
       
             describe('Delete${entityName}', () => {
            it('should delete ${entityName.toLowerCase()} by id', async () => {
                repository.delete.mockResolvedValue(true);
                const result = await deleteUseCase.execute(mockId);
                expect(result).toBe(true);
                expect(repository.delete).toHaveBeenCalledWith(mockId);
            });
        });
    });
`
}
