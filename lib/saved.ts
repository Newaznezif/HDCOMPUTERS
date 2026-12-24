export function parseSaved(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === "string" && !!id))] : [];
  } catch { return []; }
}

export function toggleSaved(ids: string[], id: string): string[] {
  if (!id) return ids;
  return ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
}
