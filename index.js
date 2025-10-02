const express = require("express");
const connectDB = require("./db");
const router = require("./routes"); // ✅ Corrected: was './rou'
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use("/", router);

// Only start server in normal mode (not during tests)
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 3000;

  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  });
}

module.exports = app; // ✅ Needed for testing
