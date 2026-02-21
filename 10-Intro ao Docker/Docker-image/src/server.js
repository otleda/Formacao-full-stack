const express = require("express");
const app = express();
const port = 3000;

// Get route for the ""Hello world" message
app.get("/", (req, res) => {
  res.send("Hello World, Adelto Oliveira");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
