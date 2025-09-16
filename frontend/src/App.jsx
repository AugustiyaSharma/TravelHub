import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EnquiryForm from "./components/EnquiryForm";
import TopDestinations from "./components/TopDestinations";
import CaptivatingDestinations from "./components/CaptivatingDestinations";
import Partners from "./components/Partners";
import WhyChoose from "./components/WhyChoose";
import PackageSection from "./components/PackageSection";
import { bhutanPackages, sikkimPackages } from "./data/packages";
import MergedFooter from "./components/TourGuideFooter";
import DestinationPage from "./components/DestinationPage";
import Destinations from "./components/Destinations";
import { Routes, Route } from "react-router-dom";
import PackagePage from "./components/PackagePage";
import B2BPage from "./components/B2BPage";
import AboutPage from "./components/AboutPage";
import "./style.css";
import Gallery from "./components/Gallery";
import TermsAndConditions from "./components/TermsAndConditions";
import PrivacyPolicy from "./components/PrivacyPolicy";
import FaqPage from "./components/FaqPage";
import PopularPackagesPage from "./components/PopularPackagesPage";
import CorporateTours from "./components/CorporateTours";

const App = () => {
  return (
    <div className="app-container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <TopDestinations />
              <WhyChoose />
              <PackageSection title="Popular Bhutan Tour Packages" packages={bhutanPackages} />
              <CaptivatingDestinations />
              <Partners />
              <MergedFooter />
            </>
          }
        />
  {/* Destinations overview page */}
  <Route path="/destination" element={<Destinations />} />
  <Route path="/destination/:slug" element={<DestinationPage />} />
  <Route path="/package/:slug" element={<PackagePage />} />
  <Route path="/b2b-enquiry" element={<B2BPage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/gallery" element={<Gallery />} />
  <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
  <Route path="/faq" element={<FaqPage />} />
  <Route path="/tour-packages" element={<PopularPackagesPage />} />
  <Route path="/corporate-tours" element={<CorporateTours />} />
      </Routes>
    </div>
  );
};

export default App;
