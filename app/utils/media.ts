type Loc = "en" | "fr";

export function locField<T extends Record<string, any>>(field: T | string | undefined, locale: string) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return (field as any)[locale] ?? (field as any).en ?? "";
}

export function srcset(sources: Record<string, string> | undefined) {
  if (!sources) return "";
  return Object.entries(sources)
    .map(([w, url]) => `${url} ${w}w`)
    .sort((a, b) => parseInt(a.split(" ")[1]) - parseInt(b.split(" ")[1]))
    .join(", ");
}
