import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function GET(req) {
    let connection;
    try {
        const { searchParams } = new URL(req.url);
        const registerNumber = searchParams.get("registerNumber");

        if (!registerNumber) {
            return NextResponse.json({ error: "Missing registerNumber" }, { status: 400 });
        }

        connection = await createConnection();
        
        const query = `
            SELECT 
                ubd.register_number, 
                ubd.age, 
                ubd.height, 
                uad.image_url,
                ri.cast
            FROM user_basic_details ubd
            JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber
            JOIN user_additional_details uad ON ubd.register_number = uad.Rigsternumber
            WHERE ubd.register_number = ?;
        `;

        const [rows] = await connection.execute(query, [registerNumber]);

        if (rows.length === 0) {
            return NextResponse.json({ message: "No records found" }, { status: 404 });
        }

        return NextResponse.json(rows[0], { status: 200 });

    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch data" }, { status: 500 });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
}
