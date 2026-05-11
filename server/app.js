const express = require("express");
const session = require("express-session");
const cors = require("cors");

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/student", require("./routes/studentRoutes"));
app.use("/api/staff", require("./routes/staffRoutes"));
app.use("/api/warden", require("./routes/wardenRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));