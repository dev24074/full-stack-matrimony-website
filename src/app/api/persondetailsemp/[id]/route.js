import { NextResponse } from "next/server";
import { createConnection } from "../../../../database/sql";

export async function PUT(req) {
    let connection;
    try {
        const contentType = req.headers.get("content-type") || "";
        if (!contentType.includes("multipart/form-data")) {
            return NextResponse.json(
                { error: "Invalid content type. Expected multipart/form-data" },
                { status: 400 }
            );
        }

        const formData = await req.formData();
        console.log("Received form data:");
        for (const pair of formData.entries()) {
            console.log(pair[0], ":", pair[1]);
        }

        const id = formData.get("id");
        const Rigsternumber = formData.get("Rigsternumber");
        const Higher_education = formData.get("Higher_education");
        const employee_type = formData.get("employee_type");
        const employee_company_details = formData.get("employee_company_details");
        const money_type = formData.get("money_type");
        const salary_duration = formData.get("salary_duration");
        const country = formData.get("country");
        const city = formData.get("city");
        const citizenship = formData.get("citizenship");
        const workname = formData.get("workname");

        let additionaldegree = formData.getAll("additionaldegree");
        if (additionaldegree.length === 1) {
            try {
                additionaldegree = JSON.parse(additionaldegree[0]);
            } catch {
                additionaldegree = [additionaldegree[0]]; 
            }
        }

        additionaldegree = JSON.stringify(additionaldegree); 

        if (!id) {
            return NextResponse.json(
                { error: "id is required" },
                { status: 400 }
            );
        }

        connection = await createConnection();
        console.log("Connected to the database");

        const [existingRecord] = await connection.execute(
            "SELECT id FROM employment_information WHERE id = ?",
            [id]
        );

        if (existingRecord.length === 0) {
            await connection.end();
            return NextResponse.json(
                { error: "Record not found. Update failed." },
                { status: 404 }
            );
        }

        await connection.execute(
            `UPDATE employment_information 
            SET Rigsternumber = ?, Higher_education = ?, employee_type = ?, 
                employee_company_details = ?, additionaldegree = ?, money_type = ?, 
                salary_duration = ?, country = ?, city = ?, citizenship = ?, workname = ?
            WHERE id = ?`,
            [
                Rigsternumber, Higher_education, employee_type, employee_company_details,
                additionaldegree, money_type, salary_duration, country, city, citizenship, workname, id
            ]
        );

        console.log("Data updated successfully");
        return NextResponse.json(
            { message: "Data updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to update data", details: error.message },
            { status: 500 }
        );
    } finally {
        if (connection) {
            await connection.end();
            console.log("Database connection closed");
        }
    }
}
