type TemplateFiles = {
  image_path: string | null;
  thumb_path: string | null;
  cover_path: string | null;
  is_active: boolean;
  is_premium: boolean;
};

/** A preview alias must never turn a protected original into a public file. */
export function publicTemplatePaths(templates: TemplateFiles[], thumbnails: (string | null)[], requested: string[]): string[] {
  const protectedPaths = new Set(templates.filter(t => t.is_premium).map(t => t.image_path).filter(Boolean));
  const allowed = new Set<string>();
  for (const t of templates) {
    if (!t.is_active) continue;
    for (const path of [t.thumb_path, t.cover_path, ...(!t.is_premium ? [t.image_path] : [])]) {
      if (path && !protectedPaths.has(path)) allowed.add(path);
    }
  }
  for (const path of thumbnails) if (path && !protectedPaths.has(path)) allowed.add(path);
  return [...new Set(requested)].filter(path => allowed.has(path));
}