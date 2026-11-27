const express = require("express");

const app = express();
app.use(express.json());

const licenses = {
  "OMAR-123": {
    active: true,
    expires: "2026-12-31"
  }
};

app.get("/", (req, res) => {
  res.send("License Server is Running!");
});

app.post("/api/login", (req, res) => {
  const { license_key } = req.body;
  const license = licenses[license_key];

  if (!license || !license.active) {
    return res.status(401).json({
      success: false,
      message: "Invalid license"
    });
  }

  if (new Date(license.expires) < new Date()) {
    return res.status(401).json({
      success: false,
      message: "License expired"
    });
  }

  res.json({
    success: true,
    message: "Login successful",
    expires_at: license.expires
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
