import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/app/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const client = await clientPromise;
  const db = client.db("tododb");
  await db.collection("tasks").deleteOne({ _id: new ObjectId(id) });

  return NextResponse.json({ ok: true });
}