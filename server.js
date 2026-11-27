
const express = require("express");

const app = express();
app.use(express.json());

const licenses = {
  "OMAR-123": {
    active: true,
    expires: "2031-12-31"
  },
  "OMAR-456": {
    active: true,
    expires: "2031-12-31"
  },
  "OMAR-789": {
    active: true,
    expires: "2031-12-31"
  }
};

// Server status
app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "License Server is Running!"
  });
});

// License login
app.post("/api/login", (req, res) => {
  const key = req.body?.license_key;
  const license = licenses[key];

  if (!license || !license.active) {
    return res.status(401).json({
      success: false,
      message: "Invalid license"
    });
  }

  const expiry = new Date(license.expires + "T23:59:59Z");

  if (Date.now() > expiry.getTime()) {
    return res.status(401).json({
      success: false,
      message: "License expired"
    });
  }

  return res.json({
    success: true,
    message: "Login successful",
    expires_at: license.expires
  });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
