import { NextResponse } from "next/server";
import { createConnection } from "../../../../../../database/sql";
// Table: mothertongue
// Columns:
// id int AI PK 
// MotherTongue varchar(255)

export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, MotherTongue } = await req.json();
  
      if (!id || !MotherTongue) {
        return NextResponse.json({ error: "id and MotherTongue are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE mothertongue SET MotherTongue = ? WHERE id = ?",
        [MotherTongue, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "MotherTongue not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "MotherTongue updated successfully" }, { status: 200 });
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
        return NextResponse.json({ error: "MotherTongue ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM mothertongue WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "MotherTongue not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "MotherTongue deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }