import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-8xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-indigo-600 text-xl">
          FaceEmotion AI
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
