type CodeValue = 
  | string 
  | number 
  | null 
  | undefined 
  | boolean 
  | { [key: string]: any } 
  | CodeValue[];


export function template(...args: CodeValue[]): string {
  const result: string[] = [];

  args.forEach((arg) => {
    if (!arg) return;

    if (typeof arg === 'string' || typeof arg === 'number') {
      result.push(String(arg));
    } else if (Array.isArray(arg)) {
      const inner = template(...arg);
      if (inner) result.push(inner);
    } else if (typeof arg === 'object') {
      Object.entries(arg).forEach(([key, value]) => {
        if (value) result.push(key);
      });
    }
  });

  // Используем '\n' для переноса строк
  return result.join('\n');
}