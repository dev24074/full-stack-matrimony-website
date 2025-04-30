import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
    let connection;
    try {
        const { searchParams } = new URL(req.url);
        const registerNumber = searchParams.get("register_number");

        if (!registerNumber) {
            return NextResponse.json({ error: "register_number is required" }, { status: 400 });
        }
        
        connection = await createConnection();
        const query = `
            SELECT 
                p.id AS preference_id,
                p.Rigsternumber,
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
                p.Salary,
                pr.id AS preferencesrelgoud_id,
                pr.preferencereligion,
                pr.preferencecast,
                pr.preferencesubcast,
                pr.preferencemothertongue,
                pr.preferencesatrt,
                pr.preferencerassi,
                pr.preferencedosham,
                pr.preferencetime,
                pr.doshamname
            FROM preferences p
            LEFT JOIN preferencesrelgoud pr ON p.Rigsternumber = pr.Rigsternumber
            WHERE p.Rigsternumber = ?;
        `;

        const [rows] = await connection.execute(query, [registerNumber]);

        if (!rows.length) {
            return NextResponse.json(
                { message: "No matching records found", match_reason: "All conditions not met" },
                { status: 200 }
            );
        }

        // Extract first result
        const data = rows[0];

        // Convert specific fields into structured arrays
        const parseArray = (value) => 
            value ? String(value).split(",").map(item => item.trim()) : [];

        const parseAgeArray = (value) => 
            value ? String(value).split(",").map(item => parseInt(item.trim(), 10)).filter(age => !isNaN(age)) : [];

        // Format response data
        const formattedData = {
            ...data,
            PreferenceAge: parseAgeArray(data.PreferenceAge),
            Occupation: parseArray(data.Occupation),
            preferencereligion: parseArray(data.preferencereligion).map(religion => religion.toLowerCase()),
            preferencecast: parseArray(data.preferencecast),
            preferencesubcast: parseArray(data.preferencesubcast),
            preferencemothertongue: parseArray(data.preferencemothertongue),
            preferencesatrt: parseArray(data.preferencesatrt),
            preferencerassi: parseArray(data.preferencerassi),
            preferencedosham: parseArray(data.preferencedosham),
            preferencetime: parseArray(data.preferencetime),
            doshamname: parseArray(data.doshamname)
        };

        return NextResponse.json(formattedData, { status: 200 });

    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json({ error: "Failed to fetch data", details: error.message }, { status: 500 });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
}
