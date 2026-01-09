const express = require("express");
const userRoutes = require("./routes/user.routes");
const rateLimiter = require("./middlewares/rateLimit");

const app = express();
app.use(express.json());
app.use(rateLimiter);

app.use("/api/auth", require("./routes/auth.routes"));

app.use("/api/users", userRoutes);

module.exports = app;
