import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function GET() {
  let connection;
  try {
    connection = await createConnection();

    const tables = [
      { name: "cast", key: "cast" },
      { name: "doshamdatabase", key: "doshamdatabase" },
      { name: "educationadd", key: "educationadd" },
      { name: "familystatus", key: "familystatus" },
      { name: "familytype", key: "familytype" },
      { name: "familyvalue", key: "familyvalue" },
      { name: "foodtype", key: "foodtype" },
      { name: "gothram", key: "gothram" },
      { name: "marragestatus", key: "marragestatus" },
      { name: "mothertongue", key: "mothertongue" },
      { name: "nakshatras", key: "nakshatras" },
      { name: "occupation", key: "occupation" },
      { name: "rassi", key: "rassi" },
      { name: "religion", key: "religion" },
    
      { name: "subcast", key: "subcast" },
      { name: "annualincome", key: "annualincome" },
    ];

    const result = {};

    for (const table of tables) {
      const [rows] = await connection.execute(`SELECT * FROM ${table.name} ORDER BY id DESC`);
      result[table.key] = rows;
    }

    return NextResponse.json(result, { status: 200 });

  } catch (error) {
    console.error("Error fetching tables:", error);
    return NextResponse.json({ error: "Failed to fetch data", details: error.message }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}
