const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const port = 3000;
const userRouter = require("./routes/index");
app.use("/api/v1", userRouter);
app.listen(port);