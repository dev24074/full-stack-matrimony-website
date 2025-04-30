import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";

// table details
// Table: annualincome
// Columns:
// id int AI PK 
// Amount varchar(255)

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
  
      const { Amount } = await req.json();
  
      if (!Amount) {
        return NextResponse.json(
          { error: "Amount Add  is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      console.log("Connected to the database");
      const [existing] = await connection.execute(
        "SELECT * FROM annualincome WHERE Amount = ?",
        [Amount]
      );
  
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "Amount Add already exists" },
          { status: 409 }
        );
      }
      await connection.execute(
        "INSERT INTO annualincome (Amount) VALUES (?)",
        [Amount]
      );
  
      console.log("Amount Add inserted successfully");
      return NextResponse.json(
        { message: "Amount Add inserted successfully" },
        { status: 201 }
      );
    } catch (error) {
      console.error("Database error:", error);
      return NextResponse.json(
        { error: "Failed to insert Amount Add", details: error.message },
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
      const [rows] = await connection.execute("SELECT * FROM annualincome ORDER BY id DESC");
  
      return NextResponse.json(rows, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Failed to fetch annualincome" }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  