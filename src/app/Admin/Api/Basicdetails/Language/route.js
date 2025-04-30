import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
  
// Table: mothertongue
// Columns:
// id int AI PK 
// MotherTongue varchar(255)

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
  
      const { MotherTongue } = await req.json();
  
      if (!MotherTongue) {
        return NextResponse.json(
          { error: "Family Type  is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
  
      const [existing] = await connection.execute(
        "SELECT * FROM mothertongue WHERE MotherTongue = ?",
        [MotherTongue]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Family Type already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO mothertongue (MotherTongue) VALUES (?)",
        [MotherTongue]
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
      const [rows] = await connection.execute("SELECT * FROM mothertongue ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch mothertongue" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  