export function buildFigmaUrl(figmaValue: string, baseUrl: string): string {
  const trimmed = figmaValue.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `${baseUrl}${trimmed.replace(/^\/+/, "")}`;
}
