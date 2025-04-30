import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
    let connection;
    try {
        const { searchParams } = new URL(req.url);
        const registerNumber = searchParams.get("register_number");

        if (!registerNumber) {
            return NextResponse.json(
                { error: "register_number is required" },
                { status: 400 }
            );
        }

        connection = await createConnection();

        const query = `
            SELECT 
                ubd.register_number,
                ubd.age AS user_age,
                ci.country AS user_country,
                ri.religion AS user_religion,
                ri.cast AS user_cast,
                pr.preferencereligion AS preferred_religion,
                pr.preferencecast AS preferred_cast,
                p.PreferenceAge AS preferred_age,
                p.Citizenship AS preferred_citizenship
            FROM user_basic_details ubd
            LEFT JOIN contact_information ci ON ubd.register_number = ci.Rigsternumber
            LEFT JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber
            LEFT JOIN preferencesrelgoud pr ON ubd.register_number = pr.Rigsternumber
            LEFT JOIN preferences p ON ubd.register_number = p.Rigsternumber
        `;

        const [rows] = await connection.execute(query);

        if (!rows.length) {
            return NextResponse.json(
                { message: "No matching records found" },
                { status: 200 }
            );
        }

        let matchedUsers = [];

        rows.forEach(user => {
            let matchReasons = [];

            if (user.preferred_religion && user.preferred_religion.includes(user.user_religion)) {
                matchReasons.push("Religion matched");
            }
            if (user.preferred_cast && user.preferred_cast.includes(user.user_cast)) {
                matchReasons.push("Caste matched");
            }

            if (user.user_age >= user.preferred_age - 5 && user.user_age <= user.preferred_age + 5) {
                matchReasons.push("Age matched");
            }
            if (user.user_country === user.preferred_citizenship) {
                matchReasons.push("Country & Citizenship matched");
            }
            if (matchReasons.length > 0) {
                matchedUsers.push({
                    register_number: user.register_number,
                    match_reasons: matchReasons
                });
            }
        });

        return NextResponse.json(
            { matchedUsers },
            { status: 200 }
        );

    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch data" },
            { status: 500 }
        );
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}
