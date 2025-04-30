import { NextResponse } from "next/server";
import { createConnection } from "../../../../../database/sql";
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
  
      const { package_id } = await req.json();
  
      if (!package_id) {
        return NextResponse.json(
          { error: "package_id is required" },
          { status: 400 }
        );
      }
  
      connection = await createConnection();
      const [result] = await connection.execute(
        "DELETE FROM packages WHERE package_id = ?",
        [package_id]
      );
  
      if (result.affectedRows === 0) {
        return NextResponse.json(
          { error: "Package not found or already deleted" },
          { status: 404 }
        );
      }
  
      return NextResponse.json({ message: "Package deleted successfully" });
    } catch (error) {
      return NextResponse.json(
        { error: "Failed to delete package", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }
  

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
  
      const {
        package_id,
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
  
      if (!package_id || !package_name || !price || !currency || !PackageStatus) {
        return NextResponse.json(
          { error: "Required fields missing (package_id, package_name, price, currency, PackageStatus)" },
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
  
      const updateQuery = `
        UPDATE packages
        SET package_name = ?, description = ?, price = ?, currency = ?, duration_days = ?, 
            Selectdperson = ?, packageEndDate = ?, AccessUserDetails = ?, unaccessUserDetails = ?, 
            DiscountofPackage = ?, PackageStatus = ?, Blockedusercount = ?
        WHERE package_id = ?
      `;
  
      const [result] = await connection.execute(updateQuery, [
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
        package_id,
      ]);
  
      if (result.affectedRows === 0) {
        return NextResponse.json({ error: "Package not found" }, { status: 404 });
      }
  
      return NextResponse.json({ message: "Package updated successfully" });
    } catch (error) {
      return NextResponse.json(
        { error: "Failed to update package", details: error.message },
        { status: 500 }
      );
    } finally {
      if (connection) await connection.end();
    }
  }
  