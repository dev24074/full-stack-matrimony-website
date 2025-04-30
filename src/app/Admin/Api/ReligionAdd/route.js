import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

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
    const ReligionName = formData.get("ReligionName");

    if (!ReligionName) {
      return NextResponse.json(
        { error: "ReligionName is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    // Optional: Check for duplicates
    const [existing] = await connection.execute(
      "SELECT * FROM religion WHERE ReligionName = ?",
      [ReligionName]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Religion already exists" },
        { status: 409 }
      );
    }

    // Insert into religion table
    await connection.execute(
      "INSERT INTO religion (ReligionName) VALUES (?)",
      [ReligionName]
    );

    console.log("Religion inserted successfully");
    return NextResponse.json(
      { message: "Religion inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to insert religion", details: error.message },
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
  
      const [rows] = await connection.execute("SELECT * FROM religion");
  
      return NextResponse.json({ data: rows }, { status: 200 });
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to fetch religions", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) {
        await connection.end();
        console.log("Database connection closed");
      }
    }
  }