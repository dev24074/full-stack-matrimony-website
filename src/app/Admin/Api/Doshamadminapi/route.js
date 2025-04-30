import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";
    // Table: doshamdatabase
    // Columns:
    // id int AI PK 
    // DoshamDoshamname varchar(100)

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
  
      const { Doshamname } = await req.json();
  
      if (!Doshamname) {
        return NextResponse.json(
          { error: "Nakshatra Doshamname is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      // Check for duplicate nakshatra
      const [existing] = await connection.execute(
        "SELECT * FROM doshamdatabase WHERE Doshamname = ?",
        [Doshamname]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Nakshatra already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO doshamdatabase (Doshamname) VALUES (?)",
        [Doshamname]
      );
  
      console.log("Nakshatra inserted successfully");
      return NextResponse.json(
        { message: "Nakshatra inserted successfully" },
        { status: 201 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to insert nakshatra", details: error.message },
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
      const [rows] = await connection.execute("SELECT * FROM doshamdatabase ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch doshamdatabase" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  