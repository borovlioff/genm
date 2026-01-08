export const saveData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const loadData = (key: string, defaultValue: any = {}) => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
};

export const clearData = (key: string) => {
  localStorage.removeItem(key);
};
