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
        const religion = formData.get("religion");
        const cast = formData.get("cast");
        const subcast = formData.get("subcast");
        const gothram = formData.get("gothram");
        const star = formData.get("star");
        const rassi = formData.get("rassi");
        const dosham = formData.get("dosham");

        if (!id) {
            return NextResponse.json(
                { error: "id is required" },
                { status: 400 }
            );
        }

        connection = await createConnection();
        console.log("Connected to the database");

        const [existingRecord] = await connection.execute(
            "SELECT id FROM religion_information WHERE id = ?",
            [id]
        );

        if (existingRecord.length === 0) {
            await connection.end();
            return NextResponse.json(
                { error: "Record not found. Update failed." },
                { status: 404 }
            );
        }

        // Corrected order of values in UPDATE query
        await connection.execute(
            `UPDATE religion_information 
            SET Rigsternumber = ?, religion = ?, cast = ?, subcast = ?, gothram = ?, star = ?, rassi = ?, dosham = ? 
            WHERE id = ?`,
            [Rigsternumber, religion, cast, subcast, gothram, star, rassi, dosham, id]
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
