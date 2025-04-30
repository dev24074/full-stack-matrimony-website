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
        const contact_person_name = formData.get("contact_person_name");
        const convenient_name = formData.get("convenient_name");
        const convenient_time = formData.get("convenient_time");
        const contact_number = formData.get("contact_number");
        const street = formData.get("street");
        const city = formData.get("city");
        const country = formData.get("country");
        const pincode = formData.get("pincode");
        if (!id) {
            return NextResponse.json(
                { error: "id is required" },
                { status: 400 }
            );
        }

        connection = await createConnection();
        console.log("Connected to the database");
        const [existingRecord] = await connection.execute(
            "SELECT id FROM contact_information WHERE id = ?",
            [id]
        );

        if (existingRecord.length === 0) {
            await connection.end();
            return NextResponse.json(
                { error: "Record not found. Update failed." },
                { status: 404 }
            );
        }
        if (Rigsternumber) {
            const [existingRigster] = await connection.execute(
                "SELECT id FROM contact_information WHERE Rigsternumber = ? AND id != ?",
                [Rigsternumber, id]
            );

            if (existingRigster.length > 0) {
                await connection.end();
                return NextResponse.json(
                    { error: "Rigsternumber already exists. Choose a different one." },
                    { status: 400 }
                );
            }
        }
        await connection.execute(
            `UPDATE contact_information 
            SET Rigsternumber = ?, contact_person_name = ?, convenient_name = ?, 
                contact_number = ?, convenient_time = ?, street = ?, 
                city = ?, country = ?, pincode = ? 
            WHERE id = ?`,
            [Rigsternumber, contact_person_name, convenient_name, contact_number, 
            convenient_time, street, city, country, pincode, id]
        );

        console.log("Data updated successfully");
        return NextResponse.json(
            { message: "Data updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update Error:", error);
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
