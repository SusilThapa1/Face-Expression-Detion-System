import { useState } from "react";
import UploadImage from "../components/UploadImage";
import WebcamCapture from "../components/WebcamCapture";

export default function DetectExpression() {
  const [mode, setMode] = useState("upload");

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">

      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Emotion Detection
        </h1>
        <p className="text-gray-600">
          Upload image or use webcam
        </p>
      </div>

      {/* TOGGLE */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setMode("upload")}
          className={`px-4 py-2 rounded-lg ${
            mode === "upload"
              ? "bg-indigo-600 text-white"
              : "bg-white border"
          }`}
        >
          Upload
        </button>

        <button
          onClick={() => setMode("webcam")}
          className={`px-4 py-2 rounded-lg ${
            mode === "webcam"
              ? "bg-indigo-600 text-white"
              : "bg-white border"
          }`}
        >
          Webcam
        </button>
      </div>

      {/* CARD */}
      <div className="max-w-3xl mx-auto  ">
        {mode === "upload" ? <UploadImage /> : <WebcamCapture />}
      </div>

    </div>
  );
}