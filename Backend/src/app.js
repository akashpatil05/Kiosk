const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/auth", require("./modules/auth/auth.routes"));
app.use("/api/users", require("./modules/users/user.routes"));
app.use("/api/documents", require("./modules/documents/document.routes"));
app.use("/api/services", require("./modules/services/service.routes"));
app.use("/api/applications", require("./modules/applications/application.routes"));

module.exports = app;