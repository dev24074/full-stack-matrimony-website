import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql"; 

export async function POST(request) {
  let db;

  try {
    const formData = await request.formData();
    const paymentLink = formData.get("paymentLink");
    const status = formData.get("status") || "Failed";
    const tokenPaypal = formData.get("TokenPaypal") || "Failed";
    console.log("Received values:", {
      paymentLink,
      status,
      tokenPaypal,
    });
    if (!paymentLink) {
      return NextResponse.json(
        { error: "Missing paymentLink" },
        { status: 400 }
      );
    }

    db = await createConnection();

    const [result] = await db.execute(
      `
      UPDATE sampletransaction 
      SET status = ?, TokenPaypal = ? 
      WHERE paymentLink = ?
      `,
      [status, tokenPaypal, paymentLink]
    );
    console.log("Update result:", result);

    if (result.affectedRows === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No matching record found for the provided paymentLink",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Status and TokenPaypal updated successfully",
        affectedRows: result.affectedRows,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST Update Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    if (db) await db.end();
  }
}
