import { useQuery } from "@tanstack/react-query";
import { getApiBase, fetchServices, fetchServiceBySlug } from "@/lib/api";
import { services, SERVICE_ICON_MAP } from "@/data/services";
import type { LucideIcon } from "lucide-react";

export type ServiceItem = (typeof services)[number];

function mapApiServiceToService(raw: Record<string, unknown>): ServiceItem {
  const iconName = String(raw.iconName ?? "Code");
  const Icon = SERVICE_ICON_MAP[iconName] ?? SERVICE_ICON_MAP.Code;
  return { ...raw, icon: Icon } as ServiceItem;
}

export function useServices() {
  const apiBase = getApiBase();
  const query = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const list = await fetchServices();
      return list.map(mapApiServiceToService);
    },
    enabled: !!apiBase,
  });

  if (!apiBase) {
    return { data: services, isLoading: false, error: null, isFromApi: false };
  }
  return {
    data: query.data ?? services,
    isLoading: query.isLoading,
    error: query.error,
    isFromApi: !!apiBase,
  };
}

export function useService(slug: string | undefined) {
  const apiBase = getApiBase();
  const query = useQuery({
    queryKey: ["service", slug],
    queryFn: async () => {
      if (!slug) return null;
      const raw = await fetchServiceBySlug(slug);
      return raw ? mapApiServiceToService(raw) : null;
    },
    enabled: !!apiBase && !!slug,
  });

  if (!slug) return { data: null, isLoading: false, error: null };
  if (!apiBase) {
    const service = services.find((s) => s.slug === slug) ?? null;
    return { data: service, isLoading: false, error: null, isFromApi: false };
  }
  const staticFallback = services.find((s) => s.slug === slug) ?? null;
  return {
    data: query.data ?? (query.isLoading ? null : staticFallback),
    isLoading: query.isLoading,
    error: query.error,
    isFromApi: true,
  };
}
