import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function POST(req) {
  let connection;
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Invalid content type. Expected application/json" },
        { status: 400 }
      );
    }

    const {
      package_name,
      description,
      price,
      currency,
      duration_days,
      Selectdperson,
      packageEndDate,
      AccessUserDetails,
      unaccessUserDetails,
      DiscountofPackage,
      PackageStatus,
      Blockedusercount,
    } = await req.json();

    if (!package_name || !price || !currency || !PackageStatus) {
      return NextResponse.json(
        { error: "Required fields missing (package_name, price, currency, PackageStatus)" },
        { status: 400 }
      );
    }
    
    const validStatuses = ["active", "inactive", "pending"]; 
    if (!validStatuses.includes(PackageStatus)) {
      return NextResponse.json(
        { error: `Invalid PackageStatus. Expected one of: ${validStatuses.join(", ")}` },
        { status: 400 }
      );
    }

    connection = await createConnection();

    const insertQuery = `
      INSERT INTO packages 
      (package_name, description, price, currency, duration_days, created_at, Selectdperson, packageEndDate, AccessUserDetails, unaccessUserDetails, DiscountofPackage, PackageStatus, Blockedusercount)
      VALUES (?, ?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?)
    `;

    await connection.execute(insertQuery, [
      package_name,
      description,
      price,
      currency,
      duration_days,
      Selectdperson,
      packageEndDate,
      JSON.stringify(AccessUserDetails),
      JSON.stringify(unaccessUserDetails),
      DiscountofPackage,
      PackageStatus,
      Blockedusercount,
    ]);

    return NextResponse.json(
      { message: "Package inserted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error inserting package:", error);
    return NextResponse.json(
      { error: "Failed to insert package", details: error.message },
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
    const [rows] = await connection.execute("SELECT * FROM packages ORDER BY package_id DESC");

    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch packages", details: error.message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
