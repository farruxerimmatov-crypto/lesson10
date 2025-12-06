const express = require("express");
const cors = require("cors");
const dataRouter = require("./router/data.routes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4020;
app.use(express.json())
app.use(cors())


app.use(dataRouter)

app.listen(PORT, () => {
  console.log("Servr is running at: " + PORT);
});
