export interface Table<T = any> {
  key: keyof T | string;
  label: string;
}
