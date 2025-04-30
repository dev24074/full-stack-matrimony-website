    import { NextResponse } from "next/server";
    import { createConnection } from "../../../../../database/sql";
    export async function GET(request) {
      let connection;
    
      try {
        const { searchParams } = new URL(request.url);
        const brokerId = searchParams.get('broker_id');
    
        if (!brokerId) {
          return NextResponse.json({ error: "Missing 'broker_id' parameter" }, { status: 400 });
        }
    
        connection = await createConnection();
        const [users] = await connection.execute(
          "SELECT * FROM users WHERE id = ?",
          [brokerId]
        );
    
        return NextResponse.json({ users }, { status: 200 });
    
      } catch (error) {
        console.error("GET error:", error);
        return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
      } finally {
        if (connection) await connection.end();
      }
    }