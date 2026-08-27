import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/app/lib/mongodb";

export async function GET(){
    const client = await clientPromise;
    const db = client.db("tododb");
    const tasks = await db.collection("tasks").find().toArray();
    const formatted = tasks.map((t) => ({ _id: t._id.toString(), name: t.name }));
    return NextResponse.json({ tasks: formatted });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.name || body.name.trim() === "") {
    return NextResponse.json({ error: "Task name required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("tododb");
  const result = await db.collection("tasks").insertOne({ name: body.name });

  return NextResponse.json({ _id: result.insertedId.toString(), name: body.name });
}