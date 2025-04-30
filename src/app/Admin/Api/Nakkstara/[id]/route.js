import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";


export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, name } = await req.json();
  
      if (!id || !name) {
        return NextResponse.json({ error: "id and name are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE nakshatras SET name = ? WHERE id = ?",
        [name, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Nakshatra not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "Nakshatra updated successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Update failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }



  export async function DELETE(req) {
    let connection;
    try {
      const { id } = await req.json();
        if (!id) {
        return NextResponse.json({ error: "Nakshatra ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM nakshatras WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Nakshatra not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "Nakshatra deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }