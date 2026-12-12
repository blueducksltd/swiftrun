import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { buildSiteFilter, parseSiteScope, PUBLIC_CORS_HEADERS } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function OPTIONS() {
    return new NextResponse(null, { status: 204, headers: PUBLIC_CORS_HEADERS });
}

export async function GET(request: NextRequest) {
    try {
        const site = parseSiteScope(new URL(request.url).searchParams.get("site"));
        const client = await clientPromise;
        const partners = await client
            .db("swiftrun")
            .collection("partners")
            .find({ status: "Published", ...buildSiteFilter(site) })
            .sort({ createdAt: -1 })
            .toArray();
        return NextResponse.json(
            partners.map((partner) => ({
                id: partner._id.toString(),
                name: partner.name,
                category: partner.category || "",
                location: partner.location || "",
                image: partner.image || "",
                logo: partner.logo || "",
                url: partner.url,
                site: parseSiteScope(partner.site),
            })),
            { headers: PUBLIC_CORS_HEADERS },
        );
    } catch (error) {
        console.error("Failed to load published partners:", error);
        return NextResponse.json({ error: "Failed to load partners" }, { status: 500, headers: PUBLIC_CORS_HEADERS });
    }
}
