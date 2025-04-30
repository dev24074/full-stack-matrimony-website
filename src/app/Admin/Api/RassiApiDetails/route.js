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
  
      const { Rassi } = await req.json();
  
      if (!Rassi) {
        return NextResponse.json(
          { error: "Rassi Rassi is required" },
          { status: 400 }
        );
      }
  
//     //   Table: rassi
// Columns:
// id int AI PK 
// Rassi varchar(100)
      connection = await createConnection();
      console.log("Connected to the database");
        const [existing] = await connection.execute(
        "SELECT * FROM rassi WHERE Rassi = ?",
        [Rassi]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "rassi already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO rassi (Rassi) VALUES (?)",
        [Rassi]
      );
  
      console.log("Rassi inserted successfully");
      return NextResponse.json(
        { message: "Rassi inserted successfully" },
        { status: 201 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to insert Rassi", details: error.message },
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
      const [rows] = await connection.execute("SELECT * FROM rassi ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch Rassis" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  