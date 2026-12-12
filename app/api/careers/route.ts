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
        const careers = await (await clientPromise)
            .db("swiftrun")
            .collection("careers")
            .find({ status: "Published", ...buildSiteFilter(site) })
            .sort({ createdAt: -1 })
            .toArray();
        return NextResponse.json(
            careers.map((career) => ({
                id: career._id.toString(),
                ...career,
                site: parseSiteScope(career.site),
            })),
            { headers: PUBLIC_CORS_HEADERS },
        );
    } catch (error) {
        console.error("Failed to load published careers:", error);
        return NextResponse.json({ error: "Failed to load careers" }, { status: 500, headers: PUBLIC_CORS_HEADERS });
    }
}
