import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

// Table: foodtype
// Columns:
// id int AI PK 
// FoodTypename varchar(255)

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
  
      const { FoodTypename } = await req.json();
  
      if (!FoodTypename) {
        return NextResponse.json(
          { error: " FoodTypename is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
      const [existing] = await connection.execute(
        "SELECT * FROM foodtype WHERE FoodTypename = ?",
        [FoodTypename]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "FoodTypename already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO foodtype (FoodTypename) VALUES (?)",
        [FoodTypename]
      );
  
      console.log("FoodTypename inserted successfully");
      return NextResponse.json(
        { message: "FoodType inserted successfully" },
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
      const [rows] = await connection.execute("SELECT * FROM foodtype ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch foodtype" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  