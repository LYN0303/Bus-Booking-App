const express = require("express");
const https = require("https");
const fs = require("fs");
const path = require("path");

const app = express();
require("dotenv").config();

// DB
require("./config/dbConfig");

// Middlewares
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/usersRoute"));
app.use("/api/buses", require("./routes/busesRoute"));
app.use("/api/bookings", require("./routes/bookingsRoute"));

// Production (Vite)
if (process.env.NODE_ENV === "production") {
  const distPath = path.join(__dirname, "..", "frontend", "dist");
  app.use(express.static(distPath));

  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// HTTPS Configuration
const PORT = process.env.PORT || 5050;

if (process.env.NODE_ENV !== "production") {
  const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, "ssl", "key.pem")),
    cert: fs.readFileSync(path.join(__dirname, "ssl", "cert.pem"))
  };

  const httpsServer = https.createServer(sslOptions, app);
  
  httpsServer.listen(PORT, () => {
    console.log(`HTTPS Server running on https://localhost:${PORT}`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}