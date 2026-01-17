const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const sequelize = require("./db");
const AIRoute = require("./routes/AIRoute");
const userRoute = require("./routes/UserRoute");
const adminUserRoute = require("./routes/AdminUserRoute");
const glbRoute = require("./routes/GlbRoute");
const agreementList = require("./routes/AgreementRoutes");
const participantRoute = require("./routes/ParticipantRoute");
const backOfficeRoute = require("./routes/BackOfficeRoute");
const docRoute = require("./routes/documentRoute");
const blogRoute = require("./routes/BlogRoute");
const blogAssetsRoute = require("./routes/BlogAssetsRoute");
const crypto = require("crypto");
// Generate 32 random bytes (256 bits)
const key = crypto.randomBytes(32);

// Convert the binary data to Base64 (safe for storage in .env)
const keyBase64 = key.toString("base64");
// console.log(keyBase64);

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

app.use(cors());

// Handle preflight requests
// app.options("*", (req, res) => {
//   res.header("Access-Control-Allow-Origin", "*");
//   res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
//   res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   res.header("Access-Control-Allow-Credentials", "true");
//   res.sendStatus(200);
// });

app.use(bodyParser.json({ limit: "20mb" })); // Parse JSON request bodies
app.use("/uploads", express.static(process.env.FILESTORAGEFOLDER));

app.use("/file", docRoute);
app.use("/api", AIRoute);

app.use("/global", glbRoute);
app.use("/user", userRoute);
app.use("/admin-user", adminUserRoute);
app.use("/agreement", agreementList);
app.use("/agreement", participantRoute);

app.use("/back-office", backOfficeRoute);
app.use("/blog", blogRoute);
app.use("/blog-assets", blogAssetsRoute);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Admin APIs" });
});

// Start server
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
