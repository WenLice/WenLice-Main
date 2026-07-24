export function getApiBase(): string | undefined {
  const base = import.meta.env.VITE_API_BASE_URL;
  return typeof base === "string" && base.trim() ? base.replace(/\/$/, "") : undefined;
}

async function fetchApi<T>(path: string): Promise<T> {
  const base = getApiBase();
  if (!base) throw new Error("API base URL not configured");
  const res = await fetch(`${base}${path}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchServices(): Promise<Array<Record<string, unknown>>> {
  return fetchApi("/api/services");
}

export async function fetchServiceBySlug(slug: string): Promise<Record<string, unknown> | null> {
  const base = getApiBase();
  if (!base) return null;
  try {
    return await fetchApi(`/api/services/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}

export interface BlogApiResponse {
  categories: string[];
  posts: Array<{
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
    author: string;
    image?: string;
    content: string[];
  }>;
}

export async function fetchBlog(): Promise<BlogApiResponse> {
  return fetchApi("/api/blog");
}

export async function fetchBlogPost(slug: string): Promise<{
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image?: string;
  content: string[];
} | null> {
  const base = getApiBase();
  if (!base) return null;
  try {
    return await fetchApi(`/api/blog/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}
