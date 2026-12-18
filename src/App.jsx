
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout";
import Home from "./components/homePage/Home";
import About from "./components/aboutPage/About";
import Services from "./components/servicesPage/Service";
import Gallery from "./components/galleryPage/Gallery"; 
import Contact from "./components/contactPage/Contact";
import FAQ from "./components/faqPage/Faq";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
