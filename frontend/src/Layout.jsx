import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
