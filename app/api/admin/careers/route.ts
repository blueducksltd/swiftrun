import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import { buildSiteFilter, parseSiteScope, SiteScope } from "@/lib/site";

export const runtime = "nodejs";

type CareerInput = {
    title?: string;
    category?: string;
    location?: string;
    employmentType?: string;
    gender?: string;
    workMode?: string;
    salary?: string;
    description?: string;
    requirements?: string[];
    shouldHave?: string[];
    status?: "Published" | "Draft";
    image?: string;
    site?: SiteScope;
};

export async function GET(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    const site = parseSiteScope(new URL(request.url).searchParams.get("site"));
    const client = await clientPromise;
    const careers = await client.db("swiftrun").collection("careers").find(buildSiteFilter(site)).sort({ createdAt: -1 }).toArray();
    return NextResponse.json(careers.map((career) => ({ id: career._id.toString(), ...career, site: parseSiteScope(career.site) })));
}

export async function POST(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    const body = await request.json() as CareerInput;
    const site = parseSiteScope(body.site);
    const title = body.title?.trim();
    if (!title || !body.description?.trim()) return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
    const defaultLocation = site === "uk" ? "London, UK" : "Enugu, Nigeria";
    const defaultEmployment = site === "uk" ? "Full-time" : "Fulltime";
    const thirdReq = site === "uk"
        ? (body.workMode?.trim() || "Hybrid")
        : (body.gender?.trim() || "Female/Male");
    const career = {
        title,
        category: body.category?.trim() || "Operations",
        requirements: [
            body.location?.trim() || defaultLocation,
            body.employmentType?.trim() || defaultEmployment,
            thirdReq,
        ],
        workMode: body.workMode?.trim() || (site === "uk" ? "Hybrid" : ""),
        salary: body.salary?.trim() || "",
        description: body.description.trim(),
        shouldHave: body.shouldHave?.filter(Boolean) || [],
        status: body.status === "Published" ? "Published" : "Draft",
        image: body.image?.trim() || "",
        site,
        createdAt: new Date(),
    };
    const result = await (await clientPromise).db("swiftrun").collection("careers").insertOne(career);
    return NextResponse.json({ id: result.insertedId.toString(), ...career }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const body = (await request.json()) as {
            id?: string;
            title?: string;
            category?: string;
            location?: string;
            employmentType?: string;
            gender?: string;
            workMode?: string;
            salary?: string;
            requirements?: string[];
            description?: string;
            shouldHave?: string[];
            status?: "Published" | "Draft";
            image?: string;
            site?: SiteScope;
        };
        const { id } = body;
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json({ error: "Valid id is required" }, { status: 400 });
        }

        const site = body.site ? parseSiteScope(body.site) : undefined;
        const updateData: Record<string, unknown> = {};
        if (body.title !== undefined) updateData.title = body.title.trim();
        if (body.category !== undefined) updateData.category = body.category.trim();
        if (body.description !== undefined) updateData.description = body.description.trim();
        if (body.shouldHave !== undefined) updateData.shouldHave = body.shouldHave.filter(Boolean);
        if (body.status !== undefined) updateData.status = body.status === "Published" ? "Published" : "Draft";
        if (body.image !== undefined) updateData.image = body.image.trim();
        if (body.workMode !== undefined) updateData.workMode = body.workMode.trim();
        if (body.salary !== undefined) updateData.salary = body.salary.trim();

        if (body.requirements !== undefined) {
            updateData.requirements = body.requirements;
        } else if (body.location !== undefined || body.employmentType !== undefined || body.gender !== undefined || body.workMode !== undefined) {
            const isUk = site === "uk";
            updateData.requirements = [
                body.location?.trim() || (isUk ? "London, UK" : "Enugu, Nigeria"),
                body.employmentType?.trim() || (isUk ? "Full-time" : "Fulltime"),
                isUk ? (body.workMode?.trim() || "Hybrid") : (body.gender?.trim() || "Female/Male"),
            ];
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json({ error: "No update fields provided" }, { status: 400 });
        }

        const result = await (await clientPromise).db("swiftrun").collection("careers").findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: updateData },
            { returnDocument: "after" },
        );

        if (!result) return NextResponse.json({ error: "Career not found" }, { status: 404 });
        return NextResponse.json({ id: result._id.toString(), ...result });
    } catch (error) {
        console.error("Failed to update career:", error);
        return NextResponse.json({ error: "Failed to update career" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    const id = new URL(request.url).searchParams.get("id");
    if (!id || !ObjectId.isValid(id)) return NextResponse.json({ error: "Valid id is required" }, { status: 400 });
    const result = await (await clientPromise).db("swiftrun").collection("careers").deleteOne({ _id: new ObjectId(id) });
    if (!result.deletedCount) return NextResponse.json({ error: "Career not found" }, { status: 404 });
    return NextResponse.json({ id });
}
