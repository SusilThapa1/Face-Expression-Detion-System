import React from "react";
import { useNavigate } from "react-router-dom";

export default function Homepage() {
  const navigate = useNavigate();

  const navigateToDetect = () => {
    navigate("/detect");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <section
        id="home"
        className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold leading-tight">
                AI Powered Facial Expression Detection
              </h1>

              <p className="mt-6 text-lg text-indigo-100">
                Detect emotions such as Happy, Sad, Angry, Fear, Surprise,
                Neutral and Disgust using advanced deep learning models.
              </p>

              <div className="flex gap-4 mt-8">
                <button
                  className="bg-white text-indigo-600 p-4 rounded-xl font-semibold hover:bg-gray-100 transition cursor-pointer"
                  onClick={navigateToDetect}
                >
                  Try Detection
                </button>

                <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-indigo-600 transition">
                  Learn More
                </button>
              </div>
            </div>

            <div className="hidden md:flex justify-center">
              <img
                src="https://repository-images.githubusercontent.com/912627353/0112497b-30ff-4079-a314-887bed0d8c4f"
                alt="AI"
                className="rounded-3xl shadow-2xl w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="-mt-10 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-3xl font-bold text-indigo-600">3</h3>
              <p className="text-gray-600 mt-2">Models Compared</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-3xl font-bold text-indigo-600">7</h3>
              <p className="text-gray-600 mt-2">Emotion Classes</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <h3 className="text-3xl font-bold text-indigo-600">FastAPI</h3>
              <p className="text-gray-600 mt-2">Backend Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">📷</div>
            <h3 className="text-xl font-semibold mb-3">Real-Time Detection</h3>
            <p className="text-gray-600">
              Detect emotions instantly using webcam or uploaded images.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-semibold mb-3">Deep Learning Models</h3>
            <p className="text-gray-600">
              CNN, MobileNetV2 and ResNet50 are used for emotion classification.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:-translate-y-2 transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3">Fast Prediction</h3>
            <p className="text-gray-600">
              FastAPI backend ensures quick and efficient model inference.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">About The Project</h2>

          <p className="text-gray-600 leading-8 text-lg">
            This Facial Expression Detection System uses deep learning and
            computer vision techniques to recognize human emotions from facial
            images. Multiple models including CNN, MobileNetV2 and ResNet50 were
            trained and compared to select the best performing model for
            deployment.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold">Ready to Detect Emotions?</h2>

          <p className="mt-4 text-indigo-100">
            Upload an image and experience AI-powered facial expression
            recognition.
          </p>

          <button onClick={navigateToDetect} className="mt-8 bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition cursor-pointer">
            Start Detection
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-bold text-white mb-3">
            Facial Expression Detection System
          </h3>

          <p>
            Built using React, FastAPI, TensorFlow, CNN, MobileNetV2 and
            ResNet50.
          </p>

          <p className="mt-6 text-sm">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
