const express = require("express");
const app = express();

app.use("/skins", express.static("./skins"));
app.use("/capes", express.static("./capes"));

app.listen(3000, () => {
  console.log("Skin server running on http://localhost:3000");
});
