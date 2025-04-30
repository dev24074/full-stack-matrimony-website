import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";



export async function PUT(req) {
    let connection;
  
    try {
      const { id, broker_name, Email, Password, brokerid, MobileNumber } = await req.json();
  
      if (!id || !broker_name || !Email || !Password || !brokerid || !MobileNumber) {
        return NextResponse.json({ error: "All fields are required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        `UPDATE broker_details 
         SET broker_name = ?, Email = ?, Password = ?, brokerid = ?, MobileNumber = ?, updated_at = NOW()
         WHERE id = ?`,
        [broker_name, Email, Password, brokerid, MobileNumber, id] // Corrected the order here
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Broker not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "Broker updated successfully" }, { status: 200 });
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: "An error occurred while updating the broker." }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  
  export async function DELETE(req) {
    let connection;
  
    try {
      const { id } = await req.json();
  
      if (!id) {
        return NextResponse.json({ error: "Broker ID is required" }, { status: 400 });
      }
  
      connection = await createConnection();
  
      const [result] = await connection.execute(
        `DELETE FROM broker_details WHERE id = ?`,
        [id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Broker not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "Broker deleted successfully" }, { status: 200 });
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: "An error occurred while deleting the broker." }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }
  