import { Router } from "express";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();
let servicesCache: unknown[] | null = null;

async function getServices(): Promise<unknown[]> {
  if (servicesCache) return servicesCache;
  const path = join(__dirname, "..", "data", "services.json");
  const raw = await readFile(path, "utf-8");
  servicesCache = JSON.parse(raw) as unknown[];
  return servicesCache;
}

router.get("/", async (_req, res) => {
  try {
    const services = await getServices();
    res.json(services);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load services" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const services = await getServices();
    const slug = req.params.slug;
    const service = (services as { slug: string }[]).find((s) => s.slug === slug);
    if (!service) {
      res.status(404).json({ error: "Service not found" });
      return;
    }
    res.json(service);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load service" });
  }
});

export default router;
