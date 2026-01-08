export interface Attribute extends IConstraints {
  name: string;
  type: string;
}

export interface IConstraints {
  required?: boolean;
  unique?: boolean;
  index?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
}

export const Constraints: IConstraints = {
  required: false,
  unique: false,
  index: false,
  minLength: undefined,
  maxLength: undefined,
  min: undefined,
  max: undefined,
  pattern: undefined,
};