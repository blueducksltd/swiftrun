export type SiteScope = "main" | "uk";

export function parseSiteScope(value?: string | null): SiteScope {
    return value?.trim().toLowerCase() === "uk" ? "uk" : "main";
}

export function buildSiteFilter(site: SiteScope): Record<string, unknown> {
    if (site === "uk") {
        return { site: "uk" };
    }
    return {
        $or: [{ site: "main" }, { site: { $exists: false } }],
    };
}

export const PUBLIC_CORS_HEADERS: Record<string, string> = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};
