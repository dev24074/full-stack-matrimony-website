import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET() {
    let connection;
    try {
        connection = await createConnection();

        const query = `
            SELECT 
                ubd.id AS user_id, 
                ubd.register_number AS Rigsternumber, 
                ri.religion, 
                ri.cast,  
                ri.rassi,  
                ri.star, 
                ubd.marital_status, 
                ubd.age,  
                u.Gender,   
                rm.id AS match_id, 
                CASE 
                    WHEN rm.id IS NOT NULL 
                        AND JSON_CONTAINS(pr.preferencecast, JSON_QUOTE(ri.cast)) 
                        AND JSON_CONTAINS(pr.preferencereligion, JSON_QUOTE(ri.religion)) 
                        AND ubd.age BETWEEN 25 AND 30
                    THEN 'Match'
                    ELSE 'No Match'
                END AS MatchStatus
            FROM user_basic_details ubd
            JOIN users u ON ubd.register_number = u.Rigsternumber  
            JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber 
            JOIN preferencesrelgoud pr ON ubd.register_number = pr.Rigsternumber  
            LEFT JOIN rassimatch rm 
                ON ri.rassi = rm.rassi 
                AND ri.star = rm.nakkstra
            WHERE 
                (rm.Boys = 'true' AND u.Gender = 'Male') 
                OR 
                (rm.Girls = 'true' AND u.Gender = 'Female')
            LIMIT 1000
        `;

        const [rows] = await connection.execute(query);

        if (rows.length === 0) {
            return NextResponse.json({ message: "No records found" }, { status: 404 });
        }

        return NextResponse.json(rows, { status: 200 });

    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch data" }, { status: 500 });

    } finally {
        if (connection) {
            await connection.end();
        }
    }
}
