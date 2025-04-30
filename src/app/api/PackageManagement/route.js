import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET() {
  try {
    const db = await createConnection();

    const [rows] = await db.query(`
      SELECT 
        st.RegisterNumber, 
        st.status, 
        st.expireddate, 
        st.userPaymentStatus, 
        st.productinfo, 
        p.package_name, 
        p.description, 
        p.price, 
        p.currency, 
        p.duration_days, 
        p.packageEndDate, 
        p.DiscountofPackage, 
        p.Packagestatus
      FROM sampletransaction st
      JOIN packages p
        ON st.productinfo = p.package_name
      WHERE st.status = 'success'
        AND st.userPaymentStatus = 'Active'
    `);

    await db.query(`
      SET SQL_SAFE_UPDATES = 0;

      UPDATE sampletransaction
      SET userPaymentStatus = 'Inactive'
      WHERE expireddate < CURRENT_DATE
        AND status = 'success'
        AND userPaymentStatus != 'Inactive';

      SET SQL_SAFE_UPDATES = 1;
    `);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Error fetching or updating packages:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch or update packages" }, { status: 500 });
  }
}
