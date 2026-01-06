/**
 * Generic localStorage wrapper class for type-safe storage operations
 * @template T The data type to store
 */
class LocalStorage<T> {
  private readonly key: string;

  constructor(key: string) {
    this.key = key;
  }

  /**
   * Get stored data from localStorage
   * @returns The stored data or null if not found/invalid
   */
  get(): T | null {
    try {
      const stored = localStorage.getItem(this.key);
      if (!stored) {
        return null;
      }

      return JSON.parse(stored) as T;
    } catch {
      return null;
    }
  }

  /**
   * Set data in localStorage
   * @param data The data to store
   */
  set(data: T): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to set localStorage key "${this.key}":`, error);
    }
  }

  /**
   * Check if a key exists in localStorage
   * @returns true if the key exists and contains valid data
   */
  exists(): boolean {
    return localStorage.getItem(this.key) !== null;
  }

  /**
   * Clear the stored data
   */
  clear(): void {
    localStorage.removeItem(this.key);
  }
}

export { LocalStorage };
