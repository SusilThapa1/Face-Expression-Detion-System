import { useState, useRef } from "react";
import axios from "axios";

export default function UploadImage() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [emotion, setEmotion] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const detectEmotion = async () => {
    try {
      setLoading(true);
      setEmotion("");

      const res = await axios.post("http://127.0.0.1:8000/predict", {
        image: image,
      });

      console.log("Prediction result:", res.data);

      setEmotion(res.data.emotion);
    } catch (error) {
      console.error("Error detecting emotion:", error);
      setEmotion("Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">

      {/* DROP ZONE */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current.click()}
        className="w-80 h-52 border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden bg-gray-900 hover:bg-gray-800 transition"
      >
        {preview ? (
          <img
            src={preview}
            alt="uploaded"
            className="w-full h-full object-cover"
          />
        ) : (
          <p className="text-gray-300 text-center">
            Drag & Drop Image Here <br />
            or Click to Upload
          </p>
        )}
      </div>

      {/* hidden input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {/* button */}
      {image && (
        <button
          onClick={detectEmotion}
          disabled={loading}
          className={`px-4 py-2 rounded text-white transition duration-300 ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 cursor-pointer"
          }`}
        >
          {loading ? "Detecting..." : "Detect Emotion"}
        </button>
      )}

      {/* loading indicator */}
      {loading && (
        <div className="flex items-center gap-2 text-blue-400">
          <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <span>Analyzing image...</span>
        </div>
      )}

      {/* result */}
      {emotion && !loading && (
        <h2 className="text-2xl font-bold text-yellow-400">
          Expression/Emotion: {emotion}
        </h2>
      )}
    </div>
  );
}