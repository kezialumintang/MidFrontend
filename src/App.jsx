import { Routes, Route } from "react-router-dom"
import Header from "./assets/components/Header"
import Footer from "./assets/components/Footer"
import Home from "./assets/pages/Home"
import About from "./assets/pages/About"
import Gallery from "./assets/pages/gallery"

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<gallery />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App
