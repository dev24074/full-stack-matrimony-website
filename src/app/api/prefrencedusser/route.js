import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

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
                pr.id AS preferencesrelgoud_id,
                pr.Rigsternumber,
                pr.preferencereligion,
                pr.preferencecast,
                pr.preferencesubcast,
                pr.preferencemothertongue,
                pr.preferencesatrt,
                pr.preferencerassi,
                pr.preferencedosham,
                pr.preferencetime,
                pr.doshamname,
                p.id AS preferences_id,
                p.PreferenceAge,
                p.PreferenceHeight,
                p.PreferenceMaritalStatus,
                p.PreferencePhysicalStatus,
                p.FoodType,
                p.HomeType,
                p.Citizenship,
                p.EducationType,
                p.Occupation,
                p.created_at,
                p.Salary
            FROM preferencesrelgoud pr
            JOIN preferences p ON pr.Rigsternumber = p.Rigsternumber
            WHERE pr.Rigsternumber = ?;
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
