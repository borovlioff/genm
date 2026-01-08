import { useState, useCallback, useMemo } from 'react';
import type {
  Entity,
  NestedEntity,
  RelationType,
} from '../types/Entity';
import { DatabaseAdapters, RestAPIAdapters, RpcAdapters, MqAdapters, LoggerAdapters } from '../utils/adapters';
import type { Attribute } from '../types/Attribute';

export interface MicroserviceState {
  mainEntity: Entity;
  nestedEntities: NestedEntity[];
  databaseAdapters: DatabaseAdapters;
  restAPIAdapters: RestAPIAdapters;
  rpcAdapters: RpcAdapters;
  mqAdapters: MqAdapters;
  loggerAdapters: LoggerAdapters;
}

const defaultState: MicroserviceState = {
  mainEntity: { name: '', attributes: [] },
  nestedEntities: [],
  databaseAdapters: { ...DatabaseAdapters },
  restAPIAdapters: { ...RestAPIAdapters },
  rpcAdapters: { ...RpcAdapters },
  mqAdapters: { ...MqAdapters },
  loggerAdapters: { ...LoggerAdapters },
};

const STORAGE_KEY = 'microserviceData';

const loadState = (): MicroserviceState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultState;
    const parsed = JSON.parse(saved);

    if ('mainEntity' in parsed && 'nestedEntities' in parsed) {
      return parsed;
    }
    return defaultState;
  } catch {
    return defaultState;
  }
};

