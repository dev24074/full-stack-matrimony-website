import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

// Table: educationadd
// Columns:
// id int AI PK 
// Education varchar(255)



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
  
      const { Education } = await req.json();
  
      if (!Education) {
        return NextResponse.json(
          { error: " Education is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
      const [existing] = await connection.execute(
        "SELECT * FROM educationadd WHERE Education = ?",
        [Education]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Nakshatra already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO educationadd (Education) VALUES (?)",
        [Education]
      );
  
      console.log("Education Add inserted successfully");
      return NextResponse.json(
        { message: "Education Add inserted successfully" },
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
      const [rows] = await connection.execute("SELECT * FROM educationadd ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch educationadd" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  
  