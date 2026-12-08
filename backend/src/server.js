import express from "express";
import "dotenv/config";
import checkDatabaseConnection from "./utils/checkDatabaseConnection.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

checkDatabaseConnection();

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.listen(PORT, () => {
    console.log(`\nServer listening on http://localhost:${PORT}`);
});