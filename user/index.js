const express = require("express");

const app = express();

app.use("/", (req, res, next) => {
  return res.status(200).json("I am from User service");
});

app.listen(8002, () => {
  console.log("User service is listening to port 8002");
});
