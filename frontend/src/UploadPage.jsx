// /* eslint-disable no-unused-vars */
// import { useState, useRef } from "react";
// import axios from "axios";
// import Webcam from "react-webcam";

// const videoConstraints = {
//   width: 350,
//   height: 300,
//   facingMode: "environment", // Back camera on phones
// };

// export default function UploadPage() {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const webcamRef = useRef(null);

//   // Select file from system
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   // Capture from camera
//   const capture = () => {
//     const imageSrc = webcamRef.current.getScreenshot();

//     // Convert Base64 to File object
//     const res = fetch(imageSrc)
//       .then((r) => r.blob())
//       .then((blob) => {
//         const file = new File([blob], "camera-image.jpg", { type: "image/jpeg" });
//         setImage(file);
//         setPreview(imageSrc);
//       });
//   };

//   const handleUpload = async () => {
//     if (!image) {
//       alert("Please select or capture an image first");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", image);

//     try {
//       const res = await axios.post("http://localhost:5000/api/upload", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("Upload Successful: " + res.data.documentId + '\n' + "extracted ID: " + res.data.extractedId);
//     } catch (err) {
//       alert("Upload Failed");
//       console.error(err);
//     }
//   };

//   return (
//     <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 400, margin: "auto" }}>

//       <h2>ID Upload Portal</h2>

//       {/* CAMERA SECTION */}
//       <h4>Capture from Camera</h4>
//       <Webcam
//         audio={false}
//         ref={webcamRef}
//         screenshotFormat="image/jpeg"
//         videoConstraints={videoConstraints}
//         style={{ width: "100%", borderRadius: 10 }}
//       />
//       <button onClick={capture} style={{ marginTop: 10 }}>Capture Photo</button>

//       <hr />

//       {/* FILE UPLOAD */}
//       <h4>Select Image from Files</h4>
//       <input type="file" accept="image/*" onChange={handleFileChange} />

//       {/* PREVIEW */}
//       {preview && (
//         <>
//           <h4>Preview:</h4>
//           <img src={preview} alt="preview" style={{ width: "100%", borderRadius: 10 }} />
//         </>
//       )}

//       <button
//         onClick={handleUpload}
//         style={{ marginTop: 20, padding: 10, width: "100%", background: "blue", color: "white" }}
//       >
//         Upload Document
//       </button>
//     </div>
//   );
// }


/* eslint-disable no-unused-vars */
import { useState, useRef } from "react";
import axios from "axios";
import Webcam from "react-webcam";

const videoConstraints = {
  width: 350,
  height: 300,
  facingMode: "environment",
};

export default function UploadPage() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const webcamRef = useRef(null);

  // UI controls
  const [showOptions, setShowOptions] = useState(true);
  const [showCamera, setShowCamera] = useState(false);
  const [showFilePicker, setShowFilePicker] = useState(false);

  // Select file from system
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Capture from camera
  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    fetch(imageSrc)
      .then((r) => r.blob())
      .then((blob) => {
        const file = new File([blob], "camera-image.jpg", { type: "image/jpeg" });
        setImage(file);
        setPreview(imageSrc);
      });
  };

  const handleUpload = async () => {
    if (!image) {
      alert("Please select or capture an image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(
        "Upload Successful: " +
          res.data.documentId +
          "\nExtracted ID: " +
          res.data.extractedId
      );
    } catch (err) {
      alert("Upload Failed");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 400, margin: "auto" }}>
      <h2>ID Upload Portal</h2>

      {/* OPTION SELECTION (Visible First) */}
      {showOptions && (
        <div>
          <button
            onClick={() => {
              setShowOptions(false);
              setShowCamera(true);
            }}
            style={{ width: "100%", marginBottom: 10 }}
          >
            📸 Capture Using Camera
          </button>

          <button
            onClick={() => {
              setShowOptions(false);
              setShowFilePicker(true);
            }}
            style={{ width: "100%" }}
          >
            📁 Select from Files
          </button>
        </div>
      )}

      {/* CAMERA UI (Hidden until selected) */}
      {showCamera && (
        <>
          <h4>Capture from Camera</h4>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            style={{ width: "100%", borderRadius: 10 }}
          />
          <button onClick={capture} style={{ marginTop: 10 }}>
            Capture Photo
          </button>

          <button
            onClick={() => {
              setShowCamera(false);
              setShowOptions(true);
            }}
            style={{ marginTop: 10 }}
          >
            ← Back
          </button>

          <hr />
        </>
      )}

      {/* FILE UPLOAD UI (Hidden until selected) */}
      {showFilePicker && (
        <>
          <h4>Select Image from Files</h4>
          <input type="file" accept="image/*" onChange={handleFileChange} />

          <button
            onClick={() => {
              setShowFilePicker(false);
              setShowOptions(true);
            }}
            style={{ marginTop: 10 }}
          >
            ← Back
          </button>

          <hr />
        </>
      )}

      {/* PREVIEW */}
      {preview && (
        <>
          <h4>Preview:</h4>
          <img src={preview} alt="preview" style={{ width: "100%", borderRadius: 10 }} />
        </>
      )}

      <button
        onClick={handleUpload}
        style={{
          marginTop: 20,
          padding: 10,
          width: "100%",
          background: "blue",
          color: "white",
        }}
      >
        Upload Document
      </button>
    </div>
  );
}
