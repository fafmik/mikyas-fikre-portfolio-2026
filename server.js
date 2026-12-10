const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve portfolio website files
app.use(express.static(__dirname));

// Images folder
const imagesFolder = path.join(__dirname, "images");

// Create images folder if it does not exist
if (!fs.existsSync(imagesFolder)) {
  fs.mkdirSync(imagesFolder, { recursive: true });
}

// API: Get gallery images
app.get("/api/images", (req, res) => {
  fs.readdir(imagesFolder, (err, files) => {
    if (err) {
      return res.status(500).json({
        error: "Could not load images",
      });
    }

    const images = files
      .filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
      .map((file) => "images/" + file);

    res.json(images);
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log("Portfolio Server Started!");
  console.log("http://localhost:" + PORT);
});
