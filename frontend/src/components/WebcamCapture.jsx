import { useEffect, useRef } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { FaceDetector, FilesetResolver } from "@mediapipe/tasks-vision";

export default function WebcamEmotion() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const detectorRef = useRef(null);

  const emotionRef = useRef({});
  const lastCallRef = useRef(0);

  const getFaceId = (box) =>
    `${Math.round(box.originX / 30)}-${Math.round(
      box.originY / 30
    )}-${Math.round(box.width / 30)}-${Math.round(box.height / 30)}`;

  useEffect(() => {
    const init = async () => {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      detectorRef.current = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/latest/blaze_face_short_range.tflite",
        },
        runningMode: "VIDEO",
      });

      loop();
    };

    init();
  }, []);

  const loop = () => {
    const run = async () => {
      const video = webcamRef.current?.video;

      if (video && video.readyState === 4 && detectorRef.current) {
        const result = detectorRef.current.detectForVideo(
          video,
          performance.now()
        );

        draw(result);

        const now = Date.now();
        if (now - lastCallRef.current > 600) {
          lastCallRef.current = now;
          sendToBackend(result);
        }
      }

      requestAnimationFrame(run);
    };

    run();
  };

  const draw = (result) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const video = webcamRef.current?.video;

    if (!video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!result.detections) return;

    result.detections.forEach((face) => {
      const box = face.boundingBox;
      const faceId = getFaceId(box);

      const emotion = emotionRef.current[faceId];

      ctx.strokeStyle = "#4f46e5"; // indigo
      ctx.lineWidth = 3;
      ctx.strokeRect(box.originX, box.originY, box.width, box.height);

      if (emotion) {
        ctx.fillStyle = "#22c55e";
        ctx.font = "16px Arial";
        ctx.fillText(emotion, box.originX, box.originY - 10);
      }
    });
  };

  const sendToBackend = async (result) => {
    const video = webcamRef.current?.video;
    if (!video || !result.detections) return;

    result.detections.forEach(async (face) => {
      const box = face.boundingBox;
      const faceId = getFaceId(box);

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = box.width;
      canvas.height = box.height;

      ctx.drawImage(
        video,
        box.originX,
        box.originY,
        box.width,
        box.height,
        0,
        0,
        box.width,
        box.height
      );

      const imageBase64 = canvas.toDataURL("image/jpeg");

      try {
        const res = await axios.post("http://127.0.0.1:8000/predict", {
          image: imageBase64,
        });

        emotionRef.current[faceId] = res.data.emotion;
      } catch (err) {
        console.log("API error:", err);
      }
    });
  };

  return (
    <div className=" flex flex-col items-center justify-center ">

      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Live Emotion Detection
      </h1>

      {/* Webcam Container */}
      <div className="relative w-160 h-120 rounded-xl overflow-hidden shadow-lg border bg-black">

        <Webcam
          ref={webcamRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
        />

      </div>

      {/* Info */}
      <p className="text-gray-500 mt-4 text-sm">
        AI detects facial expressions in real time
      </p>

    </div>
  );
}