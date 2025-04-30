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

    const { cartgory, nameofhobbies } = await req.json();

    if (!cartgory || !nameofhobbies) {
      return NextResponse.json(
        { error: "Both 'cartgory' and 'nameofhobbies' are required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    console.log("Connected to the database");

    const [existing] = await connection.execute(
      "SELECT * FROM hobbiesmanagement WHERE cartgory = ? AND nameofhobbies = ?",
      [cartgory, nameofhobbies]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Hobby already exists in this category" },
        { status: 409 }
      );
    }

    await connection.execute(
      "INSERT INTO hobbiesmanagement (cartgory, nameofhobbies) VALUES (?, ?)",
      [cartgory, nameofhobbies]
    );

    console.log("Hobby inserted successfully");
    return NextResponse.json(
      { message: "Hobby inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to insert hobby", details: error.message },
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
    const [rows] = await connection.execute("SELECT * FROM hobbiesmanagement ORDER BY id DESC");

    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch hobbies" }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}
