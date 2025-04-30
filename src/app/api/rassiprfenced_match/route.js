import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
    let connection;
    try {
        const { searchParams } = new URL(req.url);
        const register_number1 = searchParams.get("register_number1");
        const register_number2 = searchParams.get("register_number2");

        if (!register_number1 || !register_number2) {
            return NextResponse.json(
                { error: "Both register numbers are required" },
                { status: 400 }
            );
        }

        connection = await createConnection();

        const [result] = await connection.execute(
            `SELECT 
                p1.Rigsternumber AS RegisterNumber1, 
                p2.Rigsternumber AS RegisterNumber2,
                JSON_OBJECT(
                    'preferencereligion', JSON_CONTAINS(p1.preferencereligion, p2.preferencereligion),
                    'preferencecast', JSON_CONTAINS(p1.preferencecast, p2.preferencecast),
                    'preferencesubcast', JSON_CONTAINS(p1.preferencesubcast, p2.preferencesubcast),
                    'preferencemothertongue', JSON_CONTAINS(p1.preferencemothertongue, p2.preferencemothertongue),
                    'preferencesatrt', JSON_CONTAINS(p1.preferencesatrt, p2.preferencesatrt),
                    'preferencerassi', JSON_CONTAINS(p1.preferencerassi, p2.preferencerassi),
                    'preferencedosham', JSON_CONTAINS(p1.preferencedosham, p2.preferencedosham),
                    'preferencetime', JSON_CONTAINS(p1.preferencetime, p2.preferencetime),
                    'doshamname', JSON_CONTAINS(p1.doshamname, p2.doshamname)
                ) AS MatchingCriteria
            FROM 
                preferencesrelgoud p1
            JOIN 
                preferencesrelgoud p2 
                
            ON 
                p1.Rigsternumber != p2.Rigsternumber
            WHERE 
                (p1.Rigsternumber = ? AND p2.Rigsternumber = ?)
                OR 
                (p1.Rigsternumber = ? AND p2.Rigsternumber = ?);`,
            [register_number1, register_number2, register_number2, register_number1]
        );

        await connection.end();

        if (result.length === 0) {
            return NextResponse.json(
                { error: "No matching criteria found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { data: result[0] },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: error.message || "Failed to retrieve matching data" },
            { status: 500 }
        );
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}