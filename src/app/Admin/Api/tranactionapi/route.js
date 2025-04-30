import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";


export async function GET(req) {
    let connection;
    try {
      connection = await createConnection();
      const [result] = await connection.execute(
        `SELECT * FROM matrimony.sampletransaction;`
      );
  
      if (result.length === 0) {
        return NextResponse.json(
          { error: "No sampletransaction found" },
          { status: 404 }
        );
      }
  
      return NextResponse.json({ data: result }, { status: 200 });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { error: error.message || "Failed to retrieve sampletransaction" },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }
