import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";



// Table: rassi
// Columns:
// id int AI PK 
// Rassi varchar(100)
export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, Rassi } = await req.json();
  
      if (!id || !Rassi) {
        return NextResponse.json({ error: "id and Rassi are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE rassi SET Rassi = ? WHERE id = ?",
        [Rassi, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "rassi not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "rassi updated successfully" }, { status: 200 });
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
        return NextResponse.json({ error: "rassi ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM rassi WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "rassi not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "rassi deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }