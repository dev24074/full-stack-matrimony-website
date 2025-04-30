import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

// POST: Insert a new subcast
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
    const subcastName = formData.get("subcastName");
    const cast_id = formData.get("cast_id");

    if (!subcastName || !cast_id) {
      return NextResponse.json(
        { error: "subcastName and cast_id are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    // Check if subcast already exists for this cast
    const [existing] = await connection.execute(
      "SELECT * FROM subcast WHERE subcastName = ? AND cast_id = ?",
      [subcastName, cast_id]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Subcast already exists for the given cast" },
        { status: 409 }
      );
    }

    await connection.execute(
      "INSERT INTO subcast (subcastName, cast_id) VALUES (?, ?)",
      [subcastName, cast_id]
    );

    console.log("Subcast inserted successfully");
    return NextResponse.json(
      { message: "Subcast inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to insert subcast", details: error.message },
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
      SELECT 
        subcast.id,
        subcast.subcastName,
        subcast.cast_id,
        \`cast\`.castName,
        \`cast\`.religion_id,
        religion.ReligionName
      FROM subcast
      LEFT JOIN \`cast\` ON subcast.cast_id = \`cast\`.id
      LEFT JOIN religion ON \`cast\`.religion_id = religion.id
    `);

    return NextResponse.json({ data: rows }, { status: 200 });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to fetch subcasts", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
