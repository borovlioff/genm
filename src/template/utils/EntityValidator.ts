import type { Entity } from "../../types/Entity";
import { template } from "../../utils/template";


export function generateValidator(entity: Entity): string {
    const attrs = entity.attributes.map( attr => `${attr.name}: {
        required: ${attr.required || false},
        unique: ${attr.unique || false},
        index: ${attr.index || false},
        minLength: ${attr.minLength || 0},
        maxLength: ${attr.maxLength || 255},
        min: ${attr.min || false},
        max: ${attr.max || false},
        pattern: ${attr.pattern || false},
        }`);


    return template(
        `function isNullOrWhitespace(value: string): boolean {return value == null || value.trim().length === 0;}`,
        `const shema ={`,attrs.join(',\n'), "}",
        `export function validate(entity: ${entity.name}): void {`,
        `    Object.keys(entity).forEach(key => {`,
        `        if(!shema[key]) {`,
        `            throw new Error(\`Unknown attribute \${key}\`);`,
        `        }`,
        `        const attr = entity[key];`,
        `        const rule = shema[key];`,
        `        if(attr >= rule.min) {`,
        `            throw new Error(\`Attribute \${key} must be at least \${rule.min}\`);`,
        `        }`,
        `        if(attr <= rule.max) {`,
        `            throw new Error(\`Attribute \${key} must be at most \${rule.max}\`);`,
        `        }`,
        `        if(attr && attr.length < rule.minLength) {`,
        `            throw new Error(\`Attribute \${key} must be at least \${rule.minLength} characters long\`);`,
        `        }`,
        `        if(attr && attr.length > rule.maxLength) {`,
        `            throw new Error(\`Attribute \${key} must be at most \${rule.maxLength} characters long\`);`,
        `        }`,
        `        if(attr && !rule.pattern.test(attr)) {    `,
        `            throw new Error(\`Attribute \${key} must match pattern \${rule.pattern}\`);`,
        `        }`,
        `        if(rule.required && isNullOrWhitespace(attr)) {`,
        `            throw new Error(\`Attribute \${key} is required\`);`,
        `        }`,
        `    });`,
        `}`,
       
    ) 
}

 