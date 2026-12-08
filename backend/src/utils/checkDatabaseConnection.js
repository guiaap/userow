import pool from "../config/database.js";

async function checkDatabaseConnection() {

    try {

        const result = await pool.query("SELECT NOW() AS time");

        console.log("\nSuccessfully connected to PostgreSQL.")
        console.log(`Time: ${result.rows[0].time}.`);
        
    } catch (error) {

        console.error(`\nFailed to connect to PostreSQL.\n${error} `);
    }
}

export default checkDatabaseConnection;