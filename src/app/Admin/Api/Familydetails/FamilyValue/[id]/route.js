import { NextResponse } from "next/server";
import { createConnection } from "../../../../../../database/sql";


// Table: familyvalue
// Columns:
// id int AI PK 
// FamilyValue varchar(255)
export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, FamilyValue } = await req.json();
  
      if (!id || !FamilyValue) {
        return NextResponse.json({ error: "id and FamilyValue are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE familyvalue SET FamilyValue = ? WHERE id = ?",
        [FamilyValue, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "FamilyValue not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "FamilyValue updated successfully" }, { status: 200 });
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
        return NextResponse.json({ error: "FamilyValue ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM familyvalue WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "FamilyValue not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "FamilyValue deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }