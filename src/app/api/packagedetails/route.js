import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET() {
  try {
    const db = await createConnection();

    const [rows] = await db.query("SELECT * FROM packages");

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Error fetching packages:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch packages" }, { status: 500 });
  }
}