export const useMicroserviceState = () => {
  const [state, setState] = useState<MicroserviceState>(loadState);

  const saveState = (next: MicroserviceState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn('Failed to save state', e);
    }
  };

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  }, []);

  const updateMainEntity = useCallback((fn: (prev: Entity) => Entity) => {
    setState(prev => {
      const updated = fn(prev.mainEntity);
      const next = { ...prev, mainEntity: updated };
      saveState(next);
      return next;
    });
  }, []);

  const updateMainEntityName = useCallback((name: string) => {
    updateMainEntity(prev => ({ ...prev, name }));
  }, [updateMainEntity]);

  const addMainEntityAttribute = useCallback((attribute: Attribute) => {
    updateMainEntity(prev => ({
      ...prev,
      attributes: [...prev.attributes, attribute],
    }));
  }, [updateMainEntity]);

  const removeMainEntityAttribute = useCallback((attrIndex: number) => {
    updateMainEntity(prev => ({
      ...prev,
      attributes: prev.attributes.filter((_, i) => i !== attrIndex),
    }));
  }, [updateMainEntity]);

  const updateMainEntityAttribute = useCallback((attrIndex: number, updates: Partial<Attribute>) => {
    updateMainEntity(prev => ({
      ...prev,
      attributes: prev.attributes.map((attr, i) =>
        i === attrIndex ? { ...attr, ...updates } : attr
      ),
    }));
  }, [updateMainEntity]);

  // Available types

  const availableTypes = useMemo(() => [
    'string', 'number', 'boolean', 'Date',
    ...state.nestedEntities.map(e => e.name),
    'string[]', 'number[]', 'boolean[]', 'Date[]',
    ...state.nestedEntities.map(e => `${e.name}[]`),
  ], [state.nestedEntities]);


  // NESTED ENTITIES

  const addNestedEntity = useCallback((entity: NestedEntity) => {
    setState((prev) => {
      const next = { ...prev, nestedEntities: [...prev.nestedEntities, entity] };
      saveState(next);
      return next;
    });
  }, []);

  const updateNestedEntities = useCallback((fn: (prev: NestedEntity[]) => NestedEntity[]) => {
    setState(prev => {
      const updated = fn(prev.nestedEntities);
      const next = { ...prev, nestedEntities: updated };
      saveState(next);
      return next;
    });
  }, []);

  const updateNestedEntityName = useCallback((entityIndex: number, name: string) => {
    updateNestedEntities(prev =>
      prev.map((e, i) =>
        i === entityIndex
          ? { ...e, name }
          : e
      )
    );
  }, [updateNestedEntities]);

  const updateNestedEntitiesRelationType = useCallback((entityIndex: number, relationType: RelationType) => {
    updateNestedEntities(prev =>
      prev.map((e, i) =>
        i === entityIndex
          ? { ...e, relationType }
          : e
      )
    );
  }, [updateNestedEntities]);

  const removeNestedEntity = useCallback((index: number) => {
    setState((prev) => {
      const next = { ...prev, nestedEntities: prev.nestedEntities.filter((_, i) => i !== index) };
      saveState(next);
      return next;
    });
  }, []);



  const addNestedEntityAttribute = useCallback((entityIndex: number, attribute: Attribute) => {
    updateNestedEntities(prev =>
      prev.map((e, i) =>
        i === entityIndex
          ? { ...e, attributes: [...e.attributes, attribute] }
          : e
      )
    );
  }, [updateNestedEntities]);

  const removeNestedEntityAttribute = useCallback((entityIndex: number, attrIndex: number) => {
    updateNestedEntities(prev =>
      prev.map((e, i) =>
        i === entityIndex
          ? { ...e, attributes: e.attributes.filter((_, j) => j !== attrIndex) }
          : e
      )
    );
  }, [updateNestedEntities]);

  const updateNestedEntityAttribute = useCallback((entityIndex: number, attrIndex: number, updates: Partial<Attribute>) => {
    updateNestedEntities(prev =>
      prev.map((e, i) =>
        i === entityIndex
          ? {
            ...e,
            attributes: e.attributes.map((attr, j) =>
              j === attrIndex ? { ...attr, ...updates } : attr
            ),
          }
          : e
      )
    );
  }, [updateNestedEntities]);

  // ADAPTERS

  const updateDatabaseAdapter = useCallback(<K extends keyof DatabaseAdapters>(
    key: K,
    value: DatabaseAdapters[K]
  ): void => {
    setState(prev => ({ ...prev, databaseAdapters: { ...prev.databaseAdapters, [key]: value } }));
  }, []);
  const updateRestAPIAdapter = useCallback(<K extends keyof RestAPIAdapters>(
    key: K,
    value: RestAPIAdapters[K]
  ): void => {
    setState(prev => ({ ...prev, restAPIAdapters: { ...prev.restAPIAdapters, [key]: value } }));
  }, []);
  const updateRpcAdapter = useCallback(<K extends keyof RpcAdapters>(
    key: K,
    value: RpcAdapters[K]
  ): void => {
    setState(prev => ({ ...prev, rpcAdapters: { ...prev.rpcAdapters, [key]: value } }));
  }, []);
  const updateMqAdapter = useCallback(<K extends keyof MqAdapters>(
    key: K,
    value: MqAdapters[K]
  ): void => {
    setState(prev => ({ ...prev, mqAdapters: { ...prev.mqAdapters, [key]: value } }));
  }, []);
  const updateLoggerAdapter = useCallback(<K extends keyof LoggerAdapters>(
    key: K,
    value: LoggerAdapters[K]
  ): void => {
    setState(prev => ({ ...prev, loggerAdapters: { ...prev.loggerAdapters, [key]: value } }));
  }, []);

  return {
    state,
    updateMainEntity,
    updateMainEntityName,
    addMainEntityAttribute,
    removeMainEntityAttribute,
    updateMainEntityAttribute,
    addNestedEntity,
    updateNestedEntities,
    updateNestedEntityName,
    updateNestedEntitiesRelationType,
    removeNestedEntity,
    addNestedEntityAttribute,
    removeNestedEntityAttribute,
    updateNestedEntityAttribute,
    updateDatabaseAdapter,
    updateRestAPIAdapter,
    updateRpcAdapter,
    updateMqAdapter,
    updateLoggerAdapter,
    availableTypes,
    reset,
  };
};