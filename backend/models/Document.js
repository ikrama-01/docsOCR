import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  image: {
    type: Buffer,     // stores binary data
    required: true,
  },
  imageType: {
    type: String,     // like 'image/jpeg'
    required: true,
  },
  extractedId: {
    type: String,     // later for license/PAN number
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model("Document", documentSchema);
