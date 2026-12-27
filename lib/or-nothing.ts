/** Loads a list. If that fails it writes the reason to the log and gives an empty list, so the page around it still works. */
export async function orNothing<T>(what: string, load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (error) {
    console.error(`Could not load ${what}:`, error);
    return [];
  }
}
