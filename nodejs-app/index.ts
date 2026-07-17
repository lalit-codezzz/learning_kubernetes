import http from "http";
import express from "express";

const app = express();

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "App working fine!",
  });
});

const server = http.createServer(app);

server.listen(3000, () => console.log("Server is running on port: " + 3000));
