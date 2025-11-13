import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-pink-200 text-gray-800 py-4 shadow">
      <div className="container mx-auto flex items-center justify-between px-6">
        <h1 className="text-xl font-bold">Portofolio</h1>
        <nav className="space-x-6">
          <Link to="/" className="hover:text-pink-600">Home</Link>
          <Link to="/about" className="hover:text-pink-600">About Me</Link>
          <Link to="/gallery" className="hover:text-pink-600">Gallery</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
