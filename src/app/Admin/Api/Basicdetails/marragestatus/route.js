import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";


// Table: marragestatus
// Columns:
// id int AI PK 
// Marragestatus varchar(255)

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
  
      const { Marragestatus } = await req.json();
  
      if (!Marragestatus) {
        return NextResponse.json(
          { error: " Marragestatus is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      // Check for duplicate 
      const [existing] = await connection.execute(
        "SELECT * FROM marragestatus WHERE Marragestatus = ?",
        [Marragestatus]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Marrage status already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO marragestatus (Marragestatus) VALUES (?)",
        [Marragestatus]
      );
  
      console.log(" inserted successfully");
      return NextResponse.json(
        { message: " inserted successfully" },
        { status: 201 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to insert ", details: error.message },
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
      const [rows] = await connection.execute("SELECT * FROM marragestatus ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch marragestatus" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  