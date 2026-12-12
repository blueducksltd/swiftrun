import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { isAdminRequest, unauthorized } from "@/lib/admin-auth";
import clientPromise from "@/lib/mongodb";
import { buildSiteFilter, parseSiteScope } from "@/lib/site";

export const runtime = "nodejs";

const ALLOWED_STATUSES = new Set(["New", "In Progress", "Resolved"]);

export async function GET(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const site = parseSiteScope(new URL(request.url).searchParams.get("site"));
        const messages = await (await clientPromise)
            .db("swiftrun")
            .collection("support_messages")
            .find(buildSiteFilter(site))
            .sort({ createdAt: -1 })
            .toArray();
        return NextResponse.json(
            messages.map((msg) => ({
                id: msg._id.toString(),
                name: msg.name || "",
                email: msg.email || "",
                phone: msg.phone || "",
                topic: msg.topic || "General Enquiry",
                source: msg.source || "Contact Form",
                message: msg.message || "",
                status: msg.status || "New",
                createdAt: msg.createdAt,
                site: parseSiteScope(msg.site),
            })),
        );
    } catch (error) {
        console.error("Failed to load support messages:", error);
        return NextResponse.json(
            { error: "Failed to load support messages" },
            { status: 500 },
        );
    }
}

export async function PATCH(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const body = (await request.json()) as { id?: string; status?: string };
        const { id, status } = body;
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "A valid support message id is required" },
                { status: 400 },
            );
        }
        if (!status || !ALLOWED_STATUSES.has(status)) {
            return NextResponse.json(
                { error: "Invalid support message status" },
                { status: 400 },
            );
        }

        const result = await (await clientPromise)
            .db("swiftrun")
            .collection("support_messages")
            .findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: { status } },
                { returnDocument: "after" },
            );

        if (!result) {
            return NextResponse.json(
                { error: "Support message not found" },
                { status: 404 },
            );
        }

        return NextResponse.json({
            id: result._id.toString(),
            name: result.name || "",
            email: result.email || "",
            phone: result.phone || "",
            topic: result.topic || "General Enquiry",
            source: result.source || "Contact Form",
            message: result.message || "",
            status: result.status || "New",
            createdAt: result.createdAt,
            site: parseSiteScope(result.site),
        });
    } catch (error) {
        console.error("Failed to update support message:", error);
        return NextResponse.json(
            { error: "Failed to update support message" },
            { status: 500 },
        );
    }
}

export async function DELETE(request: NextRequest) {
    if (!isAdminRequest(request)) return unauthorized();
    try {
        const id = new URL(request.url).searchParams.get("id");
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "A valid support message id is required" },
                { status: 400 },
            );
        }

        const result = await (await clientPromise)
            .db("swiftrun")
            .collection("support_messages")
            .deleteOne({ _id: new ObjectId(id) });

        if (!result.deletedCount) {
            return NextResponse.json(
                { error: "Support message not found" },
                { status: 404 },
            );
        }

        return NextResponse.json({ id });
    } catch (error) {
        console.error("Failed to delete support message:", error);
        return NextResponse.json(
            { error: "Failed to delete support message" },
            { status: 500 },
        );
    }
}
