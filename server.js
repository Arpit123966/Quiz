const express = require("express");
const sql = require("mssql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Database config
const config = {
    user: "azureuser",
    password: "@Arpitjain45",
    server: "quiz91.database.windows.net",
    database: "quiz",
    options: {
        encrypt: true,
        trustServerCertificate: false
    }
};

// ✅ Create connection pool (better performance)
let pool;

async function connectDB() {
    try {
        pool = await sql.connect(config);
        console.log("Connected to Azure SQL");
    } catch (err) {
        console.error("DB Connection Error:", err);
    }
}

connectDB();

// ✅ Home route (fixes blank page)
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// ✅ Get Questions API
app.get("/questions", async (req, res) => {
    try {
        const result = await pool.request().query("SELECT * FROM Questions");
        res.json(result.recordset);
    } catch (err) {
        console.error("Query Error:", err);
        res.status(500).send("Error fetching questions");
    }
});

// ✅ Use Azure PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});