import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import mysql from "mysql2/promise"; // Import mysql2 for database connection

async function refreshAccessToken(token) {
    try {
        const response = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                client_id: process.env.GOOGLE_CLIENT_ID,
                client_secret: process.env.GOOGLE_CLIENT_SECRET,
                refresh_token: token.refreshToken,
                grant_type: "refresh_token",
            }),
        });

        const refreshedTokens = await response.json();
        if (!response.ok) {
            throw new Error(`Failed to refresh token: ${JSON.stringify(refreshedTokens)}`);
        }

        return {
            ...token,
            accessToken: refreshedTokens.access_token,
            accessTokenExpires: Date.now() + refreshedTokens.expires_in * 1000,
            refreshToken: refreshedTokens.refresh_token || token.refreshToken,
        };
    } catch (error) {
        console.error("Error refreshing access token:", error);
        return { ...token, error: "RefreshAccessTokenError" };
    }
}

// Database connection function
async function connectDB() {
    return await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });
}

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
    ],
    callbacks: {
        async jwt({ token, account, profile }) {
            console.log("JWT Callback - Token before:", token);

            if (account) {
                try {
                    const connection = await connectDB();

                    await connection.execute(
                        `INSERT INTO usersreg (username, email, password) VALUES (?, ?, ?)
                        ON DUPLICATE KEY UPDATE username = VALUES(username)`,
                        [profile.name, profile.email, ""]
                    );
                    
                    await connection.end();
                } catch (error) {
                    console.error("Database Error:", error);
                }

                return {
                    accessToken: account.access_token,
                    refreshToken: account.refresh_token,
                    accessTokenExpires: account.expires_at * 1000,
                    user: profile,
                };
            }

            if (Date.now() < token.accessTokenExpires) {
                console.log("Token still valid.");
                return token;
            }

            console.log("Access token expired, refreshing...");
            return await refreshAccessToken(token);
        },

        async session({ session, token }) {
            console.log("Session Callback - Token:", token);
            session.user = token.user;
            session.accessToken = token.accessToken;
            session.error = token.error || null;
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
    debug:true,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
