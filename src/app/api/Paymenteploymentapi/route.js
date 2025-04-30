import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function POST(req) {
  let connection;
  try {
    const formData = await req.formData();
    const RegisterNumber = formData.get("RegisterNumber");

    if (!RegisterNumber) {
      return NextResponse.json(
        { error: "RegisterNumber is required" },
        { status: 400 }
      );
    }

    connection = await createConnection();
    await connection.execute('SET SQL_SAFE_UPDATES = 0');
    const [expiredResult] = await connection.execute(
      `UPDATE sampletransaction
       SET userPaymentStatus = 'Inactive'   
       WHERE expireddate < CURRENT_DATE
         AND status = 'success'
         AND userPaymentStatus != 'Inactive'`
    );
    const [accountUpdate] = await connection.execute(
      `UPDATE users u
LEFT JOIN (
  SELECT 
    RegisterNumber, 
    productinfo, 
    selectcount, 
    blockedcount
  FROM sampletransaction
  WHERE LOWER(userPaymentStatus) = 'active'
    AND LOWER(status) = 'success'
    AND RegisterNumber = ?
  ORDER BY created_at DESC
  LIMIT 1
) st ON u.Rigsternumber = st.RegisterNumber
SET 
  u.Account_Type = COALESCE(st.productinfo, 'Free'),
  u.Select_count = COALESCE(st.selectcount, 0),
  u.Blocked_count = COALESCE(st.blockedcount, 0)
WHERE u.Rigsternumber = ?;
`,
      [RegisterNumber, RegisterNumber]
    );
    

    const [selectResult] = await connection.execute(
      `SELECT 
        st.RegisterNumber, 
        st.productinfo,
        st.userPaymentStatus, 
        u.id, 
        u.Rigsternumber, 
        u.Account_Type,
        p.package_name,
        Blockedusercount,
        Selectdperson,
        p.description AS package_description,
        p.AccessUserDetails,
        p.unaccessUserDetails
      FROM sampletransaction st
      JOIN users u 
        ON st.RegisterNumber = u.Rigsternumber
      JOIN packages p
        ON st.productinfo = p.package_name
      WHERE st.status = 'Success'
        AND st.RegisterNumber = ?`,
      [RegisterNumber]
    );

    await connection.execute('SET SQL_SAFE_UPDATES = 1');

    return NextResponse.json(
      {
        message: `Updated ${expiredResult.affectedRows} expired transaction(s), and ${accountUpdate.affectedRows} user account(s).`,
        selectResult
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating transactions:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update transactions" },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}
