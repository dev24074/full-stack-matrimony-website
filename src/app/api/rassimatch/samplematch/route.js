import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function GET(req) {
    let connection;

    try {
        connection = await createConnection();
        const { searchParams } = new URL(req.url);
        const Rigsternumber = searchParams.get("Rigsternumber");

        if (!Rigsternumber) {
            return NextResponse.json({ error: "Rigsternumber is required" }, { status: 400 });
        }

        const query = `
            WITH UserPreferences AS (
                SELECT 
                    pr.Rigsternumber,
                    pr.preferencecast, 
                    pr.preferencereligion, 
                    pr.preferencerassi, 
                    pr.preferencesatrt, 
                    u.Gender
                FROM users u
                JOIN preferencesrelgoud pr ON u.Rigsternumber = pr.Rigsternumber
                WHERE u.Rigsternumber = ?
            )
            SELECT 
                ubd.id AS user_id, 
                ubd.register_number AS Rigsternumber, 
                ri.religion AS matched_religion, 
                ri.cast AS matched_caste,  
                ri.rassi AS matched_rassi,  
                ri.star AS matched_nakshatra, 
                rm.rassi AS match_rassi,
                rm.nakkstra AS match_nakshatra,

                -- User's Preferred Details
                up.preferencecast AS preferred_caste,
                up.preferencereligion AS preferred_religion,
                up.preferencerassi AS preferred_rassi,
                up.preferencesatrt AS preferred_nakshatra,

                ubd.marital_status, 
                ubd.age AS matched_age,  
                u.Gender AS matched_gender,   
                rm.id AS match_id, 

                -- Matching Status
                CASE 
                    WHEN 
                        JSON_CONTAINS(up.preferencecast, JSON_QUOTE(ri.cast)) 
                        AND JSON_CONTAINS(up.preferencereligion, JSON_QUOTE(ri.religion)) 
                        AND JSON_CONTAINS(up.preferencerassi, JSON_QUOTE(ri.rassi))
                        AND JSON_CONTAINS(up.preferencesatrt, JSON_QUOTE(ri.star))
                    THEN 'Match'
                    ELSE 'No Match'
                END AS MatchStatus,

                -- Match Reason
                CASE 
                    WHEN NOT JSON_CONTAINS(up.preferencecast, JSON_QUOTE(ri.cast)) THEN 'Caste does not match'
                    WHEN NOT JSON_CONTAINS(up.preferencereligion, JSON_QUOTE(ri.religion)) THEN 'Religion does not match'
                    WHEN NOT JSON_CONTAINS(up.preferencerassi, JSON_QUOTE(ri.rassi)) THEN 'Rassi does not match'
                    WHEN NOT JSON_CONTAINS(up.preferencesatrt, JSON_QUOTE(ri.star)) THEN 'Nakshatra does not match'
                    ELSE 'Perfect Match'
                END AS MatchReason

            FROM user_basic_details ubd
            JOIN users u ON ubd.register_number = u.Rigsternumber  
            JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber 
            JOIN preferencesrelgoud pr ON ubd.register_number = pr.Rigsternumber  
            LEFT JOIN rassimatch rm 
                ON ri.rassi = rm.rassi 
                AND ri.star = rm.nakkstra
            JOIN UserPreferences up ON 1=1 
            WHERE 
                ((rm.Boys = 'true' AND u.Gender = 'Male') OR (rm.Girls = 'true' AND u.Gender = 'Female'));
        `;

        const [rows] = await connection.execute(query, [Rigsternumber]);

        if (rows.length === 0) {
            return NextResponse.json({ message: "No matching records found" }, { status: 404 });
        }
        const matchedUsers = rows.filter(user => user.MatchStatus === 'Match');

        if (matchedUsers.length === 0) {
            return NextResponse.json({ message: "No matched users found" }, { status: 404 });
        }

        return NextResponse.json(matchedUsers, { status: 200 });

    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch data" }, { status: 500 });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
}
