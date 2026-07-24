import { useQuery } from "@tanstack/react-query";
import { getApiBase, fetchBlog, fetchBlogPost } from "@/lib/api";
import { blogPosts, categories } from "@/data/blog";
import type { BlogPost } from "@/data/blog";

export type { BlogPost };

export function useBlog() {
  const apiBase = getApiBase();
  const query = useQuery({
    queryKey: ["blog"],
    queryFn: fetchBlog,
    enabled: !!apiBase,
  });

  if (!apiBase) {
    return { categories, posts: blogPosts, isLoading: false, error: null, isFromApi: false };
  }
  const data = query.data;
  return {
    categories: data?.categories ?? categories,
    posts: data?.posts ?? blogPosts,
    isLoading: query.isLoading,
    error: query.error,
    isFromApi: true,
  };
}

export function useBlogPost(slug: string | undefined) {
  const apiBase = getApiBase();
  const query = useQuery({
    queryKey: ["blogPost", slug],
    queryFn: async () => fetchBlogPost(slug!),
    enabled: !!apiBase && !!slug,
  });

  if (!slug) return { data: null, isLoading: false, error: null };
  if (!apiBase) {
    const post = blogPosts.find((p) => p.slug === slug) ?? null;
    return { data: post, isLoading: false, error: null, isFromApi: false };
  }
  const staticFallback = blogPosts.find((p) => p.slug === slug) ?? null;
  return {
    data: (query.data ?? (query.isLoading ? null : staticFallback)) as BlogPost | null,
    isLoading: query.isLoading,
    error: query.error,
    isFromApi: true,
  };
}
