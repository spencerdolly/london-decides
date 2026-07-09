/* Surname for compare-table headers — ignores quoted nicknames ('Kumar "Harry"'). */
export function surnameOf(name: string): string {
  const tokens = name
    .trim()
    .split(/\s+/)
    .filter((t) => !/^["'“”(].*["'“”)]$/.test(t));
  return tokens.slice(-1)[0] ?? name;
}
