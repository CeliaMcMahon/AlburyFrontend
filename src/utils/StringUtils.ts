export function idToString<T extends { id: string; name: string }>(
  id: string,
  values: T[]
): string | undefined {
  const item = values.find((item) => item.id === id);

  return item ? item.name : undefined;
}
