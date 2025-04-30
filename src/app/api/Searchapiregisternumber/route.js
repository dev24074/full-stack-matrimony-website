import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const Rigsternumber = searchParams.get("Rigsternumber");

    if (!Rigsternumber) {
      return NextResponse.json({ message: "Register number is required" }, { status: 400 });
    }

    const pool = await createConnection();

    const [existingUser] = await pool.query(
      "SELECT id FROM users WHERE Rigsternumber = ?",
      [Rigsternumber]
    );

    return NextResponse.json({ exists: existingUser.length > 0 }, { status: 200 });

  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
