import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import DetectExpression from "./pages/DetectExpression";
import Layout from "./Layout";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/detect" element={<DetectExpression />} />
      </Routes>
    </Layout>
  );
}