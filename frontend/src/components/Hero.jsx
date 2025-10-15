import React, { useState, useRef, useEffect } from "react";
import "../Hero.css";
import { useNavigate, Link } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { sikkimPackages, bhutanPackages, darjeelingPackages, meghalayaPackages, arunachalPackages, gangtokPackages } from "../data/tourpackages";
import { destinations } from "../data/destinations";


const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const navigate = useNavigate();

  const handleMouseEnter = (menu) => {
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setMobileDropdownOpen(null); 
  };

  const toggleMobileDropdown = (dropdown) => {
    setMobileDropdownOpen(mobileDropdownOpen === dropdown ? null : dropdown);
  };

  const handleGuideNav = (slug, section) => {
    setActiveMenu(null);
    // Use setTimeout to allow dropdown to close before navigation
    setTimeout(() => {
      navigate(`/destination/${encodeURIComponent(slug)}${section ? `#${section}` : ''}`);
    }, 0);
  };

  return (
    <nav className="navbar navbar-desktop-flex">
      <div className="navbar-desktop-logo">
        <img src="/logo-final.png" alt="TravelHub" style={{ height: '100px', width: 'auto', display: 'block' }} />
      </div>
      <ul className="nav-links navbar-desktop-center">
          <li>
            <a href="/" style={{ textDecoration: "none", color: "inherit" }}>Home</a>
          </li>
          {/* TOUR PACKAGES DROPDOWN */}
          <li
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("packages")}
            onMouseLeave={handleMouseLeave}
          >
            <span className="dropdown-title">
              Tour Packages {activeMenu === "packages" ? <FaChevronUp className="icon" /> : <FaChevronDown className="icon" />}
            </span>
            {activeMenu === "packages" && (
              <div className="dropdown-menu mega-menu">
                <div>
                  <h4>Sikkim Tour</h4>
                  <ul>
                    {sikkimPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Darjeeling Tour</h4>
                  <ul>
                    {darjeelingPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Gangtok Tour</h4>
                  <ul>
                    {gangtokPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Meghalaya Tour</h4>
                  <ul>
                    {meghalayaPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Arunachal Tour</h4>
                  <ul>
                    {arunachalPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Bhutan Tour</h4>
                  <ul>
                    {bhutanPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} style={{ textDecoration: 'none', color: 'inherit' }}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>
          {/* TOUR GUIDE DROPDOWN */}
          <li
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("guide")}
            onMouseLeave={handleMouseLeave}
          >
            <span className="dropdown-title">
              Tour Guide {activeMenu === "guide" ? <FaChevronUp className="icon" /> : <FaChevronDown className="icon" />}
            </span>
            {activeMenu === "guide" && (
              <div className="dropdown-menu mega-menu">
                {destinations.map((dest) => (
                  <div key={dest.slug}>
                    <h4 style={{ color: '#ff6600', marginBottom: 8 }}>{dest.name}</h4>
                    <ul>
                      {dest.highlights && dest.highlights.length > 0 && (
                        <li>
                          <span
                            style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                            onClick={() => handleGuideNav(dest.slug, 'highlights')}
                          >
                            Places to Visit
                          </span>
                        </li>
                      )}
                      {/* Monasteries */}
                      {dest.monasteriesSection && (
                        <li>
                          <span
                            style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                            onClick={() => handleGuideNav(dest.slug, 'monasteries')}
                          >
                            Monasteries
                          </span>
                        </li>
                      )}
                      {/* Lakes */}
                      {dest.lakesSection && (
                        <li>
                          <span
                            style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                            onClick={() => handleGuideNav(dest.slug, 'lakes')}
                          >
                            Lakes
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>
          <li><a href="/destination" style={{ textDecoration: 'none', color: 'inherit' }}>Destination</a></li>
          <li><a href="/backpacking" style={{ textDecoration: 'none', color: 'inherit' }}>Backpacking Tour</a></li>
          <li><a href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About Us</a></li>
      </ul>
      <div className="navbar-desktop-b2b">
        <button className="b2b-btn"  onClick={() => navigate('/b2b-enquiry')}>
          <img src="/B2Bwhite.png" alt="B2B Enquiry" style={{ height: '50px', width: 'auto', display: 'block' }} />
        </button>
      </div>
      {/* Mobile Navbar*/}
      <div className="mobile-navbar-row">
        <button className="mobile-hamburger" onClick={toggleMobileMenu}>
          <span className="hamburger-line" style={{ background: isMobileMenuOpen ? '#222' : '#fff' }}></span>
          <span className="hamburger-line" style={{ background: isMobileMenuOpen ? '#222' : '#fff' }}></span>
          <span className="hamburger-line" style={{ background: isMobileMenuOpen ? '#222' : '#fff' }}></span>
        </button>
        <div className="mobile-logo" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img src="/logo-final.png" alt="TravelHub" style={{ height: '100px', width: 'auto', display: 'block' }} />
        </div>
        <button className="b2b-btn mobile-b2b"  onClick={() => navigate('/b2b-enquiry')}>
          <img src="/B2Bwhite.png" alt="B2B Enquiry" style={{ height: '50px', width: 'auto', display: 'block' }} />
        </button>
      </div>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={toggleMobileMenu}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: 30, paddingBottom: 20, borderBottom: '1px solid #eee' }}>
              <img src="/logo-final.png" alt="TravelHub" style={{ height: '100px', width: 'auto', margin: '0 auto 10px auto', display: 'block' }} />
              <button className="mobile-menu-close" style={{ alignSelf: 'flex-end', marginTop: -60, marginRight: 0 }} onClick={toggleMobileMenu}>×</button>
            </div>
            <ul className="mobile-nav-links">
              <li><a href="/" onClick={toggleMobileMenu}>Home</a></li>
              
              {/* Tour Packages Dropdown */}
              <li className="mobile-dropdown-item">
                <span 
                  className="mobile-dropdown-title" 
                  onClick={() => toggleMobileDropdown('packages')}
                >
                  Tour Packages 
                  {mobileDropdownOpen === 'packages' ? <FaChevronUp className="mobile-dropdown-icon" /> : <FaChevronDown className="mobile-dropdown-icon" />}
                </span>
                {mobileDropdownOpen === 'packages' && (
                  <ul className="mobile-submenu">
                    <li><span className="mobile-submenu-title">Sikkim Tour</span></li>
                    {sikkimPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                    <li><span className="mobile-submenu-title">Darjeeling Tour</span></li>
                    {darjeelingPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                    <li><span className="mobile-submenu-title">Gangtok Tour</span></li>
                    {gangtokPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                    <li><span className="mobile-submenu-title">Meghalaya Tour</span></li>
                    {meghalayaPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                    <li><span className="mobile-submenu-title">Arunachal Tour</span></li>
                    {arunachalPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                    <li><span className="mobile-submenu-title">Bhutan Tour</span></li>
                    {bhutanPackages.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link to={`/package/${encodeURIComponent(pkg.slug)}`} onClick={toggleMobileMenu}>{pkg.title}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Tour Guide Dropdown */}
              <li className="mobile-dropdown-item">
                <span 
                  className="mobile-dropdown-title" 
                  onClick={() => toggleMobileDropdown('guide')}
                >
                  Tour Guide 
                  {mobileDropdownOpen === 'guide' ? <FaChevronUp className="mobile-dropdown-icon" /> : <FaChevronDown className="mobile-dropdown-icon" />}
                </span>
                {mobileDropdownOpen === 'guide' && (
                  <ul className="mobile-submenu">
                    {destinations.map((dest) => (
                      <li key={dest.slug}>
                        <span className="mobile-submenu-title" style={{ color: '#ff6600' }}>{dest.name}</span>
                        {dest.highlights && dest.highlights.length > 0 && (
                          <li>
                            <span
                              style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                              onClick={() => {
                                handleGuideNav(dest.slug, 'highlights');
                                toggleMobileMenu();
                              }}
                            >
                              Places to Visit
                            </span>
                          </li>
                        )}
                        {dest.monasteriesSection && (
                          <li>
                            <span
                              style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                              onClick={() => {
                                handleGuideNav(dest.slug, 'monasteries');
                                toggleMobileMenu();
                              }}
                            >
                              Monasteries
                            </span>
                          </li>
                        )}
                        {dest.lakesSection && (
                          <li>
                            <span
                              style={{ color: '#222', textDecoration: 'none', cursor: 'pointer' }}
                              onClick={() => {
                                handleGuideNav(dest.slug, 'lakes');
                                toggleMobileMenu();
                              }}
                            >
                              Lakes
                            </span>
                          </li>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li><a href="/destination" onClick={toggleMobileMenu}>Destination</a></li>
              <li><a href="/backpacking" onClick={toggleMobileMenu}>Backpacking Tour</a></li>
              <li><a href="/about" onClick={toggleMobileMenu}>About Us</a></li>
              <li className="mobile-contact-info">
                <button className="b2b-btn mobile-b2b"  onClick={() => { toggleMobileMenu(); navigate('/b2b-enquiry'); }}>
                  <img src="/B2B.png" alt="B2B Enquiry" style={{ height: '35px', width: 'auto', display: 'block' }} />
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

import EnquiryForm from "./EnquiryForm";

const carouselImages = [
  "/bg.png",
  "/destinations.png",
  "/bhutan-final.avif",
  "/darjeeling-final.png",
  "/gangtok-final.avif",
  "/sikkim-final.png"
];


const Hero = () => {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 3500); // 3.5 seconds
    return () => clearInterval(interval);
  }, []);

  // Swipe handlers
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const onTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (diff > 50) {
        // swipe left
        setCurrent((prev) => (prev + 1) % carouselImages.length);
      } else if (diff < -50) {
        // swipe right
        setCurrent((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const nextSlide = () => setCurrent((current + 1) % carouselImages.length);
  const prevSlide = () => setCurrent((current - 1 + carouselImages.length) % carouselImages.length);

  return (
    <section
      className="hero-section hero-section-overlay"
      style={{
        width: "100%",
        height: "100vh",
        minHeight: "85vh",
        maxHeight: "85vh",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {/* Carousel as background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          overflow: "hidden"
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={carouselImages[current]}
          alt="Holiday destination"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "opacity 0.5s",
            filter: "brightness(0.7)"
          }}
        />
        <button className="carousel-btn left" style={{ position: 'absolute', left: 30, top: '50%', zIndex: 2, fontSize: 32, background: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%', cursor: 'pointer', transform: 'translateY(-50%)' }} onClick={prevSlide}>&lt;</button>
        <button className="carousel-btn right" style={{ position: 'absolute', right: 30, top: '50%', zIndex: 2, fontSize: 32, background: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%', cursor: 'pointer', transform: 'translateY(-50%)' }} onClick={nextSlide}>&gt;</button>
      </div>
      {/* Overlay text - left center */}
      {/* Removed 'Plan Holiday with us!' text overlay as requested */}
    </section>
  );
};

export default Hero;
