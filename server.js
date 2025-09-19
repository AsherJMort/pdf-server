const express = require("express");
const fileUpload = require("express-fileupload");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(fileUpload());

// Endpoint to receive PDFs
app.post("/upload-pdf", (req, res) => {
    if (!req.files || !req.files.upload) {
        return res.status(400).send("No PDF uploaded.");
    }

    const pdf = req.files.upload;
    const savePath = path.join(__dirname, "received_pdfs", pdf.name);
    fs.mkdirSync(path.dirname(savePath), { recursive: true });
    pdf.mv(savePath, (err) => {
        if (err) return res.status(500).send(err);

        res.send("PDF submitted successfully!");
        console.log("Received PDF saved to:", savePath);
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
