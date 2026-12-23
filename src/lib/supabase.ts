import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { withBase } from './paths';

export type PostKind = 'work' | 'devlog';
export type PostCategory = 'app' | 'game' | 'web' | 'book' | 'product';
export type PostStatus = 'released' | 'in-progress';

export interface PostRecord {
  id: string;
  kind: PostKind;
  title: string;
  slug: string;
  category: PostCategory;
  status: PostStatus;
  client_or_project: string;
  role: string;
  year: string;
  summary: string;
  content: string;
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
}

export type PostInput = Omit<PostRecord, 'id' | 'created_at' | 'updated_at'>;

export const MEDIA_BUCKET = 'archive-media';

function sanitizeSupabaseUrl(raw: string | undefined): string {
  let cleaned = (raw ?? '').trim();
  if (!cleaned) return '';
  // Strip accidental KEY= prefix or wrapping quotes / brackets
  cleaned = cleaned.replace(/^PUBLIC_SUPABASE_URL\s*=\s*/i, '').trim();
  // Extract first http(s) URL if wrapped in markdown links like [https://...](https://...) or brackets
  const urlMatch = cleaned.match(/https?:\/\/[^\s"'<>\]\)]+/i);
  if (urlMatch) {
    cleaned = urlMatch[0];
  } else {
    cleaned = cleaned.replace(/^[\[\("'`]+|[\]\)"'`]+$/g, '').trim();
    if (/^[a-z0-9-]+\.supabase\.co(\/.*)?$/i.test(cleaned)) {
      cleaned = `https://${cleaned}`;
    }
  }
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin + parsed.pathname.replace(/\/+$/, '');
    }
  } catch {
    return '';
  }
  return '';
}

function sanitizeAnonKey(raw: string | undefined): string {
  let cleaned = (raw ?? '').trim();
  cleaned = cleaned.replace(/^PUBLIC_SUPABASE_ANON_KEY\s*=\s*/i, '').trim();
  cleaned = cleaned.replace(/^["'`]+|["'`]+$/g, '').trim();
  return cleaned;
}

const supabaseUrl = sanitizeSupabaseUrl(import.meta.env.PUBLIC_SUPABASE_URL);
const supabaseAnonKey = sanitizeAnonKey(import.meta.env.PUBLIC_SUPABASE_ANON_KEY);

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);

export const CATEGORIES: readonly PostCategory[] = [
  'app',
  'game',
  'web',
  'book',
  'product',
] as const;

export function normalizeCategory(value: string | null | undefined): PostCategory {
  const lower = (value ?? '').trim().toLowerCase();
  if (CATEGORIES.includes(lower as PostCategory)) {
    return lower as PostCategory;
  }
  return 'app';
}

export function normalizeStatus(value: string | null | undefined): PostStatus {
  const lower = (value ?? '').trim().toLowerCase();
  if (lower === 'in-progress' || lower === 'in_progress' || lower === 'draft') {
    return 'in-progress';
  }
  return 'released';
}

export function postHref(post: Pick<PostRecord, 'kind' | 'slug'>): string {
  const base = post.kind === 'devlog' ? '/devlog' : '/portfolio';
  return withBase(`${base}/${encodeURIComponent(post.slug)}`);
}

export function formatPostDate(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export async function fetchPostsByKind(kind?: PostKind): Promise<PostRecord[]> {
  if (!isSupabaseConfigured) return [];

  let query = supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (kind) {
    query = query.eq('kind', kind);
  }

  const { data, error } = await query;
  if (error) {
    throw error;
  }
  return (data ?? []) as PostRecord[];
}

export async function fetchPostBySlug(
  kind: PostKind,
  slug: string,
): Promise<PostRecord | null> {
  if (!isSupabaseConfigured || !slug) return null;

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('kind', kind)
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    throw error;
  }
  return (data as PostRecord | null) ?? null;
}

export async function fetchRelatedDevlogs(projectName: string): Promise<PostRecord[]> {
  if (!isSupabaseConfigured || !projectName.trim()) return [];

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('kind', 'devlog')
    .eq('client_or_project', projectName.trim())
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }
  return (data ?? []) as PostRecord[];
}

export async function uploadMediaFile(
  file: File,
  folder: 'thumbnails' | 'content' = 'content',
): Promise<string> {
  const extFromName = file.name.includes('.')
    ? file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '')
    : '';
  const extFromType = file.type.split('/')[1]?.replace(/[^a-z0-9]/g, '') || 'png';
  const ext = extFromName || extFromType || 'png';

  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const randomId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 12)
      : Math.random().toString(36).slice(2, 12);

  const filePath = `${folder}/${ym}/${Date.now()}-${randomId}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || undefined,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
