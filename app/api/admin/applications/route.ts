import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { del } from "@vercel/blob";
import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import clientPromise from "@/lib/mongodb";
import { buildSiteFilter, parseSiteScope } from "@/lib/site";

export const runtime = "nodejs";

const ALLOWED_STATUSES = new Set(["New", "Reviewed", "Shortlisted", "Rejected"]);

export async function GET(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const site = parseSiteScope(new URL(request.url).searchParams.get("site"));
        const applications = await (await clientPromise)
            .db("swiftrun")
            .collection("applications")
            .find(buildSiteFilter(site))
            .sort({ createdAt: -1 })
            .toArray();
        return NextResponse.json(
            applications.map((application) => ({
                id: application._id.toString(),
                ...application,
                site: parseSiteScope(application.site),
            })),
        );
    } catch (error) {
        console.error("Failed to load applications:", error);
        return NextResponse.json({ error: "Failed to load applications" }, { status: 500 });
    }
}

export async function PATCH(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const body = (await request.json()) as { id?: string; status?: string };
        const { id, status } = body;
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json({ error: "A valid application id is required" }, { status: 400 });
        }
        if (!status || !ALLOWED_STATUSES.has(status)) {
            return NextResponse.json({ error: "Invalid application status" }, { status: 400 });
        }

        const result = await (await clientPromise)
            .db("swiftrun")
            .collection("applications")
            .findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: { status } },
                { returnDocument: "after" },
            );

        if (!result) return NextResponse.json({ error: "Application not found" }, { status: 404 });
        return NextResponse.json({
            id: result._id.toString(),
            ...result,
            site: parseSiteScope(result.site),
        });
    } catch (error) {
        console.error("Failed to update application:", error);
        return NextResponse.json({ error: "Failed to update application" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const id = new URL(request.url).searchParams.get("id");
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json({ error: "A valid application id is required" }, { status: 400 });
        }

        const collection = (await clientPromise).db("swiftrun").collection("applications");
        const existing = await collection.findOne({ _id: new ObjectId(id) });
        const result = await collection.deleteOne({ _id: new ObjectId(id) });
        if (!result.deletedCount) {
            return NextResponse.json({ error: "Application not found" }, { status: 404 });
        }
        if (existing?.cvUrl) {
            try {
                await del(existing.cvUrl);
            } catch {
                // Ignore blob cleanup failure if file was already removed
            }
        }
        return NextResponse.json({ id });
    } catch (error) {
        console.error("Failed to delete application:", error);
        return NextResponse.json({ error: "Failed to delete application" }, { status: 500 });
    }
}
