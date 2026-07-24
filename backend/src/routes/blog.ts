import { Request, Response, Router } from "express";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

interface BlogData {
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

let blogCache: BlogData | null = null;

async function getBlogData(): Promise<BlogData> {
  if (blogCache) return blogCache;
  const path = join(__dirname, "..", "data", "blog.json");
  const raw = await readFile(path, "utf-8");
  blogCache = JSON.parse(raw) as BlogData;
  return blogCache;
}

router.get("/", async (_req, res) => {
  try {
    const { categories, posts } = await getBlogData();
    res.json({ categories, posts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load blog data" });
  }
});

router.get("/categories", async (_req, res) => {
  try {
    const { categories } = await getBlogData();
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load categories" });
  }
});

router.get("/posts/:slug", getPostBySlug);
router.get("/:slug", getPostBySlug);

async function getPostBySlug(req: Request, res: Response) {
  try {
    const { posts } = await getBlogData();
    const slug = req.params.slug;
    const post = posts.find((p) => p.slug === slug);
    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load post" });
  }
});

export default router;
