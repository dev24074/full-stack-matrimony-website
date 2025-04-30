import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
  


// Table: familystatus
// Columns:
// id int AI PK 
// FamilyType varchar(255)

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
  
      const { FamilyType } = await req.json();
  
      if (!FamilyType) {
        return NextResponse.json(
          { error: "Family Type  is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      const [existing] = await connection.execute(
        "SELECT * FROM familystatus WHERE FamilyType = ?",
        [FamilyType]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Family Type already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO familystatus (FamilyType) VALUES (?)",
        [FamilyType]
      );
  
      console.log("Family Type inserted successfully");
      return NextResponse.json(
        { message: "Family Type inserted successfully" },
        { status: 201 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to insert Family Type", details: error.message },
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
      const [rows] = await connection.execute("SELECT * FROM familystatus ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch familystatus" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  