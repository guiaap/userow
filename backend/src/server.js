import express from "express";
import cors from "cors";
import "dotenv/config";
import checkDatabaseConnection from "./utils/checkDatabaseConnection.js";
import errorHandler from "./middlewares/error.middleware.js";
import usersRoutes from "./routes/users.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

checkDatabaseConnection();

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.use("/users", usersRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`\nServer listening on http://localhost:${PORT}`);
});