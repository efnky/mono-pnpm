const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("mono-pnpm-web up"));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("mono-pnpm-web listening on " + port));
