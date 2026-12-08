import { useState } from 'react';
import { ArrowDown, ArrowUp, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import type { Pack } from '@/lib/templates';
import { loadImage } from '@/hooks/useArtImage';
const imageTypes = ['image/png', 'image/jpeg', 'image/webp'];
export function validatePackImage(file: Pick<File, 'type' | 'size'>) { return !imageTypes.includes(file.type) ? 'Use PNG, JPG ou WEBP.' : file.size > 15 * 1024 * 1024 ? 'Cada estampa pode ter até 15 MB.' : null; }
async function thumb(file: File) {
 const url = URL.createObjectURL(file);
 try {
  const image = await loadImage(url);
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 480 / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Miniatura indisponível.');
  let quality = .72;
  while (true) {
   ctx.clearRect(0, 0, canvas.width, canvas.height);
   ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
   const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Não foi possível criar a miniatura.')), 'image/webp', quality));
   if (blob.size <= 50 * 1024) return blob;
   if (quality > .5) { quality -= .12; } else {
    if (canvas.width === 1 && canvas.height === 1) throw new Error('Não foi possível reduzir a miniatura.');
    canvas.width = Math.max(1, Math.floor(canvas.width * .8));
    canvas.height = Math.max(1, Math.floor(canvas.height * .8));
   }
  }
 } finally { URL.revokeObjectURL(url); }
}
export function PackFilesEditor({ pack }: { pack: Pack }) {
 const client = useQueryClient(); const [busy, setBusy] = useState(false); const [dragged, setDragged] = useState<string | null>(null);
 const refresh = () => client.invalidateQueries({ queryKey: ['templates'] });
 async function action(work: () => Promise<void>) { setBusy(true); try { await work(); await refresh(); toast.success('Arquivos atualizados.'); } catch (e) { toast.error(e instanceof Error ? e.message : 'Não foi possível salvar.'); } finally { setBusy(false); } }
 async function upload(files: File[]) { for (const file of files) { const error = validatePackImage(file); if (error) throw new Error(error); } await action(async () => {
  for (const [index, file] of files.entries()) {
   const id = crypto.randomUUID(); const ext = file.type.split('/')[1]; const original = `${pack.id}/${id}.${ext}`; const miniature = `${pack.id}/${id}.webp`;
   const preview = await thumb(file); const first = await supabase.storage.from('pack-files').upload(original, file, { contentType: file.type }); if (first.error) throw first.error;
   const second = await supabase.storage.from('templates').upload(miniature, preview, { contentType: 'image/webp' }); if (second.error) { await supabase.storage.from('pack-files').remove([original]); throw second.error; }
   const row = await supabase.from('template_images').insert({ template_id: pack.id, original_path: original, thumb_path: miniature, title: file.name.replace(/\.[^.]+$/, ''), sort_order: pack.images.length + index });
   if (row.error) { await Promise.all([supabase.storage.from('pack-files').remove([original]), supabase.storage.from('templates').remove([miniature])]); throw row.error; }
  }
 }); }
 async function asset(file: File, kind: 'cover' | 'zip') { await action(async () => { if (kind === 'cover') { const invalid = validatePackImage(file); if (invalid) throw new Error(invalid); } else if (!file.name.toLowerCase().endsWith('.zip')) throw new Error('Escolha um ZIP.'); const path = `${pack.id}/${kind}-${crypto.randomUUID()}.${kind === 'zip' ? 'zip' : 'webp'}`; const bucket = kind === 'zip' ? 'pack-files' : 'templates'; const preview = kind === 'cover' ? await thumb(file) : file; const { error } = await supabase.storage.from(bucket).upload(path, preview, { contentType: kind === 'zip' ? 'application/zip' : 'image/webp' }); if (error) throw error; const result = await supabase.from('templates').update(kind === 'zip' ? { zip_path: path } : { cover_path: path }).eq('id', pack.id); if (result.error) throw result.error; }); }
 async function reorder(from: number, to: number) { if (to < 0 || to >= pack.images.length || from === to) return; await action(async () => { const ordered = [...pack.images]; const [item] = ordered.splice(from, 1); if (!item) return; ordered.splice(to, 0, item); for (const [index, image] of ordered.entries()) { const { error } = await supabase.from('template_images').update({ sort_order: index }).eq('id', image.id); if (error) throw error; } }); }
 const active = pack.images.filter(image => image.is_active).length;
 return <section className="space-y-4 border-t border-border pt-4"><h3 className="font-semibold text-primary">Arquivos do pack</h3><p className="text-sm text-muted-foreground">{active} estampas ativas · Capa {pack.cover_path ? 'enviada' : 'pendente'} · ZIP {pack.zip_path ? 'enviado' : 'opcional'}</p>{(active < 3 || active > 6) && <p className="text-sm text-primary">Recomendado: entre 3 e 6 estampas ativas.</p>}<div><Label htmlFor="pack-cover">Capa (recomendado: largura de 1200 px)</Label><Input id="pack-cover" type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e => { const file = e.target.files?.[0]; if (file) void asset(file, 'cover'); e.target.value = ''; }} /></div><div><Label htmlFor="pack-originals">Enviar estampas (até 15 MB cada)</Label><Input id="pack-originals" type="file" multiple accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e => { const files = Array.from(e.target.files ?? []); void upload(files).catch(error => toast.error(error.message)); e.target.value = ''; }} /></div><div><Label htmlFor="pack-zip">ZIP opcional</Label><Input id="pack-zip" type="file" accept=".zip" disabled={busy} onChange={e => { const file = e.target.files?.[0]; if (file) void asset(file, 'zip'); e.target.value = ''; }} /></div>{busy && <p className="flex gap-2 text-sm"><Loader2 className="size-4 animate-spin" />Salvando arquivos…</p>}<ul className="space-y-3">{pack.images.map((image, index) => <li key={image.id} draggable={!busy} onDragStart={() => setDragged(image.id)} onDragOver={e => e.preventDefault()} onDrop={() => { const from = pack.images.findIndex(item => item.id === dragged); if (from >= 0) void reorder(from, index); setDragged(null); }} className="flex flex-wrap items-center gap-2 border-b border-border pb-3">{image.thumbUrl && <img src={image.thumbUrl} alt={image.title ?? 'Estampa'} className="size-14 object-cover" />}<Input className="min-w-32 flex-1" aria-label={`Título da estampa ${index + 1}`} defaultValue={image.title ?? ''} key={`${image.id}-${image.title}`} onBlur={e => { if (e.target.value !== (image.title ?? '')) void action(async () => { const { error } = await supabase.from('template_images').update({ title: e.target.value || null }).eq('id', image.id); if (error) throw error; }); }} /><Switch aria-label={`Ativar estampa ${index + 1}`} checked={image.is_active} disabled={busy} onCheckedChange={value => void action(async () => { const { error } = await supabase.from('template_images').update({ is_active: value }).eq('id', image.id); if (error) throw error; })} /><Button type="button" size="icon" variant="ghost" title="Mover para cima" disabled={busy || index === 0} onClick={() => reorder(index, index - 1)}><ArrowUp /></Button><Button type="button" size="icon" variant="ghost" title="Mover para baixo" disabled={busy || index === pack.images.length - 1} onClick={() => reorder(index, index + 1)}><ArrowDown /></Button><Button type="button" size="icon" variant="ghost" title="Apagar estampa" disabled={busy} onClick={() => { if (!confirm('Apagar esta estampa e seus arquivos?')) return; void action(async () => { const { error } = await supabase.from('template_images').delete().eq('id', image.id); if (error) throw error; await Promise.all([supabase.storage.from('pack-files').remove([image.original_path]), image.thumb_path ? supabase.storage.from('templates').remove([image.thumb_path]) : Promise.resolve()]); }); }}><Trash2 /></Button></li>)}</ul></section>;
}
