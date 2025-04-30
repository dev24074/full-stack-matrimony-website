import { NextResponse } from "next/server";
import { createConnection } from "../../../database/sql";

export async function GET(req) {
    let connection;

    try {
        const { searchParams } = new URL(req.url);
        const registerNumber = searchParams.get("registerNumber");

        console.log("Received request for registerNumber:", registerNumber);

        connection = await createConnection();
        console.log("Database connection established");

        const [preferences] = await connection.execute(
            `SELECT p.PreferenceAge, p.EducationType, pr.preferencereligion, pr.preferencecast
             FROM preferences p
             LEFT JOIN preferencesrelgoud pr ON p.Rigsternumber = pr.Rigsternumber
             WHERE p.Rigsternumber = ?`,
            [registerNumber]
        );

        console.log("Fetched preferences:", preferences);

        if (!preferences.length) {
            console.error("No preferences found for:", registerNumber);
            return NextResponse.json({ message: "Preferences not found" }, { status: 404 });
        }
        
        let { PreferenceAge, EducationType, preferencereligion, preferencecast } = preferences[0];

        const preferredAges = String(PreferenceAge).split(",").map(age => parseInt(age.trim(), 10));

        const preferredEducationTypes = String(EducationType).split(",").map(type => type.trim());
        const preferredReligions = String(preferencereligion).split(",").map(religion => religion.trim().toLowerCase());

        const preferredCasts = Array.isArray(preferencecast)
            ? preferencecast
            : String(preferencecast).split(",").map(cast => cast.trim());

        console.log("Processed preferred ages:", preferredAges);
        console.log("Processed preferred education types:", preferredEducationTypes);
        console.log("Processed preferred religions:", preferredReligions);
        console.log("Processed preferred castes:", preferredCasts);
        const [users] = await connection.execute(
            `SELECT u.id AS user_id, u.register_number, u.age, r.religion, r.cast, e.Higher_education
            FROM user_basic_details u
            LEFT JOIN religion_information r ON u.register_number = r.Rigsternumber
            LEFT JOIN employment_information e ON u.register_number = e.Rigsternumber`
        );

        console.log("Fetched users:", users);

        await connection.end();

        const matchedUsers = [];
        const unmatchedUsers = [];

        users.forEach(user => {
            let matchReasons = [];
            let mismatchReasons = [];

            if (preferredAges.includes(user.age)) {
                matchReasons.push("Age Matched");
            } else {
                mismatchReasons.push("Age Mismatch");
            }

            if (preferredReligions.includes(user.religion)) {
                matchReasons.push("Religion Matched");
            } else {
                mismatchReasons.push("Religion Mismatch");
            }

            if (preferredCasts.includes(user.cast?.trim() || "")) {
                matchReasons.push("Caste Matched");
            } else {
                mismatchReasons.push("Caste Mismatch");
            }

            if (preferredEducationTypes.includes(user.Higher_education?.trim()||"")) {
                matchReasons.push("Education Matched");
            } else {
                mismatchReasons.push("Education Mismatch");
            }

            if (mismatchReasons.length === 0) {
                matchedUsers.push({
                    ...user,
                    is_match: 1,
                    match_reasons: matchReasons.join(", "),
                    mismatch_reasons: "None"
                });
            } else {
                unmatchedUsers.push({
                    ...user,
                    is_match: 0,
                    match_reasons: matchReasons.length > 0 ? matchReasons.join(", ") : "None",
                    mismatch_reasons: mismatchReasons.join(", ")
                });
            }
        });

        return NextResponse.json({
            preferenceDetails: {
                registerNumber,
                preferredAges,
                preferredEducationTypes,
                preferredReligions,
                preferredCasts
            },
            matchedUsers,
            unmatchedUsers
        });

    } catch (error) {
        console.error("Error fetching data:", error);
        return NextResponse.json({ message: "Internal Server Error", error: error.message }, { status: 500 });
    }
}
