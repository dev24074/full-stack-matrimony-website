import { NextResponse } from "next/server";
import { createConnection } from "../../../../../../database/sql";


// Table: occupation
// Columns:
// id int AI PK 
// OccupationName varchar(255)
export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
      }
  
      const { id, OccupationName } = await req.json();
  
      if (!id || !OccupationName) {
        return NextResponse.json({ error: "id and OccupationName are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        "UPDATE occupation SET OccupationName = ? WHERE id = ?",
        [OccupationName, id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "OccupationName not found" }, { status: 404 });
        }
    
      return NextResponse.json({ message: "OccupationName updated successfully" }, { status: 200 });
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
        return NextResponse.json({ error: "OccupationName ID is required" }, { status: 400 });
      }
        connection = await createConnection();
        const [result] = await connection.execute("DELETE FROM occupation WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
        return NextResponse.json({ error: "OccupationName not found" }, { status: 404 });
      }
        return NextResponse.json({ message: "OccupationName deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ error: "Delete failed", details: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }