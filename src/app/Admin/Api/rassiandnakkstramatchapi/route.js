import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected application/json" },
        { status: 400 }
      );
    }

    const { rassi, nakkstra, Boys, Girls } = await req.json();

    if (!rassi || !nakkstra || typeof Boys === "undefined" || typeof Girls === "undefined") {
      return NextResponse.json(
        { error: "All fields (rassi, nakkstra, Boys, Girls) are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    await connection.execute(
      "INSERT INTO rassimatch (rassi, nakkstra, Boys, Girls) VALUES (?, ?, ?, ?)",
      [rassi, nakkstra, Boys, Girls]
    );

    return NextResponse.json(
      { message: "rassimatch entry inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to insert rassimatch", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}

export async function GET() {
    let connection;
    try {
      connection = await createConnection();
      const [rows] = await connection.execute("SELECT * FROM rassimatch ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json(
        { error: "Failed to fetch rassimatch", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }
  