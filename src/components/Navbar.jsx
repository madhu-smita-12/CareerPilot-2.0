import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm px-6 md:px-12 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Sparkles className="text-indigo-600" size={28} />
        <h1 className="text-xl font-bold text-gray-900">
          CareerPilot <span className="text-indigo-600">2.0</span>
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-7 text-gray-600 text-sm">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#features">Career Tools</a>
      </div>

      <Link
        to="/dashboard"
        className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
      >
        Get Started
      </Link>
    </nav>
  );
}

export default Navbar;