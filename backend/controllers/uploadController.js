import Document from "../models/Document.js";
import { createWorker } from "tesseract.js";

export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imageBuffer = req.file.buffer;

    // --------- OCR PROCESS (Tesseract.js) ----------
    let extractedText = "";
    let extractedId = null;

    try {
      const worker = await createWorker("eng"); // English OCR model

      const result = await worker.recognize(imageBuffer);
      extractedText = result.data.text;

      await worker.terminate();

      const aadhaarRegex = /\b([2-9][0-9]{3}\s?[0-9]{4}\s?[0-9]{4})\b/;
      const dlRegex = /\b([A-Z]{2}[ -]?\d{2}[ -]?\d{11,12})\b/;

      let aadhaarMatch = extractedText.match(aadhaarRegex);
      let dlMatch = extractedText.match(dlRegex);

      if (aadhaarMatch) {
        extractedId = aadhaarMatch[1].replace(/\s+/g, ""); // remove spaces
      } else if (dlMatch) {
        extractedId = dlMatch[1].replace(/[\s-]+/g, ""); // remove spaces/dashes
      }
    } catch (ocrErr) {
      console.error("Tesseract OCR error:", ocrErr);
    }

    // --------- SAVE DOCUMENT IN MONGO ----------
    const newDoc = new Document({
      image: imageBuffer,
      imageType: req.file.mimetype,
      extractedId: extractedId || null,
    });

    await newDoc.save();

    return res.json({
      message: "Document uploaded & OCR processed",
      documentId: newDoc._id,
      extractedId: newDoc.extractedId,
      rawText: extractedText, // optional for debugging UI
    });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
