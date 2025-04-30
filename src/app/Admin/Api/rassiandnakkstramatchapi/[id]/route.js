import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";


export async function PUT(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json(
          { error: "Invalid content type. Expected application/json" },
          { status: 400 }
        );
      }
  
      const { id, rassi, nakkstra, Boys, Girls } = await req.json();
  
      if (!id || !rassi || !nakkstra || typeof Boys === "undefined" || typeof Girls === "undefined") {
        return NextResponse.json(
          { error: "All fields (id, rassi, nakkstra, Boys, Girls) are required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      const [existing] = await connection.execute("SELECT * FROM rassimatch WHERE id = ?", [id]);
  
      if (existing.length === 0) {
        return NextResponse.json({ error: "Record not found" }, { status: 404 });
      }
  
      await connection.execute(
        "UPDATE rassimatch SET rassi = ?, nakkstra = ?, Boys = ?, Girls = ? WHERE id = ?",
        [rassi, nakkstra, Boys, Girls, id]
      );
  
      return NextResponse.json({ message: "rassimatch entry updated successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json(
        { error: "Failed to update rassimatch", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }



  export async function DELETE(req) {
    let connection;
    try {
      const contentType = req.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return NextResponse.json(
          { error: "Invalid content type. Expected application/json" },
          { status: 400 }
        );
      }
  
      const { id } = await req.json();
  
      if (!id) {
        return NextResponse.json({ error: "id is required for deletion" }, { status: 400 });
      }
  
      connection = await createConnection();
      const [existing] = await connection.execute("SELECT * FROM rassimatch WHERE id = ?", [id]);
  
      if (existing.length === 0) {
        return NextResponse.json({ error: "Record not found" }, { status: 404 });
      }
  
      await connection.execute("DELETE FROM rassimatch WHERE id = ?", [id]);
  
      return NextResponse.json({ message: "rassimatch entry deleted successfully" }, { status: 200 });
    } catch (error) {
      return NextResponse.json(
        { error: "Failed to delete rassimatch", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }
  
  