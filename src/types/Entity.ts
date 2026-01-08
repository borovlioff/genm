import type { Attribute } from "./Attribute";


export type RelationType = 'one-to-one' | 'one-to-many' | 'many-to-many';

export const RelationType = {
  oneToOne: 'one-to-one',
  oneToMany: 'one-to-many',
  manyToMany: 'many-to-many',
}

export interface Entity {
  name: string;
  attributes: Attribute[];
}

export interface NestedEntity extends Entity {
  relationType: RelationType;
}