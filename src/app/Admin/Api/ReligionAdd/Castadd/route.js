import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

// POST: Insert a new cast
export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected multipart/form-data" },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const castName = formData.get("castName");
    const religion_id = formData.get("religion_id");

    if (!castName || !religion_id) {
      return NextResponse.json(
        { error: "castName and religion_id are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    const [existing] = await connection.execute(
      "SELECT * FROM `cast` WHERE castName = ? AND religion_id = ?",
      [castName, religion_id]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Cast already exists for the given religion" },
        { status: 409 }
      );
    }

    // Insert into `cast` table
    await connection.execute(
      "INSERT INTO `cast` (castName, religion_id) VALUES (?, ?)",
      [castName, religion_id]
    );

    console.log("Cast inserted successfully");
    return NextResponse.json(
      { message: "Cast inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to insert cast", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}

export async function GET(req) {
  let connection;
  try {
    connection = await createConnection();
    console.log("Connected to the database");

    const [rows] = await connection.execute(`
      SELECT \`cast\`.id, \`cast\`.castName, \`cast\`.religion_id, religion.ReligionName
      FROM \`cast\`
      LEFT JOIN religion ON \`cast\`.religion_id = religion.id
    `);

    return NextResponse.json({ data: rows }, { status: 200 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to fetch casts", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
