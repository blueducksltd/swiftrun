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
        const blogs = await client
            .db("swiftrun")
            .collection("blogs")
            .find({ status: "Published", ...buildSiteFilter(site) })
            .sort({ createdAt: -1 })
            .toArray();
        return NextResponse.json(
            blogs.map((blog) => ({
                id: blog._id.toString(),
                title: blog.title,
                content: blog.content,
                category: blog.category,
                image: blog.image || "",
                site: parseSiteScope(blog.site),
                date: new Date(blog.createdAt).toLocaleDateString(site === "uk" ? "en-GB" : "en-US", {
                    month: "long",
                    day: "2-digit",
                    year: "numeric",
                }),
            })),
            { headers: PUBLIC_CORS_HEADERS },
        );
    } catch (error) {
        console.error("Failed to load published blogs:", error);
        return NextResponse.json({ error: "Failed to load blogs" }, { status: 500, headers: PUBLIC_CORS_HEADERS });
    }
}
