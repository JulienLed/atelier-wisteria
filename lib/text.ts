export function splitOnEmphasis(title: string, emphasis: string): [string, string] {
  const index = title.indexOf(emphasis);
  if (index === -1) return [title, ""];
  return [title.slice(0, index), title.slice(index + emphasis.length)];
}
