const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const dataFilePath = process.env.DATA_FILE || "data.json";


app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Get the data
app.get("/data", (req, res) => {
  fs.readFile(dataFilePath, "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error reading data file");
      return;
    }
    res.json(JSON.parse(data));
  });
});

// Update the data
app.post("/data", (req, res) => {
  fs.writeFile(dataFilePath, JSON.stringify(req.body, null, 2), "utf8", err => {
    if (err) {
      res.status(500).send("Error writing data file");
      return;
    }
    res.sendStatus(200);
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

