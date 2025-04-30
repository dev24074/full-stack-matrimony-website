
import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function POST(req) {
  let connection;

  try {
    const { broker_name, Email, Password, brokerid,MobileNumber } = await req.json();

    if (!broker_name || !Email || !Password || !brokerid ||!MobileNumber) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    connection = await createConnection();

    const [result] = await connection.execute(
      `INSERT INTO broker_details (broker_name, Email, Password, brokerid,MobileNumber) 
       VALUES (?, ?, ?, ?,?)`,
      [broker_name, Email, Password, brokerid,MobileNumber]
    );

    return NextResponse.json(
      { message: "Broker added successfully", brokerId: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}



export async function GET() {
    let connection;
  
    try {
      connection = await createConnection();
  
      const [results] = await connection.execute(
        `SELECT id, broker_name,MobileNumber, Email, Password, brokerid, created_at, updated_at 
         FROM broker_details`
      );
  
      return NextResponse.json({ data: results }, { status: 200 });
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    } finally {
      if (connection) await connection.end();
    }
  }