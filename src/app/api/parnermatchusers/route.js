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
                'PreferenceMaritalStatus', p1.PreferenceMaritalStatus = p2.PreferenceMaritalStatus,
                'PreferencePhysicalStatus', p1.PreferencePhysicalStatus = p2.PreferencePhysicalStatus,
                'FoodType', p1.FoodType = p2.FoodType,
                'HomeType', p1.HomeType = p2.HomeType,
                'Citizenship', p1.Citizenship = p2.Citizenship,
                'EducationType', p1.EducationType = p2.EducationType,
                'Occupation', p1.Occupation = p2.Occupation,
                'PreferenceHeight', p1.PreferenceHeight = p2.PreferenceHeight,
                'PreferenceAge', p1.PreferenceAge = p2.PreferenceAge,
                'Salary', p1.Salary = p2.Salary
            ) AS MatchingCriteria
        FROM 
            preferences p1
        JOIN 
            preferences p2 
        ON 
            (
                p1.PreferenceMaritalStatus = p2.PreferenceMaritalStatus OR
                p1.PreferencePhysicalStatus = p2.PreferencePhysicalStatus OR
                p1.FoodType = p2.FoodType OR
                p1.HomeType = p2.HomeType OR
                p1.Citizenship = p2.Citizenship OR
                p1.EducationType = p2.EducationType OR
                p1.Occupation = p2.Occupation OR
                p1.PreferenceHeight = p2.PreferenceHeight OR
                p1.PreferenceAge = p2.PreferenceAge OR
                p1.Salary = p2.Salary
            )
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