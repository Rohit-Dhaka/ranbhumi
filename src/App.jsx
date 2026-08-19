import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import PrivacyPolicy from "./components/legal/PrivacyPolicy";
import ReturnPolicy from "./components/legal/ReturnPolicy";
import TermsConditions from "./components/legal/Terms&Conditions";
import About from "./components/sections/About";
import Achievements from "./components/sections/Achievements";
import Campus from "./components/sections/Campus";
import CTA from "./components/sections/CTA";
import Events from "./components/sections/Events";
import FAQ from "./components/sections/FAQ";
import Gallery from "./components/sections/Gallery";
import Hero from "./components/sections/Hero";
import Location from "./components/sections/Location";
import Programs from "./components/sections/Programs";
import Students from "./components/sections/Students";
import StudentSelection from "./components/sections/StudentSelection";
import Teachers from "./components/sections/Teachers";
import Testimonials from "./components/sections/Testimonials";
import UpcomingBatches from "./components/sections/UpcomingBatches";
import YouTube from "./components/sections/YouTube";
import YouTubeShorts from "./components/sections/YouTubeShorts";

function App() {
  return (
    <>
      <Navbar />
 
       <Hero />
      <YouTube />
      <Testimonials />
      <Teachers />
      <YouTubeShorts />
      <FAQ />
      <Location /> 
      <Footer /> 

       <Routes>
        {/* Other routes */}

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="/terms" element={<TermsConditions />} />

        <Route path="/refund-policy" element={<ReturnPolicy />} />
      </Routes>
      

      {/* <About />
      <Programs />
      <StudentSelection />
      <UpcomingBatches />
      <Students />
      <Campus />
      <Achievements />
      <Testimonials />
      <Events />
      <Gallery /> */}
      {/* <CTA /> */}
    </>
  );
}

export default App;
