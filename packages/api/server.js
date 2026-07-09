const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("mono-pnpm-api up"));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("mono-pnpm-api listening on " + port));
