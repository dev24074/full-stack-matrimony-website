import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
  let connection;
  try {
    const { searchParams } = new URL(req.url);
    const registernumber = searchParams.get("registernumber");

    if (!registernumber) {
      return NextResponse.json(
        { error: "registernumber is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    const [rows] = await connection.execute(
      "SELECT Gender FROM users WHERE Rigsternumber = ? LIMIT 1",
      [registernumber]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "No user found with that registernumber" },
        { status: 404 }
      );
    }

    return NextResponse.json({ gender: rows[0].Gender }, { status: 200 });
  } catch (error) {
    console.error("Error fetching gender:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
