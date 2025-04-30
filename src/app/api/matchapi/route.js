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
                ubd.id AS user_id,
                ubd.register_number,
                ubd.age,
                ubd.height,
                ubd.marital_status,
                ubd.mother_language,
                ubd.physical_status,
                ubd.body_type,
                ubd.complexion,
                ubd.date_of_birth,
                uad.about_me,
                uad.image_url,
                uad.created_at AS profile_created_at,
                ri.religion, ri.cast, ri.subcast, ri.gothram, ri.star, ri.rassi, ri.dosham,ri.doahamname,
                fi.familystatus, fi.familyvalue, fi.familytype,
                ei.Higher_education, ei.employee_type, ei.employee_company_details,
                ei.additionaldegree, ei.money_type, ei.salary_duration,
                ei.country AS employment_country, ei.city AS employment_city, ei.citizenship, ei.workname,
                ci.contact_person_name, ci.convenient_name, ci.convenient_time, 
                ci.contact_number, ci.street, ci.city AS contact_city, ci.country AS contact_country, ci.pincode,
                us.gender,
                us.Account_Type,

                -- Match/Non-Match Reasons
                CONCAT_WS(', ',
                    CASE WHEN ubd.age BETWEEN 
                        CAST(SUBSTRING_INDEX(p.PreferenceAge, '-', 1) AS SIGNED) 
                        AND 
                        CAST(SUBSTRING_INDEX(p.PreferenceAge, '-', -1) AS SIGNED) 
                    THEN 'Age Matched' ELSE 'Age Not Matched' END,
                    CASE WHEN ubd.height = p.PreferenceHeight THEN 'Height Matched' ELSE 'Height Not Matched' END,
                    CASE WHEN ubd.marital_status = p.PreferenceMaritalStatus THEN 'Marital Status Matched' ELSE 'Marital Status Not Matched' END,
                    CASE WHEN ubd.physical_status = p.PreferencePhysicalStatus THEN 'Physical Status Matched' ELSE 'Physical Status Not Matched' END,
                    CASE WHEN ubd.mother_language = pr.preferencemothertongue THEN 'Mother Language Matched' ELSE 'Mother Language Not Matched' END,
                    CASE WHEN ri.religion = pr.preferencereligion THEN 'Religion Matched' ELSE 'Religion Not Matched' END,
                    CASE WHEN ri.cast = pr.preferencecast THEN 'Cast Matched' ELSE 'Cast Not Matched' END,
                    CASE WHEN ri.subcast = pr.preferencesubcast THEN 'Subcast Matched' ELSE 'Subcast Not Matched' END,
                    CASE WHEN ri.star = pr.preferencesatrt THEN 'Star Matched' ELSE 'Star Not Matched' END,
                    CASE WHEN ri.rassi = pr.preferencerassi THEN 'Rassi Matched' ELSE 'Rassi Not Matched' END,
                    CASE WHEN ri.dosham = pr.preferencedosham THEN 'Dosham Matched' ELSE 'Dosham Not Matched' END
                ) AS match_reason

            FROM user_basic_details ubd
            LEFT JOIN user_additional_details uad ON ubd.register_number = uad.Rigsternumber
            LEFT JOIN religion_information ri ON ubd.register_number = ri.Rigsternumber
            LEFT JOIN family_information fi ON ubd.register_number = fi.Rigsternumber
            LEFT JOIN employment_information ei ON ubd.register_number = ei.Rigsternumber
            LEFT JOIN contact_information ci ON ubd.register_number = ci.Rigsternumber
            LEFT JOIN users us ON ubd.register_number = us.Rigsternumber
            LEFT JOIN preferences p ON p.Rigsternumber = ?
            LEFT JOIN preferencesrelgoud pr ON p.Rigsternumber = pr.Rigsternumber

            WHERE EXISTS (
                SELECT 1 
                FROM preferences p
                JOIN preferencesrelgoud pr ON p.Rigsternumber = pr.Rigsternumber
                WHERE pr.Rigsternumber = ?
                AND (
                    ubd.age BETWEEN 
                        CAST(SUBSTRING_INDEX(p.PreferenceAge, '-', 1) AS SIGNED) 
                        AND 
                        CAST(SUBSTRING_INDEX(p.PreferenceAge, '-', -1) AS SIGNED)
                    OR ubd.height = p.PreferenceHeight
                    OR ubd.marital_status = p.PreferenceMaritalStatus
                    OR ubd.physical_status = p.PreferencePhysicalStatus
                    OR ubd.mother_language = pr.preferencemothertongue
                    OR ri.religion = pr.preferencereligion
                    OR ri.cast = pr.preferencecast
                    OR ri.subcast = pr.preferencesubcast
                    OR ri.star = pr.preferencesatrt
                    OR ri.rassi = pr.preferencerassi
                    OR ri.dosham = pr.preferencedosham
                )
            );
        `;

        const [rows] = await connection.execute(query, [registerNumber, registerNumber]);

        if (!rows.length) {
            return NextResponse.json({ message: "No matching records found", match_reason: "All conditions not met" }, { status: 200 });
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
