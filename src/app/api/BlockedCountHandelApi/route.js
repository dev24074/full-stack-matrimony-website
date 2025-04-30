import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";  // Adjust the import if necessary

export async function GET(req) {
  let connection;
  try {
    // Extracting blocked_user_id from the query string
    const { searchParams } = new URL(req.url);
    const blocked_user_id = searchParams.get("blocked_user_id");

    // Check if blocked_user_id is provided
    if (!blocked_user_id) {
      return NextResponse.json(
        { error: "blocked_user_id is required" },
        { status: 400 }
      );
    }

    // Create a connection to the MySQL database (adjust the connection parameters as needed)
    connection = await createConnection({
      host: 'localhost', // Your DB host
      user: 'your_db_user', // Your DB username
      password: 'your_db_password', // Your DB password
      database: 'your_db_name', // Your DB name
    });
    console.log("Connected to the database");

    // Query to update the TotalBlockcount for the specified user
    const updateQuery = `
      UPDATE blockeddetails bd
      JOIN sampletransaction st
        ON st.RegisterNumber = bd.blocked_user_id
      LEFT JOIN blockeddetails bd2
        ON st.RegisterNumber = bd2.blocked_user_id
      SET 
        bd.TotalBlockcount = IFNULL(bd2.TotalBlockcount, 0) + st.blockedcount
      WHERE 
        st.status = 'Success'
        AND st.userPaymentStatus = 'Active'
        AND bd.blocked_user_id = ?;
    `;

    // Execute the update query
    const [result] = await connection.execute(updateQuery, [blocked_user_id]);
    console.log("TotalBlockcount updated for blocked_user_id:", blocked_user_id);

    // Respond with a success message and the affected rows count
    return NextResponse.json(
      {
        message: `TotalBlockcount updated successfully for user: ${blocked_user_id}`,
        affectedRows: result.affectedRows
      },
      { status: 200 }
    );
  } catch (error) {
    // Handle database errors
    console.error("Database error:", error);
    return NextResponse.json(
      { error: "Failed to update TotalBlockcount", details: error.message },
      { status: 500 }
    );
  } finally {
    // Close the connection after the query is executed
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}
