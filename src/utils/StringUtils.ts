export function idToString<
  T extends { id: string; name: string; colour?: string | null }
>(
  id: string,
  values: T[]
): { name: string; colour?: string | null } | undefined {
  const item = values.find((item) => item.id === id);

  // If the item exists, return an object with name and optional colour for stages
  return item ? { name: item.name, colour: item.colour ?? null } : undefined;
}

export function CapitaliseFirstLetter(str: string | undefined | null): string {
  if (!str) return str ?? "";

  return str.charAt(0).toUpperCase() + str.slice(1);
}
