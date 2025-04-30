import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function POST(req) {
  let connection;

  try {
    const body = await req.json();
    const {
      package_name,
      description,
      price,
      currency,
      duration_days,
      Selectdperson,
      AccessUserDetails,
      unaccessUserDetails,
      DiscountofPackage,
      PackageStatus,
      Blockedusercount,
    } = body;

    // Validate required fields
    if (
      [package_name, price, currency, duration_days, Selectdperson, AccessUserDetails, unaccessUserDetails]
        .some((v) => v === undefined)
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const currentDate = new Date();
    const expireDate = new Date(currentDate);
    expireDate.setDate(currentDate.getDate() + parseInt(duration_days, 10));
    const packageEndDate = expireDate.toISOString().split("T")[0];

    connection = await createConnection();

    const [result] = await connection.execute(
      `INSERT INTO packages (
        package_name, description, price, currency,
        Selectdperson, duration_days, packageEndDate,
        AccessUserDetails, unaccessUserDetails,
        DiscountofPackage, PackageStatus,Blockedusercount
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)`,
      [
        package_name,
        description || "",
        price,
        currency,
        Selectdperson,
        duration_days,
        packageEndDate,
        JSON.stringify(AccessUserDetails),    // Store JSON
        JSON.stringify(unaccessUserDetails),  // Store JSON
        DiscountofPackage || 0,
        PackageStatus || "active",
        Blockedusercount || 0
      ]
    );

    return NextResponse.json(
      { message: "Package created successfully", package_id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create package" },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

export async function GET() {
  let connection;

  try {
    connection = await createConnection();
    const [rows] = await connection.execute(
      `SELECT * FROM packages ORDER BY created_at DESC`
    );

    const parsedRows = rows.map((row) => ({
      ...row,
      AccessUserDetails: parseJsonSafe(row.AccessUserDetails),
      unaccessUserDetails: parseJsonSafe(row.unaccessUserDetails),
    }));

    return NextResponse.json({ data: parsedRows }, { status: 200 });
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch packages" },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}

// Safely parse JSON values
function parseJsonSafe(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
