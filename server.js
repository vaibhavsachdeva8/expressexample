const express = require("express");
const app = express();
const port = 8000;

const routes = require("./routes/index");

routes(app);
app.listen(port, () => {
  console.log(`Server Started..! http://localhost:${port}`);
});
