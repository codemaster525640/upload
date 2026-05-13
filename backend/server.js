const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());

/*
CREATE uploads FOLDER
*/
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

/*
STATIC ACCESS
*/
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/*
MULTER STORAGE
*/
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/*
HOME ROUTE
*/
app.get("/", (req, res) => {
  res.send("Backend Working");
});

/*
UPLOAD ROUTE
*/
app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "No file uploaded",
    });
  }

  const imageUrl = "http://127.0.0.1:5000/uploads/" + req.file.filename;

  res.json({
    success: true,
    imageUrl,
  });
});

/*
START SERVER
*/
app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
