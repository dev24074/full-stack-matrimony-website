import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
  

// Table: familyvalue
// Columns:
// id int AI PK 
// FamilyValue varchar(255)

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
  
      const { FamilyValue } = await req.json();
  
      if (!FamilyValue) {
        return NextResponse.json(
          { error: "Family Type  is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      const [existing] = await connection.execute(
        "SELECT * FROM familyvalue WHERE FamilyValue = ?",
        [FamilyValue]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Family Type already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO familyvalue (FamilyValue) VALUES (?)",
        [FamilyValue]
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
      const [rows] = await connection.execute("SELECT * FROM familyvalue ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch familyvalue" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  